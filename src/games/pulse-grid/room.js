import { Peer } from 'peerjs';
import { acceptRematch, applyMove, isMatchState, newRound } from './rules';

const protocol = 'gamehub-pulse-grid-v1';
const peerPrefix = 'gamehub-pulse-';
const timeout = 20000;
const peerOptions = {
  config: {
    iceServers: [
      { urls: 'stun:stun.cloudflare.com:3478' },
      { urls: 'stun:stun.l.google.com:19302' },
    ],
  },
};

export function parseRoomCode(value) {
  let code = value.trim();
  if (code.startsWith('https://') || code.startsWith('http://')) {
    try {
      code = new URL(code).searchParams.get('arena') ?? '';
    } catch {
      return '';
    }
  }
  code = code.toLowerCase();
  return /^[a-f0-9]{32}$/.test(code) ? code : '';
}

export function openRoom({ invite, onChange }) {
  const host = !invite;
  const id = crypto.randomUUID().replaceAll('-', '');
  const code = invite || id;
  const peer = new Peer(peerPrefix + id, peerOptions);
  let connection;
  let match;
  let closed = false;
  let timer = setTimeout(() => stop('The room could not connect. Check the invite and try again.'), timeout);

  function stop(error, notifyOpponent = false) {
    if (closed) return;
    closed = true;
    clearTimeout(timer);
    if (notifyOpponent && connection?.open) connection.send({ type: 'leave' });
    peer.destroy();
    if (error) onChange({ status: 'error', error });
  }

  function publish() {
    connection.send({ type: 'state', match });
    onChange({ status: 'playing', player: 1, match });
  }

  function handleAction(action, player) {
    if (action.type === 'move') {
      match = applyMove(match, player, action.cell, action.round, action.ply);
    } else if (action.type === 'rematch') {
      match = acceptRematch(match, player, action.round);
    } else {
      return;
    }
    publish();
  }

  function attach(channel) {
    connection = channel;
    clearTimeout(timer);
    timer = setTimeout(lostConnection, timeout);

    function lostConnection() {
      if (closed || connection !== channel) return;
      if (host && !match) {
        clearTimeout(timer);
        connection = undefined;
        channel.close();
        onChange({ status: 'waiting', code });
      } else {
        stop(match ? 'Your opponent disconnected.' : 'Could not connect directly to your opponent. Check the invite or try a different network.');
      }
    }

    channel.on('open', () => {
      if (closed || connection !== channel || !host) return;
      clearTimeout(timer);
      match = newRound();
      publish();
    });
    channel.on('data', (data) => {
      if (closed || connection !== channel || !data || typeof data !== 'object') return;
      if (data.type === 'leave') {
        lostConnection();
      } else if (data.type === 'busy' && !host && !match) {
        stop('This room already has two players.');
      } else if (host && match) {
        handleAction(data, 2);
      } else if (!host && data.type === 'state' && isMatchState(data.match)) {
        clearTimeout(timer);
        match = data.match;
        onChange({ status: 'playing', player: 2, match });
      }
    });
    channel.on('close', lostConnection);
    channel.on('error', lostConnection);
  }

  peer.on('open', () => {
    if (closed) return;
    if (host) {
      clearTimeout(timer);
      onChange({ status: 'waiting', code });
    } else {
      attach(peer.connect(peerPrefix + code, { serialization: 'json', reliable: true, metadata: { protocol } }));
    }
  });

  peer.on('connection', (channel) => {
    if (closed || !host || channel.metadata?.protocol !== protocol) {
      channel.close();
    } else if (connection) {
      channel.on('open', () => channel.send({ type: 'busy' }));
      const closeTimer = setTimeout(() => channel.close(), 4000);
      channel.on('close', () => clearTimeout(closeTimer));
    } else {
      attach(channel);
    }
  });

  peer.on('error', (error) => {
    if (match && connection?.open) return;
    stop(error.type === 'peer-unavailable'
      ? 'This room is no longer open. Ask your friend for a new invite.'
      : 'The connection service is unavailable. Try again in a moment.');
  });
  peer.on('disconnected', () => {
    if (!match) stop('The room lost its connection. Try again.');
  });

  function send(action) {
    if (!match || !connection?.open || closed) return;
    const message = { ...action, round: match.round, ply: match.ply };
    if (host) handleAction(message, 1);
    else connection.send(message);
  }

  return {
    move: (cell) => send({ type: 'move', cell }),
    rematch: () => send({ type: 'rematch' }),
    leave: () => stop(undefined, true),
  };
}

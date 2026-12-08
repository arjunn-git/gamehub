import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowRight, Circle, Copy, LoaderCircle, Radio, Users, X } from 'lucide-react';
import { SEOHead } from '../components/seo/SEOHead';
import { BOARD_SIZE } from '../games/pulse-grid/rules';
import { openRoom, parseRoomCode } from '../games/pulse-grid/room';
import './multiplayer.css';

const lobby = { status: 'lobby' };

function PlayerMark({ player, size }) {
  if (player === 1) return <X size={size} strokeWidth={3} aria-hidden="true" />;
  return <Circle size={size} strokeWidth={2.6} aria-hidden="true" />;
}

function Board({ match, player, play }) {
  const yourTurn = match.result === null && match.turn === player;
  return (
    <div className="pulse-board" role="group" aria-label="Pulse Grid board">
      {match.cells.map((mark, index) => (
        <button key={index} type="button"
          aria-label={`Row ${Math.floor(index / BOARD_SIZE) + 1}, column ${index % BOARD_SIZE}, ${mark ? `Player ${mark}` : 'empty'}`}
          disabled={!yourTurn || Boolean(mark)}
          onClick={() => play(index)}
          className="pulse-cell"
          data-player={mark || undefined}
          data-win={match.line.includes(index) || undefined}
        >
          {mark > 0 && <PlayerMark player={mark} size="58%" />}
        </button>
      ))}
    </div>
  );
}

function Match({ match, player, play, rematch }) {
  const finished = match.result !== null;
  const yourTurn = !finished && match.turn === player;
  const status = finished
    ? match.result === 0 ? 'Draw' : match.result === player ? 'You won!' : 'Your opponent won'
    : yourTurn ? 'Your turn' : 'Opponent’s turn';
  return (
    <section className="pulse-panel pulse-match">
      <div className="pulse-match-head">
        <p className="pulse-tag"><span className="pulse-dot" /> Round {match.round}</p>
        <h2 aria-live="polite">{status}</h2>
      </div>
      <div className="pulse-score">
        {[1, 2].map((seat) => (
          <div key={seat} data-player={seat} className="pulse-seat">
            <PlayerMark player={seat} size={20} />
            <span>{seat === player ? 'You' : 'Opponent'}</span>
            <strong>{match.score[seat - 1]}</strong>
          </div>
        ))}
      </div>
      <Board match={match} player={player} play={play} />
      {finished ? (
        <button className="arcade-primary pulse-rematch" type="button" disabled={match.ready[player - 1]} onClick={rematch}>
          {match.ready[player - 1] ? 'Waiting for opponent' : 'Play again'} <ArrowRight size={16} />
        </button>
      ) : <p className="pulse-hint">Connect four marks in any direction.</p>}
    </section>
  );
}

export default function MultiplayerPage() {
  const [search] = useSearchParams();
  const [input, setInput] = useState(() => parseRoomCode(search.get('room') ?? ''));
  const [room, setRoom] = useState(lobby);
  const [inputError, setInputError] = useState('');
  const [copyStatus, setCopyStatus] = useState('');
  const client = useRef(null);
  const inviteInput = useRef(null);

  useEffect(() => () => client.current?.leave(), []);

  function start(invite) {
    client.current?.leave();
    setCopyStatus('');
    setInputError('');
    setRoom({ status: 'connecting' });
    try {
      client.current = openRoom({ invite, onChange: setRoom });
    } catch {
      setRoom({ status: 'error', error: 'Could not open an online room in this browser.' });
    }
  }

  function join(event) {
    event.preventDefault();
    const code = parseRoomCode(input);
    if (!code) {
      setInputError('Enter a valid invite link or room code.');
      return;
    }
    start(code);
  }

  function leave() {
    client.current?.leave();
    client.current = null;
    setRoom(lobby);
  }

  const inviteUrl = new URL(import.meta.env.BASE_URL, window.location.origin);
  if (room.code) inviteUrl.searchParams.set('arena', room.code);

  async function copyInvite() {
    try {
      await navigator.clipboard.writeText(inviteUrl.href);
      setCopyStatus('Invite copied');
    } catch {
      inviteInput.current?.select();
      setCopyStatus('Copy the selected link to share it.');
    }
  }

  const inLobby = ['lobby', 'error'].includes(room.status);
  return (
    <div className="arcade-home pulse-arena">
      <SEOHead title="Pulse Grid Multiplayer" description="Invite a friend to a live Pulse Grid strategy duel on GAMEHUB." path="/multiplayer" />
      <div className="arcade-shell pulse-layout">
        <div className="pulse-intro">
          <p className="arcade-kicker"><Radio size={17} /> GAMEHUB MULTIPLAYER</p>
          <h1>Pulse <em>Grid</em></h1>
          <p>Take turns claiming tiles on a five-by-five board. Connect four in a line to win the round.</p>
          <p className="pulse-tag"><Users size={17} /> Two players · Free to play</p>
        </div>

        <div className="pulse-room">
          {inLobby && (
            <section className="pulse-panel pulse-lobby">
              <h2>Play with a friend</h2>
              <p>Create a private room and send your friend the invite.</p>
              {room.error && <p role="alert" className="pulse-error">{room.error}</p>}
              <button type="button" className="arcade-primary" onClick={() => start('')}>Create room <ArrowRight size={18} /></button>

              <form className="pulse-join" onSubmit={join}>
                <label htmlFor="pulse-invite">Join a room</label>
                <div>
                  <input id="pulse-invite" value={input} onChange={(event) => {
                    setInput(event.target.value);
                    setInputError('');
                  }} placeholder="Invite link or room code" maxLength={300} autoComplete="off" />
                  <button type="submit" className="arcade-secondary">Join room</button>
                </div>
                {inputError && <p role="alert" className="pulse-error">{inputError}</p>}
              </form>
            </section>
          )}
          {room.status === 'connecting' && (
            <section className="pulse-panel pulse-wait" aria-live="polite">
              <LoaderCircle className="pulse-spinner" size={28} />
              <h2>Connecting to room…</h2>
            </section>
          )}
          {room.status === 'waiting' && (
            <section className="pulse-panel pulse-wait">
              <p className="pulse-tag"><span className="pulse-dot" /> Room open</p>
              <h2>Waiting for a friend</h2>
              <p>Share this link and keep the room open until your friend joins.</p>
              <div className="pulse-invite">
                <input ref={inviteInput} aria-label="Room invite link" readOnly value={inviteUrl.href} />
                <button type="button" className="arcade-primary" onClick={copyInvite}><Copy size={17} /> Copy invite</button>
              </div>
              {copyStatus && <p role="status" className="pulse-hint">{copyStatus}</p>}
            </section>
          )}
          {room.status === 'playing' && (
            <Match match={room.match} player={room.player}
              play={(cell) => client.current?.move(cell)} rematch={() => client.current?.rematch()} />
          )}
          {!inLobby && <button type="button" className="pulse-leave" onClick={leave}>Leave room</button>}
        </div>
      </div>
    </div>
  );
}

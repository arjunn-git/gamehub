import { useEffect, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { ArrowLeft, ArrowRight, Gauge, Zap } from 'lucide-react';
import { SceneCanvas } from '../scenes/SceneCanvas';
import { SceneBoundary } from '../scenes/SceneBoundary';

const laneWidth = 3.4;
const shipZ = 3;
const course = [0, -1, 0, 1, 1, 0, -1, -1, 0, 1, 0, -1, 0, 1, -1, 0, 1, 0]
  .map((lane, index) => ({ lane, z: -22 - index * 23 }));
const camera = { position: [0, 4.2, 13], rotation: [-0.13, 0, 0], fov: 56 };
const bestKey = 'gamehub:prism-run:best';
const trackLength = 180;
const laneNames = ['Left', 'Centre', 'Right'];

const skyVertex = `
  varying vec2 skyUv;
  void main() {
    skyUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const skyFragment = `
  varying vec2 skyUv;
  void main() {
    vec2 uv = skyUv;
    float heightFromHorizon = (uv.y - 0.27) * 5.0;
    float horizon = exp(-heightFromHorizon * heightFromHorizon);
    vec3 sky = vec3(0.023, 0.034, 0.080);
    sky += mix(vec3(0.025, 0.11, 0.15), vec3(0.12, 0.05, 0.18), uv.x) * horizon;
    vec2 starGrid = uv * vec2(175.0, 92.0);
    float seed = fract(sin(dot(floor(starGrid), vec2(12.9898, 78.233))) * 43758.5453);
    float star = (1.0 - smoothstep(0.02, 0.10, length(fract(starGrid) - 0.5))) * step(0.973, seed);
    gl_FragColor = vec4(sky + vec3(0.36, 0.50, 0.68) * star, 1.0);
  }
`;

function newRun() {
  return { distance: 0, time: 0, gates: 0, hits: 0, lane: 0, boost: false };
}

function readBest() {
  try {
    const best = JSON.parse(localStorage.getItem(bestKey));
    return Number.isFinite(best?.time) && Number.isInteger(best?.hits) ? best : null;
  } catch {
    return null;
  }
}

function FlightScene({ runRef, activeRef, onUpdate, onFinish }) {
  const ship = useRef(null);
  const gates = useRef([]);
  const stripes = useRef(null);
  const lastUpdate = useRef(0);

  useFrame((state, delta) => {
    const view = state.camera;
    const halfWidthPerUnit = Math.tan((camera.fov * Math.PI) / 360) * view.aspect;
    view.position.z = Math.max(camera.position[2], shipZ + (laneWidth + 1.25) / halfWidthPerUnit);
    const flight = runRef.current;
    const dt = Math.min(delta, 0.05);
    const shipMesh = ship.current;
    const targetX = flight.lane * laneWidth;
    shipMesh.position.x += (targetX - shipMesh.position.x) * (1 - Math.exp(-dt * 13));
    shipMesh.rotation.z = (shipMesh.position.x - targetX) * 0.1;

    if (activeRef.current) {
      flight.time += dt;
      flight.distance += (flight.boost ? 42 : 27) * dt;
      const nextGate = course[flight.gates];

      if (nextGate.z + flight.distance >= shipZ) {
        if (Math.abs(shipMesh.position.x - nextGate.lane * laneWidth) < 1.1) flight.hits += 1;
        flight.gates += 1;
        if (flight.gates === course.length) {
          activeRef.current = false;
          onFinish({ hits: flight.hits, time: flight.time });
        }
      }

      if (flight.time - lastUpdate.current > 0.08 || flight.time < lastUpdate.current || !activeRef.current) {
        lastUpdate.current = flight.time;
        onUpdate({ time: flight.time, hits: flight.hits, gates: flight.gates, boost: flight.boost });
      }
    }

    stripes.current.position.z = flight.distance % 9;

    course.forEach(({ z }, index) => {
      const gate = gates.current[index];
      gate.position.z = z + flight.distance;
      gate.visible = index >= flight.gates && gate.position.z > -trackLength;
    });
  });

  return (
    <>
      <color attach="background" args={['#060916']} />
      <fog attach="fog" args={['#060916', 48, 145]} />
      <mesh position={[0, 27, -148]}>
        <planeGeometry args={[480, 185]} />
        <shaderMaterial vertexShader={skyVertex} fragmentShader={skyFragment} />
      </mesh>
      <ambientLight intensity={1.05} />
      <directionalLight position={[6, 8, 5]} color="#a7d9ff" intensity={2.4} />
      <pointLight position={[-7, 1, -15]} color="#ba63ff" intensity={34} />

      <mesh rotation-x={-Math.PI / 2} position={[0, -0.12, -70]}>
        <planeGeometry args={[13.2, trackLength]} />
        <meshStandardMaterial color="#131c32" roughness={0.83} />
      </mesh>

      {[-6.55, 6.55].map((x) => (
        <mesh key={x} position={[x, 0, -70]}>
          <boxGeometry args={[0.13, 0.13, trackLength]} />
          <meshBasicMaterial color={x < 0 ? '#38dcff' : '#c078ff'} />
        </mesh>
      ))}

      <group ref={stripes}>
        {Array.from({ length: 19 }, (_, stripe) => (
          <group key={stripe} position={[0, 0.01, 11 - stripe * 9]}>
            {[-1.7, 1.7].map((x) => (
              <mesh key={x} position-x={x}>
                <boxGeometry args={[0.075, 0.02, 3]} />
                <meshBasicMaterial color="#426998" />
              </mesh>
            ))}
            {[-7.8, 7.8].map((x) => (
              <mesh key={x} position={[x, 2, 0]}>
                <boxGeometry args={[0.18, 4.2, 0.18]} />
                <meshBasicMaterial color={x < 0 ? '#194567' : '#523574'} />
              </mesh>
            ))}
          </group>
        ))}
      </group>

      {course.map(({ lane, z }, index) => (
        <group key={z} ref={(node) => { gates.current[index] = node; }} position={[lane * laneWidth, 1.52, z]}>
          <mesh>
            <torusGeometry args={[1.22, 0.09, 8, 28]} />
            <meshBasicMaterial color="#a8ff72" />
          </mesh>
          <mesh>
            <torusGeometry args={[1.43, 0.04, 6, 28]} />
            <meshBasicMaterial color="#496b4c" />
          </mesh>
          <mesh position={[0, -1.48, 0]}>
            <boxGeometry args={[2.6, 0.06, 0.38]} />
            <meshBasicMaterial color="#79bd67" />
          </mesh>
        </group>
      ))}

      <group ref={ship} position={[0, 0.72, shipZ]}>
        <mesh rotation-x={-Math.PI / 2} position-z={-0.28}>
          <coneGeometry args={[0.55, 2.45, 5]} />
          <meshStandardMaterial color="#c1deec" metalness={0.55} roughness={0.32} />
        </mesh>
        {[-1, 1].map((side) => (
          <group key={side} position={[side * 0.54, 0, 0.24]} rotation-y={side * -0.24}>
            <mesh>
              <boxGeometry args={[0.54, 0.12, 1.26]} />
              <meshStandardMaterial color="#4a6ca3" metalness={0.45} roughness={0.38} />
            </mesh>
            <mesh position-z={0.66}>
              <sphereGeometry args={[0.145, 12, 8]} />
              <meshBasicMaterial color="#66edff" />
            </mesh>
          </group>
        ))}
        <mesh position={[0, 0.23, -0.38]}>
          <sphereGeometry args={[0.26, 10, 8]} />
          <meshBasicMaterial color="#245982" />
        </mesh>
      </group>
    </>
  );
}

const initialHud = { time: 0, hits: 0, gates: 0, boost: false };
const control = 'grid min-h-12 min-w-14 place-content-center rounded-lg border border-white/25 bg-black/70 px-3 text-white active:bg-cyan-800';

export default function PrismRunGame() {
  return (
    <SceneBoundary fallback={<p className="grid h-full place-items-center p-5 text-center text-hub-200">Prism Run needs a browser with WebGL 2 support.</p>}>
      <PrismRun />
    </SceneBoundary>
  );
}

function PrismRun() {
  const runRef = useRef(newRun());
  const activeRef = useRef(false);
  const [hud, setHud] = useState(initialHud);
  const [phase, setPhase] = useState('ready');
  const [ready, setReady] = useState(false);
  const [best, setBest] = useState(readBest);

  function steer(direction) {
    if (activeRef.current) runRef.current.lane = Math.max(-1, Math.min(1, runRef.current.lane + direction));
  }

  function boost(pressed) {
    runRef.current.boost = pressed && activeRef.current;
  }

  useEffect(() => {
    function keyDown(event) {
      if (!activeRef.current) return;
      const key = event.code;
      if (['ArrowLeft', 'ArrowRight', 'Space', 'KeyA', 'KeyD'].includes(key)) event.preventDefault();
      if (key === 'Space') boost(true);
      if (event.repeat) return;
      if (key === 'ArrowLeft' || key === 'KeyA') steer(-1);
      if (key === 'ArrowRight' || key === 'KeyD') steer(1);
    }

    function keyUp(event) {
      if (event.code === 'Space') boost(false);
    }

    const clearBoost = () => boost(false);
    window.addEventListener('keydown', keyDown);
    window.addEventListener('keyup', keyUp);
    window.addEventListener('blur', clearBoost);
    return () => {
      window.removeEventListener('keydown', keyDown);
      window.removeEventListener('keyup', keyUp);
      window.removeEventListener('blur', clearBoost);
    };
  }, []);

  function start() {
    runRef.current = newRun();
    activeRef.current = true;
    setHud(initialHud);
    setPhase('racing');
  }

  function finish(result) {
    setPhase('result');
    if (!best || result.hits > best.hits || (result.hits === best.hits && result.time < best.time)) {
      setBest(result);
      try {
        localStorage.setItem(bestKey, JSON.stringify(result));
      } catch {
        // The current session still retains its best run.
      }
    }
  }

  return (
    <div className="relative h-full overflow-hidden bg-[#060916]">
      <SceneCanvas camera={camera} onCreated={() => setReady(true)}>
        <FlightScene runRef={runRef} activeRef={activeRef} onUpdate={setHud} onFinish={finish} />
      </SceneCanvas>
      <div className="pointer-events-none absolute inset-x-4 top-4 flex flex-wrap gap-2 font-mono text-xs font-bold sm:inset-x-8 sm:top-7 sm:text-sm">
        <span className="rounded-md border border-white/20 bg-black/65 px-3 py-2 text-lime-200">
          Gates {hud.hits}/{course.length}
        </span>
        <span className="rounded-md border border-white/20 bg-black/65 px-3 py-2 text-white">
          {hud.time.toFixed(1)}s
        </span>
        {hud.boost && <span className="rounded-md bg-cyan-500 px-3 py-2 text-slate-950">Boost</span>}
      </div>
      {phase === 'racing' && (
        <div className="absolute inset-x-4 bottom-4 flex flex-col items-center gap-2">
          <p className="rounded-md bg-black/70 px-3 py-1 text-sm text-lime-100">
            Next gate: {laneNames[(course[hud.gates]?.lane ?? 0) + 1]}
          </p>
          <div className="flex gap-3" role="group" aria-label="Flight controls">
            <button className={control} type="button" onClick={() => steer(-1)} aria-label="Steer left"><ArrowLeft size={20} /></button>
            <button className={control} type="button" onClick={() => steer(1)} aria-label="Steer right"><ArrowRight size={20} /></button>
            <button className={control} type="button" aria-label="Hold to boost"
              onPointerDown={(event) => {
                event.currentTarget.setPointerCapture(event.pointerId);
                boost(true);
              }}
              onLostPointerCapture={() => boost(false)}>
              <Zap size={20} />
            </button>
          </div>
        </div>
      )}
      {phase !== 'racing' && (
        <div className="absolute inset-0 grid place-items-center bg-[#060916]/40 p-4">
          <section className="w-full max-w-sm rounded-2xl border border-cyan-400/25 bg-[#0b1220]/95 p-6 text-center shadow-xl sm:p-8">
            <Gauge className="mx-auto mb-3 text-cyan-300" size={30} />
            <h1 className="font-display text-2xl font-black text-white sm:text-3xl">
              {phase === 'result' ? 'Run complete' : 'Prism Run'}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-200">
              {phase === 'result'
                ? `${hud.hits} of ${course.length} gates cleared in ${hud.time.toFixed(1)} seconds.`
                : 'Fly through as many green gates as you can. Use ← and → to change lanes and hold Space to boost.'}
            </p>
            {best && <p className="mt-2 text-sm text-lime-200">Best run {best.hits}/{course.length} gates · {best.time.toFixed(1)}s</p>}
            <button type="button" onClick={start} disabled={!ready}
              className="mt-5 min-h-11 rounded-lg bg-cyan-300 px-6 font-bold text-slate-950 hover:bg-cyan-200 disabled:opacity-55">
              {ready ? phase === 'result' ? 'Race again' : 'Start race' : 'Loading race…'}
            </button>
          </section>
        </div>
      )}
    </div>
  );
}

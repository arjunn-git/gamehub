import * as THREE from 'three';
import { InputManager } from '../../engine/InputManager';
import { AudioManager } from '../../engine/AudioManager';
import { createAdaptiveRenderer } from '../../engine/RendererManager';

const CHECKPOINTS = [
  { x: 0, z: -70 },
  { x: 75, z: -130 },
  { x: 140, z: -60 },
  { x: 140, z: 40 },
  { x: 65, z: 95 },
  { x: 0, z: 30 },
];

export class NeonPursuitEngine {
  constructor(container, onHudUpdate) {
    this.container = container;
    this.onHudUpdate = onHudUpdate;
    this.input = new InputManager();
    this.audio = new AudioManager();

    const { renderer, gpuBackend } = createAdaptiveRenderer(container);
    this.renderer = renderer;
    this.gpuBackend = gpuBackend;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#04050c');
    this.scene.fog = new THREE.FogExp2('#04050c', 0.0065);

    this.camera = new THREE.PerspectiveCamera(
      62,
      container.clientWidth / container.clientHeight,
      0.1,
      450
    );

    this.cameraModes = ['Chase Cam', 'Hood Cam', 'Cinematic High'];
    this.cameraModeIdx = 0;

    this.paused = false;
    this.raceFinished = false;
    this.elapsedTime = 0;
    this.checkpointIdx = 0;
    this.fps = 60;
    this._frameCount = 0;
    this._fpsTimer = 0;

    // Vehicle state
    this.carState = {
      x: 0,
      z: 0,
      angle: 0,
      speed: 0,
      lateralVel: 0,
      maxSpeed: 54,
      accel: 34,
      brakeDecel: 42,
    };

    this.buildings = [];
    this.traffic = [];
    this.wheels = [];
    this.animId = 0;
    this.lastTime = performance.now();

    this._buildEnvironment();
    this._buildCar();
    this._buildTraffic();
    this._buildCheckpointVisual();

    this.input.setCallbacks({
      onPause: () => this.togglePause(),
      onCamera: () => this.cycleCamera(),
      onRestart: () => this.resetRace(),
    });

    this._onResize = () => {
      if (!this.container) return;
      this.camera.aspect = this.container.clientWidth / this.container.clientHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
    };
    window.addEventListener('resize', this._onResize);

    this._loop();
  }

  _buildEnvironment() {
    // Lighting
    const ambient = new THREE.AmbientLight('#1c243b', 1.4);
    this.scene.add(ambient);

    const dirLight = new THREE.DirectionalLight('#00f0ff', 1.8);
    dirLight.position.set(40, 80, 30);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.set(1024, 1024);
    this.scene.add(dirLight);

    const rimLight = new THREE.DirectionalLight('#8b5cf6', 1.2);
    rimLight.position.set(-50, 40, -60);
    this.scene.add(rimLight);

    // Asphalt ground
    const groundGeo = new THREE.PlaneGeometry(500, 500);
    groundGeo.rotateX(-Math.PI / 2);
    const groundMat = new THREE.MeshStandardMaterial({
      color: '#090b12',
      roughness: 0.72,
      metalness: 0.25,
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.receiveShadow = true;
    this.scene.add(ground);

    // Neon road grid lines
    const grid = new THREE.GridHelper(480, 32, '#00f0ff', '#161b2e');
    grid.position.y = 0.03;
    this.scene.add(grid);

    // City skyscrapers (placed off-road)
    const boxGeo = new THREE.BoxGeometry(1, 1, 1);
    const buildingMat = new THREE.MeshStandardMaterial({
      color: '#0b0e18',
      roughness: 0.35,
      metalness: 0.8,
    });

    const placements = [
      [-26, -35, 16, 42, 16],
      [26, -35, 16, 55, 16],
      [-28, -95, 18, 64, 18],
      [35, -95, 16, 48, 16],
      [105, -95, 20, 72, 20],
      [105, -20, 18, 50, 18],
      [175, -20, 18, 60, 18],
      [105, 55, 18, 46, 18],
      [-30, 55, 18, 52, 18],
      [30, 55, 16, 38, 16],
    ];

    for (const [bx, bz, bw, bh, bd] of placements) {
      const mesh = new THREE.Mesh(boxGeo, buildingMat);
      mesh.position.set(bx, bh / 2, bz);
      mesh.scale.set(bw, bh, bd);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      this.scene.add(mesh);

      // Neon rooftop trim
      const trimGeo = new THREE.BoxGeometry(bw + 0.3, 0.45, bd + 0.3);
      const trimMat = new THREE.MeshBasicMaterial({
        color: Math.abs(bx + bz) % 2 === 0 ? '#00f0ff' : '#8b5cf6',
      });
      const trim = new THREE.Mesh(trimGeo, trimMat);
      trim.position.set(bx, bh - 0.5, bz);
      this.scene.add(trim);

      this.buildings.push({
        minX: bx - bw / 2,
        maxX: bx + bw / 2,
        minZ: bz - bd / 2,
        maxZ: bz + bd / 2,
      });
    }
  }

  _buildCar() {
    this.carGroup = new THREE.Group();

    // Sleek wedge chassis
    const bodyGeo = new THREE.BoxGeometry(2.0, 0.65, 4.4);
    const bodyMat = new THREE.MeshStandardMaterial({
      color: '#0e1422',
      roughness: 0.2,
      metalness: 0.9,
    });
    const body = new THREE.Mesh(bodyGeo, bodyMat);
    body.position.y = 0.65;
    body.castShadow = true;
    this.carGroup.add(body);

    // Cabin
    const cabinGeo = new THREE.BoxGeometry(1.55, 0.48, 2.0);
    const cabinMat = new THREE.MeshStandardMaterial({
      color: '#05070d',
      roughness: 0.1,
      metalness: 0.95,
    });
    const cabin = new THREE.Mesh(cabinGeo, cabinMat);
    cabin.position.set(0, 1.15, 0.15);
    this.carGroup.add(cabin);

    // Cyan headlights
    const headMat = new THREE.MeshBasicMaterial({ color: '#00f0ff' });
    const headGeo = new THREE.BoxGeometry(0.45, 0.14, 0.1);
    [-0.65, 0.65].forEach((x) => {
      const hl = new THREE.Mesh(headGeo, headMat);
      hl.position.set(x, 0.68, -2.22);
      this.carGroup.add(hl);
    });

    // Crimson taillights
    this.tailMat = new THREE.MeshBasicMaterial({ color: '#ff0055' });
    [-0.65, 0.65].forEach((x) => {
      const tl = new THREE.Mesh(headGeo, this.tailMat);
      tl.position.set(x, 0.72, 2.22);
      this.carGroup.add(tl);
    });

    // 4 Wheels
    const wheelGeo = new THREE.CylinderGeometry(0.38, 0.38, 0.28, 16);
    wheelGeo.rotateZ(Math.PI / 2);
    const wheelMat = new THREE.MeshStandardMaterial({ color: '#11131a', roughness: 0.8 });
    [
      [-1.02, 0.38, -1.35],
      [1.02, 0.38, -1.35],
      [-1.02, 0.38, 1.35],
      [1.02, 0.38, 1.35],
    ].forEach(([wx, wy, wz]) => {
      const w = new THREE.Mesh(wheelGeo, wheelMat);
      w.position.set(wx, wy, wz);
      this.carGroup.add(w);
      this.wheels.push(w);
    });

    this.scene.add(this.carGroup);
  }

  _buildTraffic() {
    const tGeo = new THREE.BoxGeometry(1.9, 0.75, 4.1);
    const colors = ['#8b5cf6', '#f43f5e', '#38bdf8'];
    for (let i = 0; i < 6; i++) {
      const mat = new THREE.MeshStandardMaterial({
        color: colors[i % colors.length],
        roughness: 0.35,
        metalness: 0.7,
      });
      const mesh = new THREE.Mesh(tGeo, mat);
      const laneX = i % 2 === 0 ? -6 : 6;
      const startZ = -40 - i * 32;
      mesh.position.set(laneX, 0.55, startZ);
      this.scene.add(mesh);
      this.traffic.push({ mesh, speed: 12 + (i % 3) * 4, dir: i % 2 === 0 ? -1 : 1 });
    }
  }

  _buildCheckpointVisual() {
    const ringGeo = new THREE.TorusGeometry(4.5, 0.22, 12, 40);
    const ringMat = new THREE.MeshBasicMaterial({ color: '#00f0ff' });
    this.checkpointRing = new THREE.Mesh(ringGeo, ringMat);
    const cp = CHECKPOINTS[0];
    this.checkpointRing.position.set(cp.x, 4.5, cp.z);
    this.scene.add(this.checkpointRing);
  }

  togglePause() {
    this.paused = !this.paused;
    this._emitHud();
  }

  cycleCamera() {
    this.cameraModeIdx = (this.cameraModeIdx + 1) % this.cameraModes.length;
    this._emitHud();
  }

  resetRace() {
    this.carState.x = 0;
    this.carState.z = 0;
    this.carState.angle = 0;
    this.carState.speed = 0;
    this.carState.lateralVel = 0;
    this.elapsedTime = 0;
    this.checkpointIdx = 0;
    this.raceFinished = false;
    this.paused = false;
    const cp = CHECKPOINTS[0];
    this.checkpointRing.position.set(cp.x, 4.5, cp.z);
    this._emitHud();
  }

  _emitHud() {
    this.onHudUpdate?.({
      speedKmh: Math.round(Math.abs(this.carState.speed) * 3.8),
      elapsedTime: this.elapsedTime,
      checkpoint: this.checkpointIdx,
      totalCheckpoints: CHECKPOINTS.length,
      cameraMode: this.cameraModes[this.cameraModeIdx],
      paused: this.paused,
      raceFinished: this.raceFinished,
      fps: this.fps,
      gpuBackend: this.gpuBackend,
    });
  }

  _loop = () => {
    this.animId = requestAnimationFrame(this._loop);
    const now = performance.now();
    const dt = Math.min(0.05, (now - this.lastTime) / 1000);
    this.lastTime = now;

    // FPS counter
    this._frameCount += 1;
    this._fpsTimer += dt;
    if (this._fpsTimer >= 0.5) {
      this.fps = Math.round(this._frameCount / this._fpsTimer);
      this._frameCount = 0;
      this._fpsTimer = 0;
    }

    if (!this.paused && !this.raceFinished) {
      this.elapsedTime += dt;
      this._updatePhysics(dt);
      this._updateTraffic(dt);
      this._checkCheckpoints();
    }

    this._updateCamera(dt);
    this.renderer.render(this.scene, this.camera);
    this._emitHud();
  };

  _updatePhysics(dt) {
    const { throttle, brake, steer, drift } = this.input.getState();
    const c = this.carState;

    if (throttle > 0 || brake > 0) {
      this.audio.init();
    }

    if (throttle > 0) {
      c.speed += c.accel * throttle * dt;
    } else if (brake > 0) {
      c.speed -= c.brakeDecel * brake * dt;
    } else {
      c.speed *= 1 - 1.6 * dt;
    }

    c.speed = Math.max(-16, Math.min(c.maxSpeed, c.speed));

    // Steering scales with speed
    const steerFactor = Math.min(1, Math.abs(c.speed) / 8) * (c.speed >= 0 ? 1 : -1);
    const turnRate = drift ? 2.6 : 1.95;
    c.angle += steer * turnRate * steerFactor * dt;

    const forwardX = -Math.sin(c.angle);
    const forwardZ = -Math.cos(c.angle);

    const nextX = c.x + forwardX * c.speed * dt;
    const nextZ = c.z + forwardZ * c.speed * dt;

    // Building AABB collision
    let collided = false;
    for (const b of this.buildings) {
      if (nextX > b.minX - 1.5 && nextX < b.maxX + 1.5 && nextZ > b.minZ - 1.5 && nextZ < b.maxZ + 1.5) {
        collided = true;
        break;
      }
    }

    if (collided) {
      c.speed = -c.speed * 0.35;
      this.audio.playCollision();
    } else {
      c.x = Math.max(-230, Math.min(230, nextX));
      c.z = Math.max(-230, Math.min(230, nextZ));
    }

    this.carGroup.position.set(c.x, 0, c.z);
    this.carGroup.rotation.y = c.angle;

    for (const w of this.wheels) {
      w.rotation.x -= c.speed * dt * 1.4;
    }

    this.tailMat.color.set(brake > 0 ? '#ff3366' : '#880022');
    this.audio.updateEngine(c.speed / c.maxSpeed);
  }

  _updateTraffic(dt) {
    const c = this.carState;
    for (const t of this.traffic) {
      t.mesh.position.z += t.speed * t.dir * dt;
      if (t.mesh.position.z < -220) t.mesh.position.z = 220;
      if (t.mesh.position.z > 220) t.mesh.position.z = -220;

      const dx = t.mesh.position.x - c.x;
      const dz = t.mesh.position.z - c.z;
      if (Math.abs(dx) < 2.1 && Math.abs(dz) < 4.0) {
        c.speed = -c.speed * 0.4;
        this.audio.playCollision();
      }
    }
  }

  _checkCheckpoints() {
    const cp = CHECKPOINTS[this.checkpointIdx];
    const dist = Math.hypot(this.carState.x - cp.x, this.carState.z - cp.z);
    this.checkpointRing.rotation.y += 0.03;

    if (dist < 7.5) {
      this.audio.playCheckpoint();
      this.checkpointIdx += 1;
      if (this.checkpointIdx >= CHECKPOINTS.length) {
        this.raceFinished = true;
      } else {
        const nextCp = CHECKPOINTS[this.checkpointIdx];
        this.checkpointRing.position.set(nextCp.x, 4.5, nextCp.z);
      }
    }
  }

  _updateCamera(dt) {
    const c = this.carState;
    const mode = this.cameraModeIdx;
    let targetPos;
    let lookTarget = new THREE.Vector3(c.x, 1.2, c.z);

    if (mode === 0) {
      // Chase cam
      targetPos = new THREE.Vector3(
        c.x + Math.sin(c.angle) * 9.5,
        4.0,
        c.z + Math.cos(c.angle) * 9.5
      );
    } else if (mode === 1) {
      // Hood cam
      targetPos = new THREE.Vector3(
        c.x - Math.sin(c.angle) * 0.6,
        1.7,
        c.z - Math.cos(c.angle) * 0.6
      );
      lookTarget = new THREE.Vector3(
        c.x - Math.sin(c.angle) * 18,
        1.4,
        c.z - Math.cos(c.angle) * 18
      );
    } else {
      // High cinematic cam
      targetPos = new THREE.Vector3(
        c.x + Math.sin(c.angle) * 16,
        11.5,
        c.z + Math.cos(c.angle) * 16
      );
    }

    this.camera.position.lerp(targetPos, 1 - Math.exp(-dt * 8));
    this.camera.lookAt(lookTarget);
  }

  dispose() {
    cancelAnimationFrame(this.animId);
    window.removeEventListener('resize', this._onResize);
    this.input.dispose();
    this.audio.dispose();
    this.renderer.dispose();
    if (this.renderer.domElement?.parentNode) {
      this.renderer.domElement.parentNode.removeChild(this.renderer.domElement);
    }
  }
}

import * as THREE from './vendor/three.module.js';
import { FOOL_VOLUME } from './assets/fool-volume.js';

export const ORBIT_SKILLS = [
  {
    id: 'blender',
    name: 'Blender',
    tier: 'Core, Since 2021',
    detail: 'Primary 3D suite for modeling, look development, lighting, and visual scenes.',
    radius: 2.34,
    tiltX: 0.36,
    tiltZ: -0.2,
    speed: 0.34,
    phase: 0.45,
    color: 0xd4a24c,
    hex: '#d4a24c',
    core: true,
  },
  {
    id: '3dsmax',
    name: '3ds Max',
    tier: 'Core, Since 2021',
    detail: 'Structured 3D modeling, architectural geometry, and freelance asset workflows.',
    radius: 2.56,
    tiltX: -0.32,
    tiltZ: 0.26,
    speed: -0.28,
    phase: 3.55,
    color: 0xe6d3a3,
    hex: '#e6d3a3',
    core: true,
  },
  {
    id: 'python',
    name: 'Python',
    tier: 'Exploring',
    detail: 'Scripting, algorithms, and computer science coursework at UNDIP.',
    radius: 2.86,
    tiltX: 0.48,
    tiltZ: 0.18,
    speed: 0.21,
    phase: 1.15,
    color: 0xe6e8f2,
    hex: '#e6e8f2',
    core: false,
  },
  {
    id: 'cpp',
    name: 'C++',
    tier: 'Exploring',
    detail: 'Data structures, algorithmic problem solving, and memory-aware code.',
    radius: 3.02,
    tiltX: -0.42,
    tiltZ: -0.24,
    speed: 0.18,
    phase: 2.55,
    color: 0xc9cdd6,
    hex: '#c9cdd6',
    core: false,
  },
  {
    id: 'htmljs',
    name: 'HTML / JS',
    tier: 'Exploring',
    detail: 'Interactive web interfaces and deployed coursework apps on Vercel.',
    radius: 3.16,
    tiltX: 0.22,
    tiltZ: -0.4,
    speed: -0.17,
    phase: 4.35,
    color: 0xd4a24c,
    hex: '#d4a24c',
    core: false,
  },
  {
    id: 'figma',
    name: 'Figma',
    tier: 'Exploring',
    detail: 'Interface layout, prototyping, and visual planning before building.',
    radius: 2.94,
    tiltX: -0.18,
    tiltZ: 0.44,
    speed: 0.2,
    phase: 5.3,
    color: 0xc94f5d,
    hex: '#c94f5d',
    core: false,
  },
  {
    id: 'git',
    name: 'Git',
    tier: 'Exploring',
    detail: 'Version control and public repositories hosted on GitHub.',
    radius: 3.26,
    tiltX: 0.4,
    tiltZ: 0.34,
    speed: -0.15,
    phase: 0.05,
    color: 0xd4d6e3,
    hex: '#d4d6e3',
    core: false,
  },
];

function drawSkillBadgeTexture(skill) {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const cx = size / 2;
  const cy = size / 2;

  const aura = ctx.createRadialGradient(cx, cy, 42, cx, cy, 114);
  aura.addColorStop(0, skill.core ? 'rgba(212, 162, 76, 0.30)' : 'rgba(201, 205, 214, 0.20)');
  aura.addColorStop(0.65, 'rgba(201, 205, 214, 0.06)');
  aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = aura;
  ctx.fillRect(0, 0, size, size);

  ctx.beginPath();
  ctx.arc(cx, cy, 62, 0, Math.PI * 2);
  ctx.fillStyle = '#07070d';
  ctx.fill();
  ctx.lineWidth = skill.core ? 5 : 3.5;
  ctx.strokeStyle = skill.hex;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, cy, 52, 0, Math.PI * 2);
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
  ctx.stroke();

  ctx.save();
  ctx.translate(cx, cy);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (skill.id === 'blender') {
    ctx.strokeStyle = '#ffb829';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(7, 5, 20, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(7, 5, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-10, -4);
    ctx.lineTo(-32, -4);
    ctx.moveTo(-4, -13);
    ctx.lineTo(-20, -26);
    ctx.moveTo(-10, 11);
    ctx.lineTo(-26, 26);
    ctx.stroke();
  } else if (skill.id === '3dsmax') {
    ctx.strokeStyle = '#e6d3a3';
    ctx.lineWidth = 6.5;
    ctx.beginPath();
    ctx.moveTo(-22, -26);
    ctx.lineTo(20, -26);
    ctx.lineTo(-2, -1);
    ctx.lineTo(24, 26);
    ctx.lineTo(-22, 26);
    ctx.lineTo(0, 0);
    ctx.closePath();
    ctx.stroke();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(-9, -13);
    ctx.lineTo(9, -13);
    ctx.stroke();
  } else if (skill.id === 'python') {
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.roundRect(-22, -24, 28, 20, 8);
    ctx.stroke();
    ctx.strokeStyle = '#ffb829';
    ctx.beginPath();
    ctx.roundRect(-6, 4, 28, 20, 8);
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(-12, -14, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffb829';
    ctx.beginPath();
    ctx.arc(12, 14, 3.2, 0, Math.PI * 2);
    ctx.fill();
  } else if (skill.id === 'cpp') {
    ctx.strokeStyle = '#c9cdd6';
    ctx.lineWidth = 5.5;
    ctx.beginPath();
    for (let i = 0; i < 6; i += 1) {
      const a = (i * Math.PI) / 3 - Math.PI / 6;
      const x = Math.cos(a) * 30;
      const y = Math.sin(a) * 30;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.font = '600 24px "Archivo", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('C++', 0, 2);
  } else if (skill.id === 'htmljs') {
    ctx.strokeStyle = '#ffb829';
    ctx.lineWidth = 6.5;
    ctx.beginPath();
    ctx.moveTo(-13, -17);
    ctx.lineTo(-28, 0);
    ctx.lineTo(-13, 17);
    ctx.moveTo(13, -17);
    ctx.lineTo(28, 0);
    ctx.lineTo(13, 17);
    ctx.stroke();
    ctx.strokeStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(6, -22);
    ctx.lineTo(-6, 22);
    ctx.stroke();
  } else if (skill.id === 'figma') {
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.roundRect(-18, -28, 18, 18, 9);
    ctx.roundRect(0, -28, 18, 18, 9);
    ctx.roundRect(-18, -10, 18, 18, 9);
    ctx.roundRect(-18, 8, 18, 18, 9);
    ctx.stroke();
    ctx.strokeStyle = '#e0566a';
    ctx.beginPath();
    ctx.arc(9, -1, 9, 0, Math.PI * 2);
    ctx.stroke();
  } else if (skill.id === 'git') {
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 5.5;
    ctx.save();
    ctx.rotate(Math.PI / 4);
    ctx.beginPath();
    ctx.roundRect(-22, -22, 44, 44, 6);
    ctx.stroke();
    ctx.restore();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(0, -13);
    ctx.lineTo(0, 15);
    ctx.moveTo(2, -9);
    ctx.lineTo(13, 2);
    ctx.stroke();
    ctx.fillStyle = '#ffb829';
    ctx.beginPath();
    ctx.arc(0, -13, 5, 0, Math.PI * 2);
    ctx.arc(0, 15, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#c94f5d';
    ctx.beginPath();
    ctx.arc(13, 2, 5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  ctx.font = '600 22px "Archivo", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.fillText(skill.name, cx, cy + 94);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createStarSpriteTexture() {
  const size = 64;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255, 255, 255, 1)');
  g.addColorStop(0.28, 'rgba(235, 224, 198, 0.85)');
  g.addColorStop(0.6, 'rgba(212, 162, 76, 0.22)');
  g.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(c);
}

// Soft rolling gray fog wisp texture
function createFogWispTexture() {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 6, 128, 128, 124);
  g.addColorStop(0, 'rgba(155, 152, 178, 0.22)');
  g.addColorStop(0.38, 'rgba(98, 92, 128, 0.12)');
  g.addColorStop(0.72, 'rgba(46, 42, 66, 0.05)');
  g.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Star-constellation Pathway sigils (tiny glowing star nodes + whisper-thin starlight threads)
function drawPathwayConstellationTexture(kind) {
  const size = 192;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const cx = size / 2;
  const cy = size / 2;

  const drawStarNode = (x, y, r, color) => {
    const glow = ctx.createRadialGradient(x, y, 0, x, y, r * 3.8);
    glow.addColorStop(0, color);
    glow.addColorStop(0.38, color.replace('1)', '0.45)'));
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y, r * 3.8, 0, Math.PI * 2);
    ctx.fill();

    // Sharp 4-point star glint
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(x - r * 2.1, y);
    ctx.lineTo(x + r * 2.1, y);
    ctx.moveTo(x, y - r * 2.1);
    ctx.lineTo(x, y + r * 2.1);
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(x, y, r * 0.72, 0, Math.PI * 2);
    ctx.fill();
  };

  // Constellation node/edge graphs inspired by LoTM Pathways (normalized to -1..1)
  const patterns = {
    error: {
      // Monocle ring + chain tail
      nodes: [
        [0, -0.58], [0.44, -0.34], [0.52, 0.14], [0.16, 0.48],
        [-0.36, 0.42], [-0.54, -0.05], [-0.34, -0.44],
        [0.64, 0.46], [0.46, 0.78],
      ],
      edges: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,0],[2,7],[7,8]],
      goldIdx: [0, 2, 8],
    },
    door: {
      // Starlight portal keyhole
      nodes: [
        [0, -0.64], [0.28, -0.36], [0.18, -0.06], [0.38, 0.62],
        [-0.38, 0.62], [-0.18, -0.06], [-0.28, -0.36], [0, -0.34],
      ],
      edges: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,0],[2,5]],
      goldIdx: [0, 7],
    },
    sun: {
      // Solar 6-point radiance star
      nodes: [
        [0, 0], [0, -0.7], [0.6, -0.34], [0.6, 0.34],
        [0, 0.7], [-0.6, 0.34], [-0.6, -0.34],
      ],
      edges: [[0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[1,2],[2,3],[3,4],[4,5],[5,6],[6,1]],
      goldIdx: [0, 1, 4],
    },
    star: {
      // Crescent moon & guiding stars
      nodes: [
        [0.14, -0.66], [-0.28, -0.46], [-0.52, -0.02], [-0.32, 0.46],
        [0.18, 0.66], [-0.08, 0.28], [-0.14, -0.18], [0.54, -0.22],
      ],
      edges: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,0]],
      goldIdx: [0, 7],
    },
    visionary: {
      // All-seeing diamond eye
      nodes: [
        [-0.72, 0], [-0.26, -0.38], [0.26, -0.38], [0.72, 0],
        [0.26, 0.38], [-0.26, 0.38], [0, -0.16], [0, 0.16],
      ],
      edges: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[1,6],[6,7],[7,4]],
      goldIdx: [0, 3, 6, 7],
    },
    fortune: {
      // Octagonal fate wheel
      nodes: [
        [0, 0], [0, -0.64], [0.46, -0.46], [0.64, 0],
        [0.46, 0.46], [0, 0.64], [-0.46, 0.46], [-0.64, 0], [-0.46, -0.46],
      ],
      edges: [[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,1],[0,1],[0,3],[0,5],[0,7]],
      goldIdx: [0, 2, 6],
    },
    hermit: {
      // Mystic hourglass / hidden sage
      nodes: [
        [-0.48, -0.62], [0.48, -0.62], [0, 0], [-0.48, 0.62], [0.48, 0.62], [0, -0.32],
      ],
      edges: [[0,1],[1,2],[2,0],[2,3],[3,4],[4,2]],
      goldIdx: [2, 5],
    },
    moon: {
      // Crimson moon crown
      nodes: [
        [-0.56, 0.2], [-0.36, -0.36], [0, -0.58], [0.36, -0.36], [0.56, 0.2], [0, 0.48],
      ],
      edges: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[1,5],[3,5]],
      goldIdx: [2, 5],
    },
  };

  const pat = patterns[kind] || patterns.error;
  const scale = 68;
  const pts = pat.nodes.map(([nx, ny]) => [cx + nx * scale, cy + ny * scale]);

  // Whisper-thin constellation connecting lines
  ctx.strokeStyle = 'rgba(196, 186, 238, 0.34)';
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  for (const [a, b] of pat.edges) {
    ctx.moveTo(pts[a][0], pts[a][1]);
    ctx.lineTo(pts[b][0], pts[b][1]);
  }
  ctx.stroke();

  // Twinkling star vertices
  pts.forEach(([x, y], idx) => {
    const isGold = pat.goldIdx.includes(idx);
    const col = isGold ? 'rgba(255, 196, 78, 1)' : 'rgba(218, 210, 255, 1)';
    drawStarNode(x, y, isGold ? 3.2 : 2.2, col);
  });

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Real-time GLSL domain-warped FBM volumetric Gray Fog smoke layer
function createVolumetricFogLayer() {
  const uniforms = {
    uTime: { value: 0 },
    uAspect: { value: window.innerWidth / Math.max(1, window.innerHeight) },
    uOpacity: { value: 1.0 },
    uScroll: { value: 0.0 },
    uMouse: { value: new THREE.Vector2(0.5, 0.5) },
  };

  const mat = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    depthTest: false,
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      precision mediump float;
      varying vec2 vUv;

      uniform float uTime;
      uniform float uAspect;
      uniform float uOpacity;
      uniform float uScroll;
      uniform vec2 uMouse;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.52;
        mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p = rot * p * 2.02 + vec2(11.3, 7.1);
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec2 uv = vUv;
        vec2 p = vec2((uv.x - 0.5) * uAspect, uv.y);

        // Gentle cursor turbulence nudge
        vec2 mDiff = uv - uMouse;
        float mDist = length(mDiff * vec2(uAspect, 1.0));
        float mSwirl = smoothstep(0.36, 0.0, mDist) * 0.22;
        p += vec2(-mDiff.y, mDiff.x) * mSwirl;

        float t = uTime * 0.24;

        // Layer 1: Foreground heavy billowing smoke sweeping across bottom & flanks
        vec2 p1 = p * vec2(1.9, 2.35) + vec2(-t * 0.62, -t * 0.14 + uScroll * 0.35);
        vec2 q1 = vec2(
          fbm(p1 + vec2(0.0, 0.0)),
          fbm(p1 + vec2(5.2, 1.3) + vec2(t * 0.26, -t * 0.12))
        );
        float smoke1 = fbm(p1 + 2.1 * q1 + vec2(-t * 0.35, t * 0.08));

        // Layer 2: Counter-drifting wispy tendrils curling over the stone floor & stairs
        vec2 p2 = p * vec2(2.7, 3.1) + vec2(t * 0.44, -t * 0.18 - uScroll * 0.25);
        float smoke2 = fbm(p2 + 1.65 * q1.yx);

        float billow = smoothstep(0.34, 0.86, smoke1 * 0.68 + smoke2 * 0.42);
        float wisp = smoothstep(0.42, 0.9, smoke2);

        // Concentrate thick smoke at bottom foreground and sweeping up left/right flanks
        float bottomMask = smoothstep(0.56, 0.0, uv.y);
        float sideFlanks = smoothstep(0.14, 0.52, abs(uv.x - 0.5)) * smoothstep(0.84, 0.08, uv.y);
        // Subtle mid-horizon mist drifting between the distant Sefirah pillars
        float pillarBand = smoothstep(0.24, 0.46, uv.y) * smoothstep(0.76, 0.48, uv.y) * 0.32;

        // Keep center text pocket breathable for crisp WCAG AA readability
        float centerClear = 1.0 - smoothstep(0.26, 0.04, length((uv - vec2(0.5, 0.36)) * vec2(1.1, 1.75))) * 0.45;

        float density = (bottomMask * 0.88 + sideFlanks * 0.55 + pillarBand) * centerClear;
        float alpha = clamp((billow * 0.42 + wisp * 0.18) * density * uOpacity, 0.0, 0.52);

        // Authentic cool slate-silver Gray Fog palette matching Sefirah Castle
        vec3 deepFog = vec3(0.27, 0.29, 0.37);
        vec3 midFog  = vec3(0.49, 0.52, 0.61);
        vec3 wispCol = vec3(0.68, 0.72, 0.80);
        vec3 col = mix(deepFog, midFog, smoothstep(0.2, 0.75, smoke1));
        col = mix(col, wispCol, wisp * 0.45);

        gl_FragColor = vec4(col, alpha);
      }
    `,
  });

  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat);
  mesh.position.set(0, 0, -2.2);
  mesh.renderOrder = 1;
  return { mesh, uniforms };
}

// Layered Gray Fog + drifting star-constellation Pathway sigils reactive to scroll
function createGrayFogAndConstellations() {
  const group = new THREE.Group();

  // Layered rolling Gray Fog plumes across the Sefirah Castle backdrop
  const fogTex = createFogWispTexture();
  const fogSpecs = [
    { x: -5.4, y: -2.8, z: -5.8, sx: 8.8, sy: 4.2, op: 0.26, px: 0.9, py: 0.65 },
    { x: 0.2, y: -3.4, z: -6.5, sx: 11.2, sy: 4.8, op: 0.24, px: -0.7, py: 0.55 },
    { x: 5.5, y: -2.6, z: -5.6, sx: 8.6, sy: 4.2, op: 0.26, px: -0.95, py: 0.7 },
    { x: -5.8, y: 2.3, z: -6.8, sx: 8.2, sy: 4.6, op: 0.18, px: 0.85, py: 0.45 },
    { x: 5.9, y: 2.1, z: -6.6, sx: 8.0, sy: 4.5, op: 0.18, px: -0.85, py: 0.48 },
    { x: -1.8, y: 0.4, z: -7.4, sx: 9.5, sy: 5.0, op: 0.14, px: 0.5, py: 0.35 },
  ];

  const fogSprites = fogSpecs.map((f, idx) => {
    const mat = new THREE.SpriteMaterial({
      map: fogTex,
      transparent: true,
      opacity: f.op,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const sp = new THREE.Sprite(mat);
    sp.position.set(f.x, f.y, f.z);
    sp.scale.set(f.sx, f.sy, 1);
    group.add(sp);
    return { sprite: sp, ...f, phase: idx * 1.25 };
  });

  // 10 small Pathway star-constellations scattered across depth; each shifts smoothly on scroll
  const sigilSpecs = [
    { kind: 'error',     x: -5.1, y:  2.35, z: -3.6, scale: 0.78, scrollX:  1.15, scrollY:  2.4, phase: 0.3 },
    { kind: 'door',      x:  5.2, y:  2.15, z: -3.9, scale: 0.74, scrollX: -1.25, scrollY:  2.1, phase: 1.4 },
    { kind: 'sun',       x: -6.0, y: -0.25, z: -4.4, scale: 0.68, scrollX:  1.45, scrollY:  1.8, phase: 2.2 },
    { kind: 'star',      x:  5.8, y: -0.45, z: -4.1, scale: 0.72, scrollX: -1.35, scrollY:  2.2, phase: 3.1 },
    { kind: 'visionary', x: -4.4, y: -2.45, z: -3.8, scale: 0.66, scrollX:  0.95, scrollY:  2.6, phase: 4.0 },
    { kind: 'fortune',   x:  4.5, y: -2.35, z: -4.0, scale: 0.7,  scrollX: -1.05, scrollY:  2.3, phase: 4.9 },
    { kind: 'hermit',    x: -2.9, y:  2.95, z: -5.2, scale: 0.56, scrollX:  0.75, scrollY:  1.5, phase: 5.5 },
    { kind: 'moon',      x:  3.0, y:  2.85, z: -5.0, scale: 0.58, scrollX: -0.8,  scrollY:  1.6, phase: 0.9 },
    { kind: 'error',     x: -3.2, y: -3.1,  z: -5.4, scale: 0.54, scrollX:  0.85, scrollY:  1.7, phase: 2.8 },
    { kind: 'door',      x:  3.3, y: -3.0,  z: -5.2, scale: 0.55, scrollX: -0.9,  scrollY:  1.9, phase: 3.7 },
  ];

  const texCache = new Map();
  const sigils = sigilSpecs.map((cfg) => {
    if (!texCache.has(cfg.kind)) {
      texCache.set(cfg.kind, drawPathwayConstellationTexture(cfg.kind));
    }
    const mat = new THREE.SpriteMaterial({
      map: texCache.get(cfg.kind),
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const sp = new THREE.Sprite(mat);
    sp.position.set(cfg.x, cfg.y, cfg.z);
    sp.scale.set(cfg.scale, cfg.scale, 1);
    group.add(sp);
    return { sprite: sp, ...cfg };
  });

  return { group, fogSprites, sigils };
}

function createSefirahSealGroup() {
  const group = new THREE.Group();

  const ringPts = [];
  const segs = 96;
  const rOuter = 2.08;
  const rInner = 1.94;
  for (let i = 0; i < segs; i += 1) {
    const a1 = (i / segs) * Math.PI * 2;
    const a2 = ((i + 1) / segs) * Math.PI * 2;
    ringPts.push(
      Math.cos(a1) * rOuter, Math.sin(a1) * rOuter, 0,
      Math.cos(a2) * rOuter, Math.sin(a2) * rOuter, 0
    );
    ringPts.push(
      Math.cos(a1) * rInner, Math.sin(a1) * rInner, 0,
      Math.cos(a2) * rInner, Math.sin(a2) * rInner, 0
    );
    if (i % 4 === 0) {
      ringPts.push(
        Math.cos(a1) * rInner, Math.sin(a1) * rInner, 0,
        Math.cos(a1) * rOuter, Math.sin(a1) * rOuter, 0
      );
    }
  }
  const ringGeo = new THREE.BufferGeometry();
  ringGeo.setAttribute('position', new THREE.Float32BufferAttribute(ringPts, 3));
  const ringMat = new THREE.LineBasicMaterial({
    color: 0xd4a24c,
    transparent: true,
    opacity: 0.3,
  });
  const outerRing = new THREE.LineSegments(ringGeo, ringMat);
  outerRing.position.z = -0.3;
  group.add(outerRing);

  const triPts = [];
  const rTri = 1.92;
  for (let i = 0; i < 3; i += 1) {
    const a1 = (i * Math.PI * 2) / 3 + Math.PI / 2;
    const a2 = (((i + 1) % 3) * Math.PI * 2) / 3 + Math.PI / 2;
    triPts.push(
      Math.cos(a1) * rTri, Math.sin(a1) * rTri, 0,
      Math.cos(a2) * rTri, Math.sin(a2) * rTri, 0
    );
  }
  const triGeo = new THREE.BufferGeometry();
  triGeo.setAttribute('position', new THREE.Float32BufferAttribute(triPts, 3));
  const triMat = new THREE.LineBasicMaterial({
    color: 0xffb829,
    transparent: true,
    opacity: 0.25,
  });
  const triangle = new THREE.LineSegments(triGeo, triMat);
  triangle.position.z = -0.38;
  group.add(triangle);

  const flareGeo = new THREE.BufferGeometry();
  flareGeo.setAttribute(
    'position',
    new THREE.Float32BufferAttribute([0, -2.45, -0.22, 0, 2.45, -0.22], 3)
  );
  const flareMat = new THREE.LineBasicMaterial({
    color: 0xc9cdd6,
    transparent: true,
    opacity: 0.24,
  });
  const flare = new THREE.Line(flareGeo, flareMat);
  group.add(flare);

  return { group, outerRing, triangle, ringMat, triMat, flareMat };
}

function buildOrbitTrack(skill) {
  const pts = [];
  const segs = 96;
  const euler = new THREE.Euler(skill.tiltX, 0, skill.tiltZ, 'XYZ');
  const vec = new THREE.Vector3();
  for (let i = 0; i <= segs; i += 1) {
    const a = (i / segs) * Math.PI * 2;
    vec.set(Math.cos(a) * skill.radius, 0, Math.sin(a) * skill.radius).applyEuler(euler);
    pts.push(vec.x, vec.y, vec.z);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  const mat = new THREE.LineBasicMaterial({
    color: skill.core ? 0xd4a24c : 0x7c8098,
    transparent: true,
    opacity: skill.core ? 0.26 : 0.14,
  });
  return { line: new THREE.Line(geo, mat), material: mat, euler };
}

function isSoftwareWebGL(renderer) {
  try {
    const gl = renderer.getContext();
    const dbg = gl && gl.getExtension('WEBGL_debug_renderer_info');
    if (dbg) {
      const info = String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '');
      if (/swiftshader|llvmpipe|software|basic render|mesa offscreen/i.test(info)) {
        return true;
      }
    }
  } catch {
    // Ignore extension lookup errors.
  }
  return false;
}

export function initFoolUniverse({ canvas, introSlot, interactionLayer, onSelectSkill, reducedMotion }) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: false,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch {
    return null;
  }

  let lowPowerMode = isSoftwareWebGL(renderer);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0, 9.6);

  const getDpr = () => (lowPowerMode ? 1 : Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setPixelRatio(getDpr());
  renderer.setSize(window.innerWidth, window.innerHeight);

  const root = new THREE.Group();
  scene.add(root);

  // Volumetric 3D Fool Pathway Emblem with jewel-like crisp GLSL particles.
  const totalRaw = FOOL_VOLUME.length / 4;
  const stride = lowPowerMode ? 2 : 1;
  const count = Math.ceil(totalRaw / stride);
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const phases = new Float32Array(count);

  const cWhite = new THREE.Color('#f4f1ea');
  const cGold = new THREE.Color('#d4a24c');
  const cWarmGold = new THREE.Color('#e6b963');
  const cEmblemCrimson = new THREE.Color('#c94f5d');
  const cSilver = new THREE.Color('#c9cdd6');
  const sizeBoost = lowPowerMode ? 1.24 : 1.0;

  let outIdx = 0;
  for (let i = 0; i < totalRaw; i += stride) {
    const x = FOOL_VOLUME[i * 4] * 1.78;
    const y = FOOL_VOLUME[i * 4 + 1] * 1.78;
    const z = FOOL_VOLUME[i * 4 + 2] * 2.15;
    const layer = FOOL_VOLUME[i * 4 + 3];

    positions[outIdx * 3] = x;
    positions[outIdx * 3 + 1] = y;
    positions[outIdx * 3 + 2] = z;

    const hash = Math.sin(i * 12.9898) * 43758.5453;
    const frac = hash - Math.floor(hash);

    let col = cWhite;
    if (layer === 2) {
      col = frac > 0.78 ? cWarmGold : cWhite;
      sizes[outIdx] = (5.4 + frac * 2.2) * sizeBoost;
    } else if (layer === 1) {
      if (frac < 0.48) col = cGold;
      else if (frac < 0.82) col = cSilver;
      else if (frac < 0.93) col = cWarmGold;
      else col = cEmblemCrimson;
      sizes[outIdx] = (4.4 + frac * 2.2) * sizeBoost;
    } else {
      col = frac > 0.45 ? cWhite : cWarmGold;
      sizes[outIdx] = (6.2 + frac * 2.6) * sizeBoost;
    }

    colors[outIdx * 3] = col.r;
    colors[outIdx * 3 + 1] = col.g;
    colors[outIdx * 3 + 2] = col.b;
    phases[outIdx] = frac * Math.PI * 2;
    outIdx += 1;
  }

  const emblemGeo = new THREE.BufferGeometry();
  emblemGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  emblemGeo.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
  emblemGeo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  emblemGeo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

  const emblemUniforms = {
    uTime: { value: 0 },
    uDisperse: { value: 0.0 },
    uOpacity: { value: 1.0 },
    uPointer: { value: new THREE.Vector3(99, 99, 0) },
    uPixelRatio: { value: getDpr() },
  };

  const emblemMat = new THREE.ShaderMaterial({
    uniforms: emblemUniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: `
      attribute vec3 aColor;
      attribute float aSize;
      attribute float aPhase;

      uniform float uTime;
      uniform float uDisperse;
      uniform float uOpacity;
      uniform vec3 uPointer;
      uniform float uPixelRatio;

      varying vec3 vColor;
      varying float vAlpha;

      void main() {
        vec3 basePos = position;

        // Subtle living breath across 3D axes
        basePos.x += sin(uTime * 0.85 + aPhase) * 0.014;
        basePos.y += cos(uTime * 0.95 + aPhase * 1.25) * 0.014;
        basePos.z += sin(uTime * 0.7 + aPhase * 0.75) * 0.022;

        // Scroll dispersion expands particles smoothly into deep nebula mist
        vec3 radial = normalize(basePos + vec3(0.001));
        basePos += radial * uDisperse * (1.2 + sin(aPhase) * 0.6);

        // Real-time 3D cursor repulsion and swirl
        vec3 diff = basePos - uPointer;
        float dist = length(diff.xy);
        float influence = smoothstep(0.88, 0.0, dist) * (1.0 - uDisperse * 0.7);
        vec2 swirl = vec2(-diff.y, diff.x);
        basePos.xy += (normalize(diff.xy + vec2(0.0001)) * 0.3 + swirl * 0.2) * influence;
        basePos.z += influence * 0.38;

        vec4 mvPosition = modelViewMatrix * vec4(basePos, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        gl_PointSize = aSize * uPixelRatio * (8.5 / max(1.5, -mvPosition.z));

        vColor = aColor;
        vAlpha = (0.5 + 0.22 * sin(uTime * 1.6 + aPhase)) * uOpacity;
      }
    `,
    fragmentShader: `
      varying vec3 vColor;
      varying float vAlpha;

      void main() {
        vec2 uv = gl_PointCoord - vec2(0.5);
        float d = length(uv);
        if (d > 0.5) discard;
        float core = smoothstep(0.5, 0.06, d);
        float sparkle = pow(core, 1.7);
        gl_FragColor = vec4(vColor, sparkle * vAlpha);
      }
    `,
  });

  const emblemPoints = new THREE.Points(emblemGeo, emblemMat);
  root.add(emblemPoints);

  const seal = createSefirahSealGroup();
  root.add(seal.group);

  // Subtle deep Gray Fog specks and pulsing Crimson Stars
  const starTex = createStarSpriteTexture();
  const bgCount = 420;
  const bgPos = new Float32Array(bgCount * 3);
  const bgCol = new Float32Array(bgCount * 3);
  const cMist = new THREE.Color('#747992');
  const cCrimson = new THREE.Color('#ff3b5c');

  for (let i = 0; i < bgCount; i += 1) {
    const t = (i / bgCount) * Math.PI * 2;
    const rad = 3.2 + ((i * 47) % 100) / 100 * 11.0;
    bgPos[i * 3] = Math.cos(t * 7.3) * rad;
    bgPos[i * 3 + 1] = (((i * 29) % 100) / 100 - 0.5) * 14.0;
    bgPos[i * 3 + 2] = -2.4 - ((i * 61) % 100) / 100 * 8.5;
    const isCrimson = i % 23 === 0;
    const col = isCrimson ? cCrimson : cMist;
    bgCol[i * 3] = col.r;
    bgCol[i * 3 + 1] = col.g;
    bgCol[i * 3 + 2] = col.b;
  }
  const bgGeo = new THREE.BufferGeometry();
  bgGeo.setAttribute('position', new THREE.BufferAttribute(bgPos, 3));
  bgGeo.setAttribute('color', new THREE.BufferAttribute(bgCol, 3));
  const bgMat = new THREE.PointsMaterial({
    size: 0.14,
    map: starTex,
    vertexColors: true,
    transparent: true,
    opacity: 0.65,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const bgStars = new THREE.Points(bgGeo, bgMat);
  scene.add(bgStars);

  // Soft Gray Fog plumes + 10 small Pathway star-constellations (skip offscreen canvas synthesis on software WebGL)
  const nebula = lowPowerMode
    ? { group: new THREE.Group(), fogSprites: [], sigils: [] }
    : createGrayFogAndConstellations();
  scene.add(nebula.group);

  // Real-time GLSL rolling volumetric Gray Fog smoke layer (GPU only)
  const volFog = lowPowerMode ? null : createVolumetricFogLayer();
  if (volFog) scene.add(volFog.mesh);

  // 7 True 3D Orbiting Skill Planets
  const orreryGroup = new THREE.Group();
  root.add(orreryGroup);

  const planetEntries = ORBIT_SKILLS.map((skill) => {
    const track = buildOrbitTrack(skill);
    orreryGroup.add(track.line);

    const tex = drawSkillBadgeTexture(skill);
    const spriteMat = new THREE.SpriteMaterial({
      map: tex,
      transparent: true,
      depthTest: true,
      depthWrite: false,
    });
    const sprite = new THREE.Sprite(spriteMat);
    const baseScale = skill.core ? 0.86 : 0.72;
    sprite.scale.set(baseScale, baseScale, 1);
    sprite.userData = { skillId: skill.id, baseScale };
    orreryGroup.add(sprite);

    return { skill, track, sprite, baseScale };
  });

  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2(99, 99);
  const pointerPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  const pointerWorld = new THREE.Vector3();
  const localPointer = new THREE.Vector3(99, 99, 0);

  const state = {
    paused: Boolean(reducedMotion),
    selectedId: null,
    hoveredId: null,
    time: 0,
    scrollNorm: 0,
    smoothScroll: 0,
    scrollY: 0,
    dragRotY: 0,
    dragRotX: 0,
    targetDragY: 0,
    targetDragX: 0,
    dragging: false,
    lastX: 0,
    lastY: 0,
    movedDist: 0,
    rafId: 0,
    lastNow: performance.now(),
    cachedIntroAnchor: { x: 0, y: 1.5, scale: 0.56, visH: 7.3 },
    cachedStageAnchor: { x: 1.85, y: 0, scale: 0.9, visH: 7.3 },
    stageCenterScroll: 900,
  };

  function smoothstep(edge0, edge1, x) {
    const t = Math.max(0, Math.min(1, (x - edge0) / Math.max(1, edge1 - edge0)));
    return t * t * (3 - 2 * t);
  }

  function updateScrollTarget() {
    state.scrollY = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    state.scrollNorm = Math.max(0, Math.min(1, state.scrollY / maxScroll));
  }

  function measureSlotAnchor(el, divisor, minScale, maxScale, fallback) {
    const vFovRad = (camera.fov * Math.PI) / 180;
    const visH = 2 * Math.tan(vFovRad / 2) * camera.position.z;
    const visW = visH * camera.aspect;

    if (el) {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const docTop = rect.top + window.scrollY;
        const cx = rect.left + rect.width * 0.5;
        const cyDoc = docTop + rect.height * 0.5;
        const worldX = ((cx / window.innerWidth) - 0.5) * visW;
        const worldYAtTop = (0.5 - (cyDoc / window.innerHeight)) * visH;
        const fitPx = Math.min(rect.width, rect.height);
        const worldSpan = (fitPx / window.innerHeight) * visH;
        const fitScale = Math.max(minScale, Math.min(maxScale, worldSpan / divisor));
        return { x: worldX, y: worldYAtTop, scale: fitScale, visH, cyDoc };
      }
    }
    return { ...fallback, visH, cyDoc: window.innerHeight * 0.35 };
  }

  // Cache intro & orrery screen coordinates only on resize (never inside RAF).
  function cacheAnchors() {
    state.cachedIntroAnchor = measureSlotAnchor(
      introSlot,
      2.85,
      0.56,
      0.92,
      { x: 0, y: 1.45, scale: 0.78 }
    );
    state.cachedStageAnchor = measureSlotAnchor(
      interactionLayer,
      6.0,
      0.46,
      1.12,
      { x: window.innerWidth >= 980 ? 1.85 : 0, y: -6.5, scale: 0.88 }
    );
    state.stageCenterScroll = Math.max(
      window.innerHeight * 0.65,
      state.cachedStageAnchor.cyDoc - window.innerHeight * 0.5
    );
  }

  function getLiveAnchor(a) {
    const scrollWorldShift = (state.scrollY / Math.max(1, window.innerHeight)) * a.visH;
    return { x: a.x, y: a.y + scrollWorldShift, scale: a.scale };
  }

  function onResize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const dpr = getDpr();
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h);
    emblemUniforms.uPixelRatio.value = dpr;

    // Fit volumetric fog plane cleanly to the full camera frustum at z = -2.2
    if (volFog) {
      const fogDist = camera.position.z - volFog.mesh.position.z;
      const fogH = 2 * Math.tan(((camera.fov * Math.PI) / 180) * 0.5) * fogDist;
      volFog.mesh.scale.set(fogH * camera.aspect * 1.04, fogH * 1.04, 1);
      volFog.uniforms.uAspect.value = camera.aspect;
    }

    updateScrollTarget();
    cacheAnchors();
  }

  function updatePointer(clientX, clientY) {
    pointerNdc.x = (clientX / window.innerWidth) * 2 - 1;
    pointerNdc.y = -(clientY / window.innerHeight) * 2 + 1;
  }

  function hitPlanet(clientX, clientY) {
    updatePointer(clientX, clientY);
    raycaster.setFromCamera(pointerNdc, camera);
    const hits = raycaster.intersectObjects(planetEntries.map((p) => p.sprite), false);
    return hits.length > 0 ? hits[0].object.userData.skillId : null;
  }

  if (interactionLayer) {
    interactionLayer.addEventListener('pointerdown', (e) => {
      state.dragging = true;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
      state.movedDist = 0;
    });

    interactionLayer.addEventListener('pointermove', (e) => {
      const hit = hitPlanet(e.clientX, e.clientY);
      state.hoveredId = hit;
      interactionLayer.style.cursor = hit ? 'pointer' : state.dragging ? 'grabbing' : 'grab';
    });

    interactionLayer.addEventListener('pointerleave', () => {
      state.hoveredId = null;
      if (!state.dragging) interactionLayer.style.cursor = 'grab';
    });

    interactionLayer.addEventListener('click', (e) => {
      if (state.movedDist > 8) return;
      const hit = hitPlanet(e.clientX, e.clientY);
      if (hit) {
        state.selectedId = state.selectedId === hit ? null : hit;
        onSelectSkill(state.selectedId);
      }
    });
  }

  window.addEventListener('pointermove', (e) => {
    updatePointer(e.clientX, e.clientY);
    if (!state.dragging) return;
    const dx = e.clientX - state.lastX;
    const dy = e.clientY - state.lastY;
    state.lastX = e.clientX;
    state.lastY = e.clientY;
    state.movedDist += Math.hypot(dx, dy);
    state.targetDragY = Math.max(-1.25, Math.min(1.25, state.targetDragY + dx * 0.0065));
    state.targetDragX = Math.max(-0.75, Math.min(0.75, state.targetDragX + dy * 0.0065));
  });

  window.addEventListener('pointerup', () => {
    state.dragging = false;
  });

  window.addEventListener('scroll', updateScrollTarget, { passive: true });
  window.addEventListener('resize', onResize);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(onResize);
  }
  onResize();

  // Snap initial position immediately to opening cover anchor so frame 1 is exact.
  const initAnchor = getLiveAnchor(state.cachedIntroAnchor);
  root.position.set(initAnchor.x, initAnchor.y, 0);
  root.scale.setScalar(initAnchor.scale);

  const tempVec = new THREE.Vector3();
  if (lowPowerMode && volFog) {
    volFog.mesh.visible = false;
  }

  let slowFrames = 0;
  let onDemandPending = false;

  function renderOnce(now) {
    const tStart = performance.now();
    const dt = Math.min((now - state.lastNow) / 1000, 0.05);
    state.lastNow = now;

    if (!state.paused && !lowPowerMode) {
      state.time += dt;
    }

    emblemUniforms.uTime.value = state.time;

    // Frame-rate independent exponential smoothing for 60Hz-144Hz displays.
    const smooth = (speed) => (lowPowerMode ? 1 : 1 - Math.exp(-dt * speed));
    state.smoothScroll += (state.scrollNorm - state.smoothScroll) * smooth(7.5);
    const s = state.smoothScroll;
    const vh = Math.max(1, window.innerHeight);
    const isDesktop = window.innerWidth >= 980;

    const introLive = getLiveAnchor(state.cachedIntroAnchor);
    const stageLive = getLiveAnchor(state.cachedStageAnchor);

    // Phase 1: glide from centered Opening Cover (#intro) into Interactive Orrery (#fool-stage).
    const tToStage = smoothstep(0, state.stageCenterScroll, state.scrollY);
    // Phase 2: glide from Interactive Orrery into calm centered background void across lower sections.
    const tToVoid = smoothstep(
      state.stageCenterScroll + vh * 0.22,
      state.stageCenterScroll + vh * 0.98,
      state.scrollY
    );

    const stageX = introLive.x + (stageLive.x - introLive.x) * tToStage;
    const stageY = introLive.y + (stageLive.y - introLive.y) * tToStage;
    const stageScale = introLive.scale + (stageLive.scale - introLive.scale) * tToStage;

    const voidScale = isDesktop ? 0.94 : 0.66;
    const targetX = stageX * (1 - tToVoid);
    const targetY = stageY * (1 - tToVoid) + -0.08 * tToVoid;
    const targetZ = -1.45 * tToVoid;
    const targetScale = stageScale + (voidScale - stageScale) * tToVoid;

    // Keep background emblem calm and translucent over borderless text sections.
    const targetDisperse = tToVoid * (0.05 + Math.sin(s * Math.PI * 1.4) * 0.08);
    const targetOpacity = 1.0 - tToVoid * 0.62;
    const scrollRotY = tToStage * 0.24 * (1 - tToVoid) + tToVoid * Math.sin(s * Math.PI * 2.2) * 0.34;
    const scrollRotX = tToVoid * Math.sin(s * Math.PI * 2.0) * 0.12;

    // Orbiting skill planets awaken cleanly on Screen 2, staying uncluttered on Screen 1.
    const planetsAwaken = smoothstep(0.32, 0.92, tToStage);
    const planetOpacity = planetsAwaken * (1.0 - tToVoid * 0.72);

    const follow = smooth(tToVoid < 0.05 ? 11 : 5.8);
    root.position.x += (targetX - root.position.x) * follow;
    root.position.y += (targetY - root.position.y) * follow;
    root.position.z += (targetZ - root.position.z) * follow;
    const curScale = root.scale.x + (targetScale - root.scale.x) * follow;
    root.scale.setScalar(curScale);

    const fade = smooth(6);
    emblemUniforms.uDisperse.value += (targetDisperse - emblemUniforms.uDisperse.value) * fade;
    emblemUniforms.uOpacity.value += (targetOpacity - emblemUniforms.uOpacity.value) * fade;

    seal.ringMat.opacity = (0.24 + planetsAwaken * 0.06) * emblemUniforms.uOpacity.value;
    seal.triMat.opacity = 0.2 * emblemUniforms.uOpacity.value;
    seal.flareMat.opacity = 0.22 * emblemUniforms.uOpacity.value;

    const dragEase = smooth(8);
    state.dragRotY += (state.targetDragY - state.dragRotY) * dragEase;
    state.dragRotX += (state.targetDragX - state.dragRotX) * dragEase;
    const idleY = state.paused || lowPowerMode ? 0 : Math.sin(state.time * 0.38) * 0.18;
    const idleX = state.paused || lowPowerMode ? 0 : Math.cos(state.time * 0.28) * 0.07;
    const mouseTiltY = Number.isFinite(pointerNdc.x) && Math.abs(pointerNdc.x) <= 1 ? pointerNdc.x * 0.14 : 0;
    const mouseTiltX = Number.isFinite(pointerNdc.y) && Math.abs(pointerNdc.y) <= 1 ? -pointerNdc.y * 0.1 : 0;

    root.rotation.y = state.dragRotY + scrollRotY + idleY + mouseTiltY;
    root.rotation.x = state.dragRotX + scrollRotX + idleX + mouseTiltX;

    if (!state.paused && !lowPowerMode) {
      seal.outerRing.rotation.z = state.time * 0.09;
      seal.triangle.rotation.z = -state.time * 0.065;
      bgStars.rotation.y = state.time * 0.015;
    }

    // Soft scroll-reactive drift on Gray Fog plumes and tiny Pathway star-constellations
    const parallaxX = Number.isFinite(pointerNdc.x) && Math.abs(pointerNdc.x) <= 1 ? -pointerNdc.x * 0.28 : 0;
    const parallaxY = Number.isFinite(pointerNdc.y) && Math.abs(pointerNdc.y) <= 1 ? -pointerNdc.y * 0.18 : 0;
    nebula.group.position.x += (parallaxX - nebula.group.position.x) * smooth(4.5);
    nebula.group.position.y += (parallaxY - nebula.group.position.y) * smooth(4.5);

    const backdropTone = 1.0 - tToVoid * 0.34;
    const scrollShift = s * 3.4;

    if (volFog && volFog.mesh.visible) {
      volFog.uniforms.uTime.value = state.time;
      volFog.uniforms.uScroll.value = s;
      volFog.uniforms.uOpacity.value = 1.0 - tToVoid * 0.42;
      if (Number.isFinite(pointerNdc.x) && Math.abs(pointerNdc.x) <= 1) {
        volFog.uniforms.uMouse.value.x += ((pointerNdc.x * 0.5 + 0.5) - volFog.uniforms.uMouse.value.x) * smooth(4);
        volFog.uniforms.uMouse.value.y += ((pointerNdc.y * 0.5 + 0.5) - volFog.uniforms.uMouse.value.y) * smooth(4);
      }
    }

    for (const f of nebula.fogSprites) {
      f.sprite.position.x = f.x + Math.sin(state.time * 0.16 + f.phase) * 0.65 + s * f.px;
      f.sprite.position.y = f.y + Math.cos(state.time * 0.13 + f.phase) * 0.22 + s * f.py;
      f.sprite.material.opacity = f.op * (0.9 + 0.15 * Math.sin(state.time * 0.28 + f.phase));
    }

    for (const sig of nebula.sigils) {
      const rawY = sig.y + scrollShift * sig.scrollY * 0.45 + Math.sin(state.time * 0.38 + sig.phase) * 0.14;
      const wrappedY = ((((rawY + 4.4) % 8.8) + 8.8) % 8.8) - 4.4;
      sig.sprite.position.x = sig.x + Math.sin(scrollShift * 0.9 + sig.phase) * sig.scrollX + Math.cos(state.time * 0.24 + sig.phase) * 0.12;
      sig.sprite.position.y = wrappedY;

      const twinkle = 0.46 + 0.2 * Math.sin(state.time * 1.15 + sig.phase * 2.1);
      sig.sprite.material.opacity = twinkle * backdropTone;
    }

    if (Math.abs(pointerNdc.x) <= 1 && Math.abs(pointerNdc.y) <= 1 && tToVoid < 0.35) {
      raycaster.setFromCamera(pointerNdc, camera);
      pointerPlane.constant = -root.position.z;
      if (raycaster.ray.intersectPlane(pointerPlane, pointerWorld)) {
        localPointer.copy(pointerWorld);
        root.worldToLocal(localPointer);
        emblemUniforms.uPointer.value.lerp(localPointer, smooth(12));
      }
    } else {
      emblemUniforms.uPointer.value.set(99, 99, 0);
    }

    const planetScaleEase = smooth(10);
    for (const entry of planetEntries) {
      const { skill, track, sprite, baseScale } = entry;
      const angle = skill.phase + state.time * skill.speed;
      tempVec.set(Math.cos(angle) * skill.radius, 0, Math.sin(angle) * skill.radius).applyEuler(track.euler);
      sprite.position.copy(tempVec);

      const active = state.selectedId === skill.id || state.hoveredId === skill.id;
      const desiredScale = active ? baseScale * 1.24 : baseScale;
      const nextS = sprite.scale.x + (desiredScale - sprite.scale.x) * planetScaleEase;
      sprite.scale.set(nextS, nextS, 1);

      const depthBoost = tempVec.z < 0 ? 0.64 : 1.0;
      sprite.material.opacity = (active ? 1.0 : depthBoost) * planetOpacity;
      track.material.opacity = (active ? 0.68 : skill.core ? 0.26 : 0.12) * planetOpacity;
      track.material.color.setHex(active ? 0xe5b763 : skill.core ? 0xd4a24c : 0x7c8098);
    }

    renderer.render(scene, camera);

    // Graceful fallback when running on slow software CPU WebGL to avoid main-thread blocking.
    if (!lowPowerMode && performance.now() - tStart > 75) {
      slowFrames += 1;
      if (slowFrames >= 3) {
        lowPowerMode = true;
        if (volFog) volFog.mesh.visible = false;
        renderer.setPixelRatio(1);
      }
    }
  }

  function requestLowPowerRender() {
    if (!lowPowerMode || onDemandPending) return;
    onDemandPending = true;
    requestAnimationFrame((now) => {
      onDemandPending = false;
      renderOnce(now);
    });
  }

  function tick(now) {
    if (document.hidden) {
      state.rafId = 0;
      return;
    }
    renderOnce(now);
    if (!lowPowerMode) {
      state.rafId = requestAnimationFrame(tick);
    } else {
      state.rafId = 0;
    }
  }

  const onVisibility = () => {
    if (!document.hidden && !lowPowerMode && !state.rafId) {
      state.lastNow = performance.now();
      state.rafId = requestAnimationFrame(tick);
    }
  };
  document.addEventListener('visibilitychange', onVisibility);
  window.addEventListener('scroll', requestLowPowerRender, { passive: true });
  window.addEventListener('resize', requestLowPowerRender, { passive: true });
  window.addEventListener('pointermove', requestLowPowerRender, { passive: true });

  if (lowPowerMode) {
    renderOnce(performance.now());
  } else {
    state.rafId = requestAnimationFrame(tick);
  }

  return {
    setPaused(paused) {
      state.paused = Boolean(paused);
      requestLowPowerRender();
    },
    isPaused() {
      return state.paused;
    },
    selectSkill(id) {
      state.selectedId = id;
      requestLowPowerRender();
    },
    highlightSkill(id) {
      state.hoveredId = id;
      requestLowPowerRender();
    },
    resetView() {
      state.targetDragY = 0;
      state.targetDragX = 0;
      requestLowPowerRender();
    },
    destroy() {
      cancelAnimationFrame(state.rafId);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('scroll', updateScrollTarget);
      window.removeEventListener('scroll', requestLowPowerRender);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('resize', requestLowPowerRender);
      window.removeEventListener('pointermove', requestLowPowerRender);
      renderer.dispose();
    },
  };
}

// Mini interactive 3D studio viewport inside the 3D Design Commissions card.
export function initMiniStudioViewport({ canvas, reducedMotion }) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  } catch {
    return null;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 16 / 10, 0.1, 50);
  camera.position.set(0, 0.72, 4.95);
  camera.lookAt(0, -0.06, 0);

  const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
  keyLight.position.set(3, 4, 4);
  scene.add(keyLight);

  const rimMist = new THREE.PointLight(0xc9cdd6, 6.5, 12);
  rimMist.position.set(-3, 1.5, -2);
  scene.add(rimMist);

  const rimGold = new THREE.PointLight(0xd4a24c, 6.0, 12);
  rimGold.position.set(2.5, -1.5, 2.5);
  scene.add(rimGold);

  scene.add(new THREE.AmbientLight(0x3a3d48, 0.9));

  const stageRoot = new THREE.Group();
  scene.add(stageRoot);

  const sefirahMat = new THREE.MeshStandardMaterial({
    color: 0x1a1b22,
    metalness: 0.82,
    roughness: 0.24,
    emissive: 0x2b1d0c,
    emissiveIntensity: 0.45,
    flatShading: true,
  });
  const solidMat = new THREE.MeshStandardMaterial({
    color: 0xa6aab8,
    metalness: 0.12,
    roughness: 0.52,
    flatShading: true,
  });
  const wireMat = new THREE.MeshBasicMaterial({
    color: 0xd4a24c,
    wireframe: true,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xd4a24c,
    metalness: 0.88,
    roughness: 0.22,
    flatShading: true,
  });
  const crimsonMat = new THREE.MeshStandardMaterial({
    color: 0x8f2d3a,
    metalness: 0.45,
    roughness: 0.35,
    emissive: 0x421018,
    emissiveIntensity: 0.6,
    flatShading: true,
  });
  const edgeMat = new THREE.LineBasicMaterial({ color: 0xd4a24c, transparent: true, opacity: 0.45 });

  function makePart(geo, role = 'primary', withEdges = false) {
    const mat = role === 'gold' ? goldMat : role === 'crimson' ? crimsonMat : sefirahMat;
    const mesh = new THREE.Mesh(geo, mat);
    mesh.userData.role = role;
    if (withEdges) {
      const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geo), edgeMat);
      edges.userData.isEdge = true;
      mesh.add(edges);
    }
    return mesh;
  }

  // Model 1: Sefirah Astrolabe Artifact
  const artifactGroup = new THREE.Group();
  const coreMesh = makePart(new THREE.OctahedronGeometry(0.92, 1), 'primary', true);
  const outerRingMesh = makePart(new THREE.TorusGeometry(1.38, 0.045, 14, 64), 'gold');
  const innerRingMesh = makePart(new THREE.TorusGeometry(1.12, 0.025, 12, 48), 'primary');
  outerRingMesh.rotation.x = Math.PI * 0.34;
  innerRingMesh.rotation.y = Math.PI * 0.4;
  innerRingMesh.rotation.x = -Math.PI * 0.24;
  for (let i = 0; i < 4; i += 1) {
    const pin = makePart(new THREE.OctahedronGeometry(0.11, 0), 'crimson');
    const a = (i * Math.PI) / 2;
    pin.position.set(Math.cos(a) * 1.38, Math.sin(a) * 1.38, 0);
    outerRingMesh.add(pin);
  }
  artifactGroup.add(coreMesh, outerRingMesh, innerRingMesh);

  // Model 2: Stylized Victorian Seer Bust (Character Showcase)
  const characterGroup = new THREE.Group();
  const bustBase = makePart(new THREE.CylinderGeometry(0.56, 0.74, 0.22, 8), 'gold', true);
  bustBase.position.y = -1.12;
  const torso = makePart(new THREE.CylinderGeometry(0.44, 0.72, 0.76, 8), 'primary', true);
  torso.position.y = -0.62;
  const pauldronL = makePart(new THREE.BoxGeometry(0.34, 0.24, 0.48), 'primary', true);
  pauldronL.position.set(-0.56, -0.34, 0);
  pauldronL.rotation.z = 0.22;
  const pauldronR = makePart(new THREE.BoxGeometry(0.34, 0.24, 0.48), 'primary', true);
  pauldronR.position.set(0.56, -0.34, 0);
  pauldronR.rotation.z = -0.22;
  const lapelL = makePart(new THREE.BoxGeometry(0.16, 0.42, 0.28), 'gold');
  lapelL.position.set(-0.24, -0.22, 0.24);
  lapelL.rotation.set(0.18, 0.2, 0.25);
  const lapelR = makePart(new THREE.BoxGeometry(0.16, 0.42, 0.28), 'gold');
  lapelR.position.set(0.24, -0.22, 0.24);
  lapelR.rotation.set(0.18, -0.2, -0.25);
  const cravat = makePart(new THREE.OctahedronGeometry(0.13, 0), 'crimson', true);
  cravat.position.set(0, -0.32, 0.44);
  const neck = makePart(new THREE.CylinderGeometry(0.16, 0.2, 0.26, 8), 'primary');
  neck.position.set(0, -0.14, 0.02);
  const head = makePart(new THREE.IcosahedronGeometry(0.38, 1), 'gold', true);
  head.scale.set(0.84, 1.06, 0.92);
  head.position.set(0, 0.24, 0.04);
  const eyeL = makePart(new THREE.OctahedronGeometry(0.055, 0), 'crimson');
  eyeL.position.set(-0.12, 0.28, 0.34);
  const eyeR = makePart(new THREE.OctahedronGeometry(0.055, 0), 'crimson');
  eyeR.position.set(0.12, 0.28, 0.34);
  const monocle = makePart(new THREE.TorusGeometry(0.105, 0.018, 8, 24), 'crimson');
  monocle.position.set(0.13, 0.28, 0.39);
  const hatBrim = makePart(new THREE.CylinderGeometry(0.62, 0.65, 0.06, 12), 'primary', true);
  hatBrim.position.set(0, 0.58, 0.02);
  hatBrim.rotation.z = -0.06;
  const hatRibbon = makePart(new THREE.CylinderGeometry(0.37, 0.38, 0.14, 12), 'crimson');
  hatRibbon.position.set(0, 0.68, 0.02);
  hatRibbon.rotation.z = -0.06;
  const hatCrown = makePart(new THREE.CylinderGeometry(0.42, 0.35, 0.56, 12), 'primary', true);
  hatCrown.position.set(-0.02, 0.94, 0.02);
  hatCrown.rotation.z = -0.06;
  const halo = makePart(new THREE.TorusGeometry(0.86, 0.032, 10, 48), 'gold');
  halo.position.set(0, 0.34, -0.44);
  characterGroup.add(
    bustBase,
    torso,
    pauldronL,
    pauldronR,
    lapelL,
    lapelR,
    cravat,
    neck,
    head,
    eyeL,
    eyeR,
    monocle,
    hatBrim,
    hatRibbon,
    hatCrown,
    halo
  );

  // Model 3: Victorian Brass Lantern (Hard-Surface Prop Showcase)
  const propGroup = new THREE.Group();
  const lanternFoot = makePart(new THREE.CylinderGeometry(0.62, 0.82, 0.22, 8), 'gold', true);
  lanternFoot.position.y = -1.16;
  const lanternPlinth = makePart(new THREE.CylinderGeometry(0.56, 0.62, 0.22, 8), 'primary', true);
  lanternPlinth.position.y = -0.94;
  const lanternCore = makePart(new THREE.OctahedronGeometry(0.42, 0), 'crimson', true);
  lanternCore.scale.set(0.85, 1.35, 0.85);
  lanternCore.position.y = -0.15;
  const cageRingBot = makePart(new THREE.TorusGeometry(0.54, 0.035, 8, 8), 'gold');
  cageRingBot.rotation.x = Math.PI / 2;
  cageRingBot.position.y = -0.82;
  const cageRingTop = makePart(new THREE.TorusGeometry(0.54, 0.035, 8, 8), 'gold');
  cageRingTop.rotation.x = Math.PI / 2;
  cageRingTop.position.y = 0.52;
  propGroup.add(lanternFoot, lanternPlinth, lanternCore, cageRingBot, cageRingTop);
  for (let i = 0; i < 4; i += 1) {
    const a = (i * Math.PI) / 2 + Math.PI / 4;
    const strut = makePart(new THREE.CylinderGeometry(0.035, 0.035, 1.36, 6), 'gold');
    strut.position.set(Math.cos(a) * 0.54, -0.15, Math.sin(a) * 0.54);
    propGroup.add(strut);
  }
  const lanternRoof = makePart(new THREE.ConeGeometry(0.74, 0.52, 8), 'primary', true);
  lanternRoof.position.y = 0.78;
  const lanternCap = makePart(new THREE.CylinderGeometry(0.16, 0.28, 0.22, 8), 'gold');
  lanternCap.position.y = 1.08;
  const lanternHandle = makePart(new THREE.TorusGeometry(0.22, 0.03, 10, 28), 'gold');
  lanternHandle.position.y = 1.34;
  propGroup.add(lanternRoof, lanternCap, lanternHandle);

  // Model 4: Sefirah Temple Courtyard Diorama (3D Map / Environment Showcase)
  const mapGroup = new THREE.Group();
  const baseTier1 = makePart(new THREE.BoxGeometry(2.55, 0.22, 2.55), 'primary', true);
  baseTier1.position.y = -1.2;
  const baseTier2 = makePart(new THREE.BoxGeometry(1.95, 0.18, 1.95), 'primary', true);
  baseTier2.position.y = -1.0;
  const dais = makePart(new THREE.CylinderGeometry(0.55, 0.68, 0.22, 8), 'gold', true);
  dais.position.y = -0.8;
  const portalL = makePart(new THREE.BoxGeometry(0.22, 1.45, 0.26), 'primary', true);
  portalL.position.set(-0.56, -0.18, -0.45);
  const portalR = makePart(new THREE.BoxGeometry(0.22, 1.45, 0.26), 'primary', true);
  portalR.position.set(0.56, -0.18, -0.45);
  const portalTop = makePart(new THREE.BoxGeometry(1.48, 0.22, 0.32), 'gold', true);
  portalTop.position.set(0, 0.62, -0.45);
  const altarOrb = makePart(new THREE.OctahedronGeometry(0.26, 0), 'crimson', true);
  altarOrb.position.set(0, -0.12, 0.08);
  mapGroup.add(baseTier1, baseTier2, dais, portalL, portalR, portalTop, altarOrb);
  const pillarOffsets = [
    [-0.95, -0.95],
    [0.95, -0.95],
    [-0.95, 0.95],
    [0.95, 0.95],
  ];
  for (const [px, pz] of pillarOffsets) {
    const col = makePart(new THREE.CylinderGeometry(0.11, 0.14, 1.25, 8), 'primary', true);
    col.position.set(px, -0.46, pz);
    const cap = makePart(new THREE.BoxGeometry(0.32, 0.12, 0.32), 'gold');
    cap.position.set(px, 0.2, pz);
    mapGroup.add(col, cap);
  }
  mapGroup.scale.setScalar(0.86);
  mapGroup.position.y = 0.08;

  const models = {
    artifact: artifactGroup,
    character: characterGroup,
    prop: propGroup,
    map: mapGroup,
  };

  Object.entries(models).forEach(([key, grp]) => {
    grp.visible = key === 'artifact';
    stageRoot.add(grp);
  });

  const grid = new THREE.GridHelper(6, 12, 0xd4a24c, 0x23242e);
  grid.position.y = -1.35;
  scene.add(grid);

  const state = {
    mode: 'sefirah',
    model: 'artifact',
    scalePop: 1,
    paused: Boolean(reducedMotion),
    inView: true,
    dragging: false,
    lastX: 0,
    rotY: 0.4,
    rafId: 0,
    lastNow: performance.now(),
  };

  const studioLowPower = isSoftwareWebGL(renderer);

  function renderStudio() {
    stageRoot.scale.setScalar(studioLowPower ? 1 : state.scalePop);
    stageRoot.rotation.y = state.rotY;
    renderer.render(scene, camera);
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    camera.aspect = rect.width / rect.height;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(studioLowPower ? 1 : Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(rect.width, rect.height, false);
    if (studioLowPower) renderStudio();
  }

  // Pause rendering automatically while scrolled offscreen to keep GPU budget free.
  let viewObserver = null;
  if ('IntersectionObserver' in window) {
    viewObserver = new IntersectionObserver(
      (entries) => {
        state.inView = entries[0].isIntersecting;
      },
      { threshold: 0.01 }
    );
    viewObserver.observe(canvas);
  }

  function applyModeToAll(mode) {
    Object.values(models).forEach((grp) => {
      grp.traverse((child) => {
        if (child.userData && child.userData.isEdge) {
          child.visible = mode === 'sefirah';
          return;
        }
        if (!child.isMesh) return;
        if (mode === 'wireframe') {
          child.material = wireMat;
        } else if (mode === 'solid') {
          child.material = solidMat;
        } else {
          const role = child.userData.role;
          child.material = role === 'gold' ? goldMat : role === 'crimson' ? crimsonMat : sefirahMat;
        }
      });
    });
  }

  function setMode(mode) {
    state.mode = mode;
    applyModeToAll(mode);
    if (studioLowPower) renderStudio();
  }

  function setModel(name) {
    if (!models[name]) return;
    state.model = name;
    Object.entries(models).forEach(([key, grp]) => {
      grp.visible = key === name;
    });
    state.scalePop = studioLowPower ? 1 : 0.8;
    state.rotY = name === 'character' ? -0.32 : name === 'map' ? 0.52 : state.rotY + 0.5;
    if (studioLowPower) renderStudio();
  }

  canvas.addEventListener('pointerdown', (e) => {
    state.dragging = true;
    state.lastX = e.clientX;
  });

  window.addEventListener('pointermove', (e) => {
    if (!state.dragging) return;
    const dx = e.clientX - state.lastX;
    state.lastX = e.clientX;
    state.rotY += dx * 0.012;
    if (studioLowPower) renderStudio();
  });

  window.addEventListener('pointerup', () => {
    state.dragging = false;
  });

  window.addEventListener('resize', resize);
  resize();

  function animate(now) {
    if (document.hidden) {
      state.rafId = 0;
      return;
    }
    const dt = Math.min((now - state.lastNow) / 1000, 0.05);
    state.lastNow = now;
    if (state.inView) {
      if (!state.paused && !state.dragging) {
        state.rotY += dt * 0.42;
        outerRingMesh.rotation.z += dt * 0.35;
        innerRingMesh.rotation.z -= dt * 0.28;
        halo.rotation.z += dt * 0.22;
        lanternCore.rotation.y += dt * 0.75;
        altarOrb.rotation.y += dt * 0.9;
        altarOrb.position.y = -0.12 + Math.sin(now * 0.0024) * 0.06;
      }
      state.scalePop += (1 - state.scalePop) * Math.min(1, dt * 8.5);
      renderStudio();
    }
    state.rafId = requestAnimationFrame(animate);
  }

  if (studioLowPower) {
    renderStudio();
  } else {
    state.rafId = requestAnimationFrame(animate);
  }

  return {
    setMode,
    setModel,
    setPaused(paused) {
      state.paused = Boolean(paused);
    },
    destroy() {
      cancelAnimationFrame(state.rafId);
      if (viewObserver) viewObserver.disconnect();
      window.removeEventListener('resize', resize);
      renderer.dispose();
    },
  };
}

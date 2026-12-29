/**
 * The machine room, drawn pixel by pixel on small canvases that CSS enlarges.
 * Every function takes the time in seconds and draws the same picture for the same time.
 */
export type Ctx = CanvasRenderingContext2D;
export type RoomName = 'lobby' | 'api' | 'security' | 'database' | 'deploy' | 'workshop' | 'store' | 'exit';

const C = {
  wall: '#10131b', wall2: '#151924', seam: '#1c2130', panel: '#1f2534', edge: '#343c52', metal: '#4b556e',
  light: '#8b96b0', ink: '#dfe5f2', floor: '#262d3e', floorTop: '#4b556e', under: '#0b0d13',
  cu1: '#3a1a0c', cu2: '#5c2a14', cu3: '#8a4420', cu4: '#b5622f', cu5: '#d98650', cu6: '#f0ad7a', cu7: '#fbd3b0',
  green: '#6fc08a', red: '#c7503f', blue: '#5b8fd0', blueDark: '#2b4468', greenDark: '#2f5a40', skin: '#8d5a3b', hair: '#1a1412',
};

const TENANTS = [
  { name: 'NOVA', main: C.blue, dark: C.blueDark },
  { name: 'ACME', main: C.cu5, dark: C.cu2 },
  { name: 'KITE', main: C.green, dark: C.greenDark },
];

const rect = (c: Ctx, color: string, x: number, y: number, w: number, h: number) => {
  c.fillStyle = color;
  c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
};

/** Stable pseudo-random number in [0, 1) for a pair of integers. */
const hash = (a: number, b: number) => {
  let h = (a * 374761393 + b * 668265263) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};

// 3x5 letters for signs, one octal digit per row.
const FONT: Record<string, string> = {
  A: '25755', B: '65656', C: '34443', D: '65556', E: '74647', F: '74644', G: '34553', H: '55755', I: '72227',
  K: '55655', L: '44447', M: '57755', N: '65555', O: '25552', P: '65644', Q: '25563', R: '65655', S: '34216', T: '72222',
  U: '55557', V: '55552', W: '55775', X: '55255', Y: '55222', '0': '75557', '1': '26227', '2': '61247', '3': '61216',
  '4': '55711', '5': '74616', ' ': '00000', ':': '02020',
};

export function text(c: Ctx, str: string, x: number, y: number, color: string) {
  c.fillStyle = color;
  [...str].forEach((char, i) => {
    [...(FONT[char] ?? FONT[' '])].forEach((row, dy) => {
      for (let dx = 0; dx < 3; dx++) if (Number(row) & (4 >> dx)) c.fillRect(Math.round(x) + i * 4 + dx, Math.round(y) + dy, 1, 1);
    });
  });
}
const textWidth = (str: string) => str.length * 4 - 1;

function sprite(c: Ctx, rows: string[], palette: Record<string, string>, x: number, y: number) {
  rows.forEach((row, dy) => [...row].forEach((char, dx) => {
    if (palette[char]) rect(c, palette[char], x + dx, y + dy, 1, 1);
  }));
}

function sign(c: Ctx, label: string, cx: number, y: number, color: string = C.cu5) {
  const w = textWidth(label) + 8;
  const x = Math.round(cx - w / 2);
  rect(c, C.edge, x, y, w, 11);
  rect(c, C.under, x + 1, y + 1, w - 2, 9);
  text(c, label, x + 4, y + 3, color);
}

/** Wall panels, ceiling tray with its cables, floor plates and the duct the packets travel in. */
function shell(c: Ctx, x0: number, x1: number, H: number, floorY: number) {
  rect(c, C.wall, x0, 0, x1 - x0, floorY);
  for (let x = Math.floor(x0 / 32) * 32; x < x1; x += 32) {
    rect(c, C.wall2, x + 1, 9, 30, floorY - 9);
    rect(c, C.seam, x, 9, 1, floorY - 9);
    rect(c, C.seam, x + 3, 12, 1, 1);
    rect(c, C.seam, x + 28, 12, 1, 1);
    rect(c, C.seam, x, floorY - 9, 32, 1);
  }
  rect(c, C.under, x0, 0, x1 - x0, 9);
  rect(c, C.edge, x0, 8, x1 - x0, 1);
  rect(c, C.cu2, x0, 3, x1 - x0, 1);
  rect(c, C.edge, x0, 5, x1 - x0, 1);
  for (let x = Math.floor(x0 / 16) * 16; x < x1; x += 16) rect(c, C.metal, x, 2, 2, 6);

  rect(c, C.floorTop, x0, floorY, x1 - x0, 1);
  rect(c, C.floor, x0, floorY + 1, x1 - x0, 4);
  for (let x = Math.floor(x0 / 24) * 24; x < x1; x += 24) rect(c, C.under, x, floorY + 1, 1, 4);
  rect(c, C.under, x0, floorY + 5, x1 - x0, H - floorY - 5);
  rect(c, C.cu1, x0, floorY + 9, x1 - x0, 3);
  rect(c, C.cu2, x0, floorY + 10, x1 - x0, 1);
}

function lamp(c: Ctx, x: number, floorY: number, color: string = C.cu6) {
  rect(c, C.metal, x - 5, 9, 11, 2);
  rect(c, color, x - 4, 11, 9, 1);
  // A dithered cone: every other pixel, thinner towards the floor.
  c.globalAlpha = 0.1;
  c.fillStyle = color;
  for (let y = 12; y < floorY; y++) {
    const half = 5 + Math.floor((y - 12) / 3);
    const step = y < floorY / 2 ? 2 : 4;
    for (let dx = -half + ((y * (step / 2)) % step); dx <= half; dx += step) c.fillRect(x + dx, y, 1, 1);
  }
  c.globalAlpha = 1;
}

function rack(c: Ctx, x: number, floorY: number, h: number, seed: number, t: number) {
  const y = floorY - h;
  rect(c, C.edge, x, y, 22, h);
  rect(c, C.panel, x + 1, y + 1, 20, h - 1);
  for (let u = 0; y + 3 + u * 6 + 5 <= floorY - 1; u++) {
    const uy = y + 3 + u * 6;
    rect(c, C.under, x + 3, uy, 16, 4);
    rect(c, C.edge, x + 4, uy + 1, 5 + Math.floor(hash(seed, u) * 4), 1);
    rect(c, C.edge, x + 4, uy + 2, 4, 1);
    for (let l = 0; l < 2; l++) {
      const on = hash(seed * 31 + u * 7 + l, Math.floor(t * 2.5 + hash(seed, u + l) * 4)) > 0.4;
      const color = l === 0 ? C.green : C.cu5;
      rect(c, on ? color : C.seam, x + 14 + l * 3, uy + 1, 2, 2);
    }
  }
}

/** A database: three stacked discs. `open` lights it up. */
function database(c: Ctx, cx: number, floorY: number, tenant: (typeof TENANTS)[number], t: number, open: number) {
  const w = 34;
  const x = Math.round(cx - w / 2);
  const top = floorY - 40;
  for (let d = 0; d < 3; d++) {
    const y = top + d * 12;
    rect(c, C.edge, x, y + 3, w, 10);
    rect(c, C.panel, x + 1, y + 4, w - 2, 7);
    rect(c, C.edge, x + 3, y + 12, w - 6, 1);
    rect(c, tenant.dark, x + 1, y + 5, w - 2, 2);
    const lit = open > (2 - d) * 0.3;
    if (lit) rect(c, tenant.main, x + 1, y + 5, w - 2, 2);
    for (let l = 0; l < 3; l++) {
      const on = lit || hash(cx + d * 5 + l, Math.floor(t * 2)) > 0.75;
      rect(c, on ? tenant.main : C.seam, x + 21 + l * 4, y + 9, 2, 1);
    }
  }
  rect(c, C.metal, x + 3, top, w - 6, 1);
  rect(c, C.metal, x + 1, top + 1, w - 2, 2);
  rect(c, C.light, x + 6, top + 1, 12, 1);
  rect(c, C.edge, x + 2, floorY - 2, w - 4, 2);
}

function dbRoom(c: Ctx, cx: number, floorY: number, i: number, t: number, open: number) {
  const tenant = TENANTS[i % 3];
  // Thick walls between tenants: that is the whole point of the scene.
  for (const wx of [cx - 38, cx + 34]) {
    rect(c, C.edge, wx, 9, 5, floorY - 9);
    rect(c, C.metal, wx + 1, 9, 1, floorY - 9);
    for (let y = 16; y < floorY; y += 10) rect(c, C.under, wx + 1, y, 3, 1);
  }
  if (open > 0) {
    c.globalAlpha = 0.16 * open;
    rect(c, tenant.main, cx - 33, 9, 67, floorY - 9);
    c.globalAlpha = 1;
  }
  sign(c, tenant.name, cx, floorY - 58, tenant.main);
  database(c, cx, floorY, tenant, t, open);
}

const PERSON = [
  '..hhhh..',
  '.hhhhhh.',
  '.hhhsss.',
  '.hhssss.',
  '..ssss..',
  '...ss...',
  '.oooooo.',
  'oooooooo',
  'ooOooooo',
  'ooOooooo',
  'ooOossss',
  '.ooooo..',
  '.bbbbbb.',
  '.bbbbbbb',
  '.bb...bb',
  '.bb...bb',
  '.kk...kk',
];

function desk(c: Ctx, x: number, floorY: number, t: number, shirt: string, sending = false) {
  const blink = Math.floor(t * 2) % 2 === 0;
  sprite(c, PERSON, { h: C.hair, s: C.skin, o: shirt, O: C.under, b: C.blueDark, k: C.light }, x, floorY - 19);
  rect(c, C.edge, x - 1, floorY - 6, 8, 2);
  rect(c, C.edge, x + 2, floorY - 4, 2, 4);
  rect(c, C.metal, x + 8, floorY - 10, 38, 2);
  rect(c, C.edge, x + 10, floorY - 8, 2, 8);
  rect(c, C.edge, x + 42, floorY - 8, 2, 8);
  // Screen
  rect(c, C.metal, x + 18, floorY - 30, 24, 17);
  rect(c, C.under, x + 19, floorY - 29, 22, 15);
  rect(c, C.metal, x + 28, floorY - 13, 4, 3);
  const lines = [12, 8, 15, 6];
  lines.forEach((w, i) => {
    const grown = Math.min(w, Math.max(0, Math.floor((t * 6) % 40) - i * 6));
    rect(c, i === 0 ? C.cu5 : C.metal, x + 21, floorY - 27 + i * 3, sending ? w : grown, 1);
  });
  if (sending && blink) rect(c, C.cu6, x + 34, floorY - 18, 5, 2);
  rect(c, C.light, x + 10, floorY - 12, 7, 2);
}

/** The API gateway: an arch the packet rises into to be scanned. */
function gateway(c: Ctx, cx: number, floorY: number, t: number, scan: number) {
  const h = 52;
  const y = floorY - h;
  rect(c, C.edge, cx - 27, y, 54, h);
  rect(c, C.panel, cx - 26, y + 1, 52, h - 1);
  rect(c, C.under, cx - 17, y + 15, 34, h - 15);
  rect(c, C.metal, cx - 18, y + 14, 36, 1);
  rect(c, C.metal, cx - 18, y + 14, 1, h - 14);
  rect(c, C.metal, cx + 17, y + 14, 1, h - 14);
  sign(c, 'API', cx, y + 2, C.cu6);
  for (let i = 0; i < 5; i++) {
    const on = scan > 0 ? scan * 5 > i : hash(i, Math.floor(t * 2)) > 0.6;
    rect(c, on ? C.green : C.seam, cx - 23, y + 18 + i * 6, 3, 2);
    rect(c, on ? C.cu5 : C.seam, cx + 20, y + 18 + i * 6, 3, 2);
  }
  if (scan > 0 && scan < 1) {
    const sy = y + 17 + Math.round((Math.sin(scan * Math.PI * 5) * 0.5 + 0.5) * (h - 21));
    c.globalAlpha = 0.25;
    rect(c, C.cu5, cx - 16, sy - 2, 32, 5);
    c.globalAlpha = 1;
    rect(c, C.cu7, cx - 16, sy, 32, 1);
  }
}

function packet(c: Ctx, x: number, y: number, t: number, color: string = C.cu5) {
  const px = Math.round(x);
  const py = Math.round(y);
  const r = 7 + (Math.floor(t * 6) % 2);
  c.globalAlpha = 0.35;
  c.fillStyle = color;
  for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
    if (Math.abs(dx) + Math.abs(dy) <= r && (dx + dy) % 2 === 0) c.fillRect(px + dx, py + dy, 1, 1);
  }
  c.globalAlpha = 1;
  rect(c, C.cu7, px - 4, py - 3, 9, 6);
  rect(c, color, px - 3, py - 2, 7, 4);
  rect(c, C.cu7, px - 2, py - 2, 1, 1);
  rect(c, C.cu7, px - 1, py - 1, 1, 1);
  rect(c, C.cu7, px, py, 1, 1);
  rect(c, C.cu7, px + 1, py - 1, 1, 1);
  rect(c, C.cu7, px + 2, py - 2, 1, 1);
}

function trail(c: Ctx, x: number, y: number, dir: number) {
  [C.cu5, C.cu4, C.cu3, C.cu2].forEach((color, i) => rect(c, color, x - dir * (8 + i * 7) - 3, y, 6 - i, 1));
}

/* ---------- Room banners ---------- */

function crate(c: Ctx, x: number, y: number, color: string) {
  rect(c, C.edge, x, y, 14, 11);
  rect(c, color, x + 1, y + 1, 12, 9);
  rect(c, C.edge, x + 1, y + 5, 12, 1);
  rect(c, C.cu7, x + 6, y + 3, 2, 2);
}

/** What fills one room, repeated or centred by `drawRoom`. Each prop is 96 wide at most. */
const PROPS: Record<RoomName, (c: Ctx, x: number, f: number, i: number, t: number) => void> = {
  lobby: (c, x, f, i, t) => {
    if (i % 2 === 0) desk(c, x + 24, f, t + i, i % 4 === 0 ? C.cu4 : C.blue);
    else { rack(c, x + 20, f, 40, i, t); rack(c, x + 44, f, 40, i + 9, t); }
  },
  api: (c, x, f, i, t) => {
    if (i % 2 === 0) gateway(c, x + 48, f, t, ((t * 0.25 + i * 0.13) % 1.4) - 0.2);
    else { rack(c, x + 12, f, 46, i, t); rack(c, x + 36, f, 46, i + 5, t); rack(c, x + 60, f, 34, i + 11, t); }
  },
  security: (c, x, f, i, t) => {
    // Vault door, then a row of beams.
    if (i % 2 === 0) {
      rect(c, C.edge, x + 22, f - 48, 52, 48);
      rect(c, C.panel, x + 24, f - 46, 48, 46);
      for (let y = 0; y < 40; y++) {
        const half = Math.floor(Math.sqrt(400 - (y - 19.5) ** 2));
        rect(c, C.metal, x + 48 - half, f - 43 + y, half * 2, 1);
        if (half > 4) rect(c, C.floor, x + 51 - half, f - 43 + y, half * 2 - 6, 1);
      }
      rect(c, C.light, x + 47, f - 35, 2, 24);
      rect(c, C.light, x + 36, f - 24, 24, 2);
      rect(c, C.cu5, x + 45, f - 26, 6, 6);
      rect(c, Math.floor(t * 1.5) % 2 ? C.green : C.greenDark, x + 67, f - 44, 3, 3);
    } else {
      rect(c, C.metal, x + 6, f - 46, 84, 3);
      for (let b = 0; b < 7; b++) {
        const on = Math.floor(t * 3 + b * 1.7 + i) % 7 !== 0;
        rect(c, C.edge, x + 9 + b * 12, f - 43, 5, 3);
        rect(c, C.edge, x + 9 + b * 12, f - 3, 5, 3);
        if (!on) continue;
        rect(c, C.cu3, x + 10 + b * 12, f - 40, 3, 37);
        rect(c, C.cu6, x + 11 + b * 12, f - 40, 1, 37);
      }
    }
  },
  database: (c, x, f, i, t) => dbRoom(c, x + 48, f, i, t, i % 3 === Math.floor(t / 2) % 3 ? 1 : 0),
  deploy: (c, x, f, i, t) => {
    // The belt never stops; crates share one global offset so they cross the props' seams.
    rect(c, C.metal, x, f - 14, 96, 2);
    rect(c, C.panel, x, f - 12, 96, 5);
    rect(c, C.edge, x, f - 7, 96, 1);
    for (let r = 0; r < 8; r++) rect(c, C.light, x + ((r * 12 + Math.floor(t * 12)) % 96), f - 11, 2, 3);
    for (const l of [10, 58]) rect(c, C.edge, x + l, f - 6, 3, 6);
    const move = Math.floor(t * 12) % 48;
    if (i % 2 === 0) {
      rect(c, C.edge, x + 34, f - 52, 28, 14);
      rect(c, C.panel, x + 35, f - 51, 26, 12);
      text(c, 'BUILD', x + 38, f - 47, C.green);
      const press = move > 20 && move < 30 ? 9 : 3;
      rect(c, C.metal, x + 45, f - 38, 6, press);
      rect(c, C.cu5, x + 41, f - 38 + press, 14, 2);
    } else {
      rack(c, x + 12, f - 28, 22, i, t);
      rack(c, x + 60, f - 28, 22, i + 3, t);
    }
  },
  workshop: (c, x, f, i, t) => {
    if (i % 3 === 0) { desk(c, x + 22, f, t, C.cu4); return; }
    if (i % 3 === 1) {
      // Shelves with the tools and the books.
      for (let s = 0; s < 3; s++) {
        rect(c, C.metal, x + 18, f - 14 - s * 15, 60, 2);
        for (let b = 0; b < 13; b++) {
          const h = 6 + Math.floor(hash(i + s * 9, b) * 5);
          const color = [C.cu4, C.blueDark, C.metal, C.greenDark, C.cu2][Math.floor(hash(b, s + i) * 5)];
          if (hash(b * 3, s + 1) > 0.15) rect(c, color, x + 20 + b * 4, f - 14 - s * 15 - h, 3, h);
        }
      }
      return;
    }
    // Trophy case: the two certificates and a lamp.
    rect(c, C.edge, x + 24, f - 44, 48, 44);
    rect(c, C.wall, x + 26, f - 42, 44, 40);
    for (const [k, color] of [C.cu5, C.light].entries()) {
      rect(c, color, x + 32 + k * 20, f - 36, 12, 8);
      rect(c, C.under, x + 34 + k * 20, f - 34, 8, 1);
      rect(c, C.under, x + 34 + k * 20, f - 32, 5, 1);
      rect(c, C.cu6, x + 36 + k * 20, f - 28, 4, 4);
    }
    rect(c, C.metal, x + 26, f - 20, 44, 2);
    rect(c, C.cu5, x + 43, f - 14, 10, 6);
    rect(c, C.cu4, x + 46, f - 8, 4, 4);
    rect(c, C.cu5, x + 42, f - 4, 12, 2);
  },
  store: (c, x, f, i) => {
    for (let s = 0; s < 3; s++) {
      rect(c, C.metal, x + 6, f - 3 - s * 16, 84, 2);
      for (let b = 0; b < 5; b++) {
        if (hash(i * 7 + s, b) < 0.2) continue;
        crate(c, x + 8 + b * 16, f - 14 - s * 16, [C.cu3, C.blueDark, C.floor, C.greenDark][Math.floor(hash(b + i, s * 5) * 4)]);
      }
    }
    rect(c, C.edge, x + 4, f - 50, 2, 50);
    rect(c, C.edge, x + 90, f - 50, 2, 50);
  },
  exit: (c, x, f, i, t) => {
    if (i % 2 === 0) {
      // Antenna sending the answer back.
      rect(c, C.metal, x + 47, f - 36, 2, 36);
      rect(c, C.edge, x + 38, f - 4, 20, 4);
      for (let y = 6; y < 30; y += 6) rect(c, C.edge, x + 43, f - y - 4, 10, 1);
      rect(c, C.cu6, x + 46, f - 40, 4, 4);
      for (let w = 0; w < 3; w++) {
        if (Math.floor(t * 4) % 4 <= w) continue;
        const d = 8 + w * 7;
        for (const s of [-1, 1]) {
          rect(c, [C.cu5, C.cu4, C.cu3][w], x + 47 + s * d, f - 42 - w, 2, 8 + w * 2);
          rect(c, [C.cu5, C.cu4, C.cu3][w], x + 47 + s * (d - 2), f - 44 - w, 2, 2);
          rect(c, [C.cu5, C.cu4, C.cu3][w], x + 47 + s * (d - 2), f - 34 + w, 2, 2);
        }
      }
    } else {
      // Letter boxes.
      rect(c, C.edge, x + 16, f - 40, 64, 40);
      for (let r = 0; r < 3; r++) for (let b = 0; b < 4; b++) {
        rect(c, C.panel, x + 18 + b * 15, f - 38 + r * 12, 14, 10);
        rect(c, C.under, x + 21 + b * 15, f - 35 + r * 12, 8, 2);
        if (hash(b + i, r) > 0.55) rect(c, C.cu7, x + 22 + b * 15, f - 36 + r * 12, 6, 3);
      }
    }
  },
};

export const ROOM_HEIGHT = 80;

/** The banner at the entrance of a room; packets run through the duct under its floor. */
export function drawRoom(c: Ctx, W: number, room: RoomName, t: number) {
  const f = ROOM_HEIGHT - 16;
  shell(c, 0, W, ROOM_HEIGHT, f);
  const n = Math.ceil(W / 96) + 1;
  // One prop sits in the middle, so a narrow phone still shows the room's main machine.
  const x0 = Math.round(W / 2 - 48) - Math.floor(n / 2) * 96;
  for (let k = 0; k <= n; k++) lamp(c, x0 + k * 96 + 48, f);
  for (let k = 0; k <= n; k++) PROPS[room](c, x0 + k * 96, f, Math.abs(k - Math.floor(n / 2)), t);
  if (room === 'deploy') {
    for (let x = ((t * 12) % 48) - 48; x < W; x += 48) crate(c, x, f - 25, hash(Math.floor((x - t * 12) / 48), 1) > 0.5 ? C.cu3 : C.blueDark);
  }
  const px = ((t * 46) % (W + 80)) - 40;
  trail(c, px, f + 10, 1);
  packet(c, px, f + 10, t);
}

/* ---------- The journey of one request (intro) ---------- */

export const JOURNEY_STEPS = [0, 0.14, 0.52] as const;

const lerp = (a: number, b: number, v: number) => a + (b - a) * Math.min(1, Math.max(0, v));
const smooth = (v: number) => { const k = Math.min(1, Math.max(0, v)); return k * k * (3 - 2 * k); };

/**
 * `p` goes from 0 to 1: the request leaves the client, is scanned by the API, then opens ACME's database.
 * The world is wider than the screen; the camera follows the packet.
 */
export function drawJourney(c: Ctx, W: number, H: number, p: number, t: number) {
  const f = Math.round(H * 0.8) - 8;
  const duct = f + 10;
  const client = 0;
  const gate = Math.max(220, Math.round(W * 0.62));
  const db = gate + Math.max(230, Math.round(W * 0.6));

  // Where the packet is.
  let x = client;
  let y = f - 20;
  let dir = 0;
  if (p < 0.14) y = lerp(f - 20, duct, (p - 0.08) / 0.06);
  else if (p < 0.38) { x = lerp(client, gate, smooth((p - 0.14) / 0.24)); y = duct; dir = 1; }
  else if (p < 0.56) { x = gate; y = p < 0.42 ? lerp(duct, f - 16, (p - 0.38) / 0.04) : lerp(f - 16, duct, (p - 0.52) / 0.04); }
  else if (p < 0.8) { x = lerp(gate, db, smooth((p - 0.56) / 0.24)); y = duct; dir = 1; }
  else { x = db; y = lerp(duct, f - 20, (p - 0.8) / 0.06); }
  const scan = p > 0.42 && p < 0.52 ? (p - 0.42) / 0.1 : p >= 0.52 ? 1 : 0;
  const open = Math.min(1, Math.max(0, (p - 0.84) / 0.07));

  const cam = Math.round(x - W / 2);
  c.save();
  c.translate(-cam, 0);
  shell(c, cam, cam + W, H, f);
  for (let lx = Math.floor(cam / 120) * 120; lx < cam + W + 120; lx += 120) lamp(c, lx, f);

  // Racks fill the corridors between the three places that matter.
  const taken: [number, number][] = [[client - 58, client + 46], [gate - 40, gate + 40], [db - 122, db + 122]];
  for (let rx = Math.floor((cam - 40) / 26) * 26; rx < cam + W; rx += 26) {
    if (taken.some(([a, b]) => rx + 22 > a && rx < b) || hash(rx, 3) < 0.16) continue;
    rack(c, rx, f, 40 + Math.floor(hash(rx, 5) * 3) * 6, rx, t);
  }

  desk(c, client - 30, f, t, C.cu4, true);
  rect(c, C.cu2, client, f - 10, 1, 20);
  gateway(c, gate, f, t, scan);
  [-76, 0, 76].forEach((dx, i) => {
    dbRoom(c, db + dx, f, i, t, i === 1 ? open : 0);
    rect(c, i === 1 ? C.cu3 : C.cu1, db + dx, f + 1, 1, 9);
  });

  if (dir) trail(c, x, duct, dir);
  if (p > 0.05 && open < 0.6) packet(c, x, y, t);
  if (open > 0.5) sign(c, '200 OK', db, f - 78, C.green);
  c.restore();
}

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

/** Erases the picture block by block in an ordered-dither pattern, showing the page behind it. */
export function dissolve(c: Ctx, W: number, H: number, amount: number) {
  if (amount <= 0) return;
  if (amount >= 1) { c.clearRect(0, 0, W, H); return; }
  for (let y = 0; y * 4 < H; y++) for (let x = 0; x * 4 < W; x++) {
    if ((BAYER[(y % 4) * 4 + (x % 4)] + 0.5) / 16 < amount) c.clearRect(x * 4, y * 4, 4, 4);
  }
}

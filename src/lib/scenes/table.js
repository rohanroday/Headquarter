// One long table in perspective, drawn on canvas. lit 0..1 lights candles from near to far,
// day 1 = mid-afternoon window light, 0 = night. cam 0..1 moves slowly along the table.
// World units: the table top is Y = 0, half a table is about 1 wide, Z runs away from the viewer.
const mix = (a, b, t) => a + (b - a) * t, cl = v => Math.max(0, Math.min(1, v));
  const rgb = (a, b, t) => `rgb(${a.map((v, i) => Math.round(mix(v, b[i], cl(t)))).join(',')})`;
  const rnd = n => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };
  const sprite = (w, h, fn) => { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); return c; };

  const glow = sprite(256, 256, (g, w) => {
    const r = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
    r.addColorStop(0, 'rgba(255,150,86,.80)'); r.addColorStop(.07, 'rgba(255,116,48,.42)'); r.addColorStop(.28, 'rgba(255,92,28,.13)');
    r.addColorStop(.62, 'rgba(200,70,15,.045)'); r.addColorStop(1, 'rgba(120,40,10,0)');
    g.fillStyle = r; g.fillRect(0, 0, w, w);
  });
  const flame = sprite(80, 200, (g, w, h) => {
    const p = k => {
      const cx = w / 2, b = h * .96, r = w * .40 * k;
      g.beginPath(); g.moveTo(cx, b - h * .9 * k);
      g.bezierCurveTo(cx + r * .3, b - h * .55 * k, cx + r, b - h * .38 * k, cx + r * .82, b - h * .14 * k);
      g.bezierCurveTo(cx + r * .5, b, cx - r * .5, b, cx - r * .82, b - h * .14 * k);
      g.bezierCurveTo(cx - r, b - h * .38 * k, cx - r * .3, b - h * .55 * k, cx, b - h * .9 * k);
    };
    g.filter = 'blur(3px)'; p(1); g.fillStyle = '#ff7a30'; g.fill();
    g.filter = 'blur(4px)'; p(.76); g.fillStyle = '#ffc188'; g.fill(); p(.5); g.fillStyle = '#fff6ea'; g.fill();
  });
  // A pine sprig: curved stem, needles sweeping forward. Two exposures, crossfaded by candlelight.
  const sprig = (seed, stem, tone) => sprite(240, 130, (g, w, h) => {
    g.lineCap = 'round';
    const at = u => [10 + u * (w - 40), h / 2 + Math.sin(u * 2.2 + seed) * 9];
    for (let i = 0; i < 118; i++) {
      const u = i / 118, [x, y] = at(u), side = i % 2 ? 1 : -1, len = (34 - 14 * u) * (.72 + rnd(i + seed * 91) * .5), a = side * (.62 - .22 * u + (rnd(i * 3 + seed) - .5) * .3);
      g.strokeStyle = tone(rnd(i * 7 + seed * 13)); g.lineWidth = 2.1 - .6 * u;
      g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * len * .55, y + Math.sin(a) * len * .62, x + Math.cos(a) * len, y + Math.sin(a) * len * .86); g.stroke();
    }
    g.strokeStyle = stem; g.lineWidth = 3; g.beginPath();
    for (let i = 0; i <= 20; i++) { const [x, y] = at(i / 20); g[i ? 'lineTo' : 'moveTo'](x, y); } g.stroke();
  });
  const DARK = [1, 2, 3].map(s => sprig(s, '#1b1310', t => rgb([20, 15, 14], [52, 39, 33], t)));
  const WARM = [1, 2, 3].map(s => sprig(s, '#8a4a28', t => rgb([112, 58, 32], [236, 148, 92], t * t)));
  const bauble = sprite(96, 96, (g, w) => {
    const r = g.createRadialGradient(w * .36, w * .30, 1, w * .5, w * .5, w * .48);
    r.addColorStop(0, '#fff1e4'); r.addColorStop(.12, '#ffb27c'); r.addColorStop(.42, '#e8591b'); r.addColorStop(.8, '#6d2509'); r.addColorStop(1, '#a14a20');
    g.fillStyle = r; g.beginPath(); g.arc(w / 2, w / 2, w * .46, 0, 7); g.fill();
  });

  const ROWS = [];
  for (let k = 0, z = 1.16; z < 8.3; k++, z *= 1.17) ROWS.push({ z, x: (k % 2 ? 1 : -1) * (.10 + rnd(k) * .09), h: .30 + rnd(k + 40) * .30, s: k });
  const extra = [];
  ROWS.forEach((r, k) => { if (k % 2 === 0 && k > 0) extra.push({ z: r.z * 1.07, x: -r.x * 1.25, h: .24 + rnd(k + 9) * .2, s: k + .5 }); });
  const CANDLES = [...ROWS, ...extra].sort((a, b) => b.z - a.z), N = ROWS.length;
  const SEATS = []; for (let i = 0; i < 9; i++) SEATS.push(1.35 + i * .82); SEATS.reverse();
  const GREEN = [];
  for (let i = 0; i < 210; i++) {
    const out = rnd(i + 31) > .5 ? 1 : -1;
    GREEN.push({ z: .86 * Math.pow(10, (i + rnd(i)) / 210), x: out * rnd(i + 77) * .085, a: (out > 0 ? 0 : Math.PI) + (rnd(i + 55) - .5) * 2.3, k: .78 + rnd(i + 99) * .5, v: i % 3, ball: i % 11 === 5, bx: (rnd(i + 61) - .5) * .26, br: .020 + rnd(i + 17) * .014 });
  }
  GREEN.sort((a, b) => b.z - a.z);

/**
 * @param {HTMLCanvasElement} canvas
 * @param {{ still?: boolean, lit?: number, day?: number, cam?: number, horizon?: number, cx?: number }} [o]
 */
export function TableScene(canvas, o = {}) {
    const main = canvas.getContext('2d'), room = document.createElement('canvas').getContext('2d'), still = !!o.still;
    let g = main, kept = null;
    const S = { lit: o.lit ?? 1, day: o.day ?? 0, cam: o.cam ?? 0 }, cur = { ...S };
    let W = 0, H = 0, raf = 0, on = false, q = 1, lt = 0, slow = 0, seen = 0;

    const overhead = (t, P, amount) => { for (const side of [-1, 1]) {
        const at = u => P(side * mix(1.75, 1.5, u), 2.05 - Math.abs(Math.sin(u * Math.PI * 3)) * .42 + u * .9, mix(1.5, 9, Math.pow(u, .8)));
        for (let i = 0; i < 19; i++) {
          const [x, y, s] = at(i / 18), v = cl(amount * 1.5 - .15) * (.78 + .22 * Math.sin(t * 1.3 + i * 2.1 + side)); if (y < -40) continue;
          g.globalCompositeOperation = 'lighter'; g.globalAlpha = v * .8; const d = s * .34; g.drawImage(glow, x - d / 2, y - d / 2, d, d);
          g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.fillStyle = rgb([70, 52, 44], [255, 205, 160], v); g.beginPath(); g.arc(x, y, Math.max(.9, s * .013), 0, 7); g.fill();
        }
      } };
    const draw = ms => {
      const t = still ? 0 : ms / 1000, f = H * .92, hor = H * (o.horizon ?? .40), cx = W * (o.cx ?? .5), CH = .62, cz = cur.cam * .85, day = cur.day;
      const P = (x, y, z) => { const Z = z - cz; return [cx + f * x / Z, hor + f * (CH - y) / Z, f / Z]; };
      const poly = pts => { g.beginPath(); pts.forEach((p, i) => { const [x, y] = P(...p); g[i ? 'lineTo' : 'moveTo'](x, y); }); g.closePath(); };
      const amount = cl(cur.lit), warm = amount * (1 - day * .55);
      const lit = k => cl((amount * (N + 1.5) - k) / 1.2), fl = k => still ? 1 : .90 + .07 * Math.sin(t * 7.3 + k * 5.1) + .05 * Math.sin(t * 13.7 + k * 2.3);
      // how much candlelight reaches a place along the table
      const lightAt = z => { const i = Math.log(Math.max(1.16, z) / 1.16) / Math.log(1.17); return lit(i) * (1 - day * .5); };
      // Repaint the room only when the hour, the candles lit or the camera has really moved.
      const moved = !kept || Math.abs(kept.lit - cur.lit) + Math.abs(kept.day - cur.day) + Math.abs(kept.cam - cur.cam) > .0015;
      if (moved) {
      kept = { ...cur }; g = room;
      g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';

      const wall = g.createLinearGradient(0, 0, 0, H);
      wall.addColorStop(0, rgb([20, 17, 20], [84, 69, 62], day * .8)); wall.addColorStop(.6, rgb([19, 15, 17], [62, 47, 41], day * .8)); wall.addColorStop(1, rgb([14, 11, 13], [34, 26, 23], day * .8));
      g.fillStyle = wall; g.fillRect(0, 0, W, H);

      // arched window at the far end, with the hills outside
      {
        const [x0, yb] = P(-2.5, -.15, 9.6), [x1, yt] = P(2.5, 3.5, 9.6), r = (x1 - x0) / 2, mx = (x0 + x1) / 2;
        const arch = () => { g.beginPath(); g.moveTo(x0, yb); g.lineTo(x0, yt + r); g.arc(mx, yt + r, r, Math.PI, 0); g.lineTo(x1, yb); g.closePath(); };
        const dusk = cl(1 - Math.abs(day - .42) / .42);
        g.save(); arch(); g.clip();
        const sky = g.createLinearGradient(0, yt, 0, yb);
        sky.addColorStop(0, rgb([24, 20, 24], [205, 200, 198], Math.pow(day, 1.5)));
        sky.addColorStop(.62, day > .42 ? rgb([255, 122, 58], [236, 226, 219], (day - .42) / .58) : rgb([34, 25, 26], [255, 122, 58], day / .42));
        sky.addColorStop(1, rgb([30, 21, 21], [226, 170, 136], day));
        g.fillStyle = sky; g.fillRect(x0, yt, r * 2, yb - yt);
        for (let i = 0; i < 46; i++) { const a = cl(1 - day * 3) * (.35 + .35 * Math.sin(t * .9 + i * 1.7)); if (a > .02) { g.fillStyle = `rgba(255,226,206,${a})`; const sz = H * (.0009 + rnd(i + 5) * .0011); g.fillRect(x0 + rnd(i) * r * 2, yt + rnd(i + 300) * r * 1.1, sz, sz); } }
        const hill = (k, base, amp, rough, c) => {
          g.beginPath(); g.moveTo(x0, yb);
          for (let i = 0; i <= 60; i++) { const u = i / 60; g.lineTo(x0 + u * r * 2, mix(yb, yt, base + amp * Math.pow(1 - Math.abs(((u * 2.3 + k) % 1) * 2 - 1), 1.25) + (rnd(i + k * 50) - .5) * rough)); }
          g.lineTo(x1, yb); g.fillStyle = c; g.fill();
        };
        hill(.35, .27, .22, .022, rgb([28, 22, 24], [164, 146, 138], day)); hill(.8, .19, .12, .016, rgb([20, 16, 18], [88, 70, 62], day));
        g.restore();
        g.strokeStyle = rgb([50, 36, 30], [58, 42, 35], day); g.lineWidth = Math.max(1.5, H * .007); arch(); g.stroke();
        g.lineWidth = Math.max(1, H * .0032); g.beginPath();
        for (const u of [-.34, .34]) { g.moveTo(mx + r * u, yt + r * (1 - Math.sqrt(1 - u * u))); g.lineTo(mx + r * u, yb); }
        for (const v of [.42, .72]) { const y = mix(yt, yb, v); g.moveTo(x0, y); g.lineTo(x1, y); }
        g.stroke();
        if (day > .02) { g.globalCompositeOperation = 'lighter'; g.globalAlpha = day * .34 + dusk * .16; g.drawImage(glow, mx - H * .95, hor - H * .85, H * 1.9, H * 1.5); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; }
      }

      // strings of bulbs overhead, hung from real wire
      for (const side of [-1, 1]) {
        const at = u => P(side * mix(1.75, 1.5, u), 2.05 - Math.abs(Math.sin(u * Math.PI * 3)) * .42 + u * .9, mix(1.5, 9, Math.pow(u, .8)));
        g.strokeStyle = rgb([44, 32, 28], [44, 33, 28], 0); g.lineWidth = Math.max(.7, H * .0014); g.beginPath();
        for (let i = 0; i <= 72; i++) { const [x, y] = at(i / 72); g[i ? 'lineTo' : 'moveTo'](x, y); } g.stroke();
      }

      // chairs: oval backs standing along both sides, so they turn edge-on as they recede
      const chair = (side, z) => {
        if (z - cz < 1.02) return;
        const s = f / (z - cz), e = cl(lightAt(z) * 1.05), X = y => side * (1.30 + .11 * (y + .2));
        const ring = (ry, rz) => { const a = []; for (let i = 0; i < 30; i++) { const th = i / 30 * Math.PI * 2, y = .19 + Math.sin(th) * ry; a.push([X(y), y, z + Math.cos(th) * rz]); } return a; };
        const wood = rgb(rgbA(day), [214, 122, 72], e * .72);
        g.strokeStyle = wood; g.lineWidth = Math.max(1, s * .024);
        for (const dz of [-.17, .17]) { g.beginPath(); let p = P(X(-.13), -.13, z + dz); g.moveTo(p[0], p[1]); p = P(X(-.42), -.42, z + dz * 1.15); g.lineTo(p[0], p[1]); p = P(side * 1.36, -1.5, z + dz * 1.25); g.lineTo(p[0], p[1]); g.stroke(); }
        const seat = [[side * 1.28, -.40, z - .25], [side * 1.28, -.40, z + .25], [side * .90, -.40, z + .27], [side * .90, -.40, z - .27]];
        poly(seat); g.fillStyle = rgb([34, 25, 23], [150, 88, 56], e * .42 + day * .35); g.fill();
        poly(ring(.335, .265)); g.fillStyle = wood; g.fill();
        poly(ring(.285, .215));
        // upholstery: brightest low and near the candles, falling off softly, with quilting seams
        const near = P(X(.02), .02, z - .16), pad = g.createRadialGradient(near[0], near[1], 0, near[0], near[1], s * .62);
        pad.addColorStop(0, rgb(padA(day), [158, 78, 42], e * .72)); pad.addColorStop(.55, rgb(padA(day), [96, 50, 32], e * .72)); pad.addColorStop(1, rgb([28, 21, 21], [110, 84, 72], day * .8));
        g.fillStyle = pad; g.fill();
        if (s > H * .16) { g.save(); g.clip(); g.strokeStyle = `rgba(20,11,9,${.20 + e * .16})`; g.lineWidth = Math.max(.6, s * .0045);
          for (let k = -4; k <= 4; k++) for (const d of [-1, 1]) { g.beginPath(); let p = P(X(-.12), -.12, z + k * .095 - d * .16); g.moveTo(p[0], p[1]); p = P(X(.5), .5, z + k * .095 + d * .16); g.lineTo(p[0], p[1]); g.stroke(); } g.restore(); }
      };
      function rgbA(d) { return [46, 33, 28].map((v, i) => mix(v, [122, 88, 70][i], d * .8)); }
      function padA(d) { return [40, 29, 26].map((v, i) => mix(v, [146, 114, 98][i], d * .8)); }
      SEATS.forEach(z => { chair(-1, z + .1); chair(1, z + .1); });

      // table top
      const zN = .70 + cz, zF = 8.8, A = P(-.98, 0, zF), B = P(.98, 0, zF), C = P(.98, 0, zN), D = P(-.98, 0, zN);
      poly([[-.98, 0, zF], [.98, 0, zF], [.98, 0, zN], [-.98, 0, zN]]);
      const top = g.createLinearGradient(0, A[1], 0, Math.min(H * 1.1, C[1]));
      top.addColorStop(0, rgb([44, 30, 25], [158, 130, 116], day)); top.addColorStop(.25, rgb([46 + 44 * warm, 31 + 15 * warm, 26 + 4 * warm], [138, 111, 98], day)); top.addColorStop(1, rgb([26 + 18 * warm, 19 + 7 * warm, 18 + 2 * warm], [88, 68, 60], day));
      g.fillStyle = top; g.fill();
      g.strokeStyle = `rgba(255,150,95,${.10 + warm * .34})`; g.lineWidth = Math.max(1, H * .0026);
      g.beginPath(); g.moveTo(A[0], A[1]); g.lineTo(D[0], D[1]); g.moveTo(B[0], B[1]); g.lineTo(C[0], C[1]); g.stroke();

      // light pools on the cloth
      g.globalCompositeOperation = 'lighter';
      for (const c of CANDLES) {
        const l = lit(c.s) * (1 - day * .5), Z = c.z - cz; if (l <= 0 || Z < .6) continue;
        const [x, y, s] = P(c.x, 0, c.z), w = s * 2.1; g.globalAlpha = l * .52 * fl(c.s) * Math.min(1, 2.2 / Z); g.drawImage(glow, x - w / 2, y - w * .17, w, w * .34);
      }
      g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';

      // place settings: charger, plate, menu card, name card, a glass of punch
      for (const z of SEATS) for (const side of [-1, 1]) {
        const Z = z - cz; if (Z < .80) continue;
        const [x, y, s] = P(side * .70, 0, z), L = cl(lightAt(z) * .78 + day * .72), flat = Math.min(.8, CH / Z);
        const disc = (r, a, b, lift, st) => { g.beginPath(); g.ellipse(x, y - s * lift, s * r, s * r * flat, 0, 0, 7); const gr = g.createLinearGradient(x - side * s * r, 0, x + side * s * r, 0); gr.addColorStop(0, rgb([44, 33, 29], a, L)); gr.addColorStop(1, rgb([30, 23, 21], b, L)); g.fillStyle = gr; g.fill(); if (st) { g.strokeStyle = st; g.lineWidth = Math.max(.6, s * .005); g.stroke(); } };
        g.fillStyle = `rgba(10,7,8,${.22 + .2 * L})`; g.beginPath(); g.ellipse(x + side * s * .02, y + s * .012, s * .188, s * .188 * flat, 0, 0, 7); g.fill();
        disc(.182, [196, 112, 66], [104, 58, 38], .004, `rgba(255,190,146,${.12 + L * .4})`);
        disc(.146, [250, 224, 206], [168, 122, 100], .012); disc(.100, [255, 236, 222], [188, 144, 120], .014, `rgba(120,70,46,${.18 + L * .16})`);
        const card = (dx, dz, w, d, yy) => [[side * .70 + dx - w, yy, z + dz - d], [side * .70 + dx + w, yy, z + dz - d], [side * .70 + dx + w, yy, z + dz + d], [side * .70 + dx - w, yy, z + dz + d]];
        poly(card(0, 0, .046, .088, .03)); g.fillStyle = rgb([58, 45, 40], [255, 243, 232], L); g.fill();
        if (s > H * .26) { g.strokeStyle = `rgba(110,58,34,${.5 * L})`; g.lineWidth = Math.max(.6, s * .003); for (const k of [-.04, -.015, .01, .035]) { const a = P(side * .70 - .026, .031, z + k), b = P(side * .70 + .026, .031, z + k); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); } }
        poly([[side * .70 - .062, 0, z + .235], [side * .70 + .062, 0, z + .235], [side * .70 + .062, .072, z + .25], [side * .70 - .062, .072, z + .25]]); g.fillStyle = rgb([52, 40, 36], [250, 232, 218], L * .92); g.fill();
        // glass
        const [gx, gy] = P(side * .455, 0, z + .10), gh = s * .20, gw = s * .040, top0 = gy - gh, lvl = gy - gh * .74, rimF = .30 * Math.min(1.4, 1.1 / Z + .3);
        const side0 = k => { const w = gw * mix(.80, 1, k); return w; };
        const liq = g.createLinearGradient(0, lvl, 0, gy); liq.addColorStop(0, rgb([70, 38, 26], [255, 158, 96], L)); liq.addColorStop(.35, rgb([62, 28, 16], [240, 88, 28], L)); liq.addColorStop(1, rgb([44, 18, 10], [134, 40, 10], L));
        g.fillStyle = liq; g.beginPath(); g.moveTo(gx - side0(.74), lvl); g.lineTo(gx + side0(.74), lvl); g.lineTo(gx + side0(0), gy); g.quadraticCurveTo(gx, gy + gw * .34, gx - side0(0), gy); g.closePath(); g.fill();
        g.fillStyle = rgb([84, 48, 34], [255, 190, 138], L); g.beginPath(); g.ellipse(gx, lvl, side0(.74), side0(.74) * rimF, 0, 0, 7); g.fill();
        g.strokeStyle = `rgba(255,222,198,${.16 + L * .46})`; g.lineWidth = Math.max(.6, s * .0042);
        g.beginPath(); g.moveTo(gx - gw, top0); g.lineTo(gx - side0(0), gy); g.quadraticCurveTo(gx, gy + gw * .34, gx + side0(0), gy); g.lineTo(gx + gw, top0); g.stroke();
        g.beginPath(); g.ellipse(gx, top0, gw, gw * rimF, 0, 0, 7); g.stroke();
      }

      // pine garland with copper baubles
      {
        const run = []; for (let i = 0; i <= 40; i++) { const z = .74 * Math.pow(12, i / 40) + cz * .9; run.push([-.105 - rnd(i) * .03, .004, z]); } const back = []; for (let i = 40; i >= 0; i--) { const z = .74 * Math.pow(12, i / 40) + cz * .9; back.push([.105 + rnd(i + 70) * .03, .004, z]); }
        poly([...run, ...back]); g.fillStyle = `rgba(16,11,11,${.72 - day * .28})`; g.fill();
        for (const l of GREEN) {
          const Z = l.z - cz; if (Z < .72) continue;
          const [x, y, s] = P(l.x, .03, l.z), k = s * .00150 * l.k, fy = cl(CH / Z * .8 + .22), e = cl(lightAt(l.z)) * .62 + day * .30;
          g.save(); g.translate(x, y); g.scale(k, k * fy); g.rotate(l.a); g.drawImage(DARK[l.v], -26, -65); g.globalAlpha = e; g.drawImage(WARM[l.v], -26, -65); g.restore();
          if (l.ball) { const [bx, by] = P(l.bx, .035, l.z), r = s * l.br; g.globalAlpha = .45 + .55 * cl(e * 1.4); g.drawImage(bauble, bx - r, by - r, r * 2, r * 2); g.globalAlpha = 1; }
        }
      }

      }
      g = main; g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.drawImage(room.canvas, 0, 0);
      overhead(t, P, amount);

      // candles
      for (const c of CANDLES) {
        const Z = c.z - cz; if (Z < .62) continue;
        const [x, y, s] = P(c.x, 0, c.z), [, yt] = P(c.x, c.h, c.z), w = s * .020, l = lit(c.s), k = fl(c.s), sway = still ? 0 : Math.sin(t * 2.1 + c.s * 3.7) * .05 + Math.sin(t * 5.3 + c.s) * .025, base = y - s * .085;
        const brass = g.createLinearGradient(x - w * 2.4, 0, x + w * 2.4, 0), bl = cl(l * .8 + day * .5);
        brass.addColorStop(0, rgb([58, 38, 28], [150, 92, 58], bl)); brass.addColorStop(.38, rgb([96, 66, 48], [255, 206, 158], bl)); brass.addColorStop(1, rgb([44, 29, 22], [112, 62, 38], bl));
        g.fillStyle = brass; g.beginPath(); g.ellipse(x, y, w * 2.5, w * 1.0, 0, 0, 7); g.fill();
        g.beginPath(); g.moveTo(x - w * 1.5, y); g.quadraticCurveTo(x - w * .45, y - s * .03, x - w * .6, base + s * .012); g.lineTo(x - w * 1.5, base); g.lineTo(x + w * 1.5, base); g.lineTo(x + w * .6, base + s * .012); g.quadraticCurveTo(x + w * .45, y - s * .03, x + w * 1.5, y); g.fill();
        g.beginPath(); g.ellipse(x, base, w * 1.5, w * .5, 0, 0, 7); g.fill();
        const wax = g.createLinearGradient(0, yt, 0, base); wax.addColorStop(0, rgb([134, 106, 95], [255, 196, 146], l)); wax.addColorStop(.18, rgb([116, 90, 80], [250, 140, 82], l * .95)); wax.addColorStop(1, rgb([78, 58, 51], [122, 64, 40], l * .85));
        g.fillStyle = wax; g.beginPath(); g.moveTo(x - w * .74, yt); g.quadraticCurveTo(x, yt - w * .34, x + w * .74, yt); g.lineTo(x + w, base); g.lineTo(x - w, base); g.closePath(); g.fill();
        const shade = g.createLinearGradient(x - w, 0, x + w, 0); shade.addColorStop(0, 'rgba(30,12,6,.34)'); shade.addColorStop(.4, 'rgba(255,220,190,.10)'); shade.addColorStop(1, 'rgba(30,12,6,.42)'); g.fillStyle = shade; g.fill();
        g.strokeStyle = '#1a1212'; g.lineWidth = Math.max(.6, s * .004); g.beginPath(); g.moveTo(x, yt); g.lineTo(x, yt - s * .014); g.stroke();
        if (l > 0) {
          const fh = s * .098 * (.72 + .28 * k) * mix(.35, 1, l), fw = fh * .40;
          g.save(); g.translate(x, yt - s * .004); g.rotate(sway); g.globalAlpha = l; g.drawImage(flame, -fw / 2, -fh * .96, fw, fh);
          g.globalCompositeOperation = 'lighter'; g.globalAlpha = l * k * mix(.85, .5, day) * Math.min(1, 1.9 / Z); const d = s * .95; g.drawImage(glow, -d / 2, -fh * .4 - d / 2, d, d); g.restore(); g.globalAlpha = 1;
        }
      }
      // the room falls away at the edges
      const vg = g.createRadialGradient(cx, hor + H * .12, H * .35, cx, hor + H * .12, Math.max(W, H) * .78);
      vg.addColorStop(0, 'rgba(12,9,11,0)'); vg.addColorStop(1, `rgba(12,9,11,${.62 - day * .3})`); g.fillStyle = vg; g.fillRect(0, 0, W, H);
    };

    const size = () => { const d = Math.min(devicePixelRatio || 1, 1.5) * q; W = canvas.width = Math.round(canvas.clientWidth * d); H = canvas.height = Math.round(canvas.clientHeight * d); room.canvas.width = W; room.canvas.height = H; kept = null; if (W && H) draw(performance.now()); };
    // if frames run long, draw fewer pixels rather than stutter
    const pace = t => { const dt = t - lt; lt = t; if (dt > 100) return; seen++; slow += dt > 21 ? 1 : 0; if (seen === 40) { if (slow > 20 && q > .62) { q = Math.max(.62, q * .82); size(); } seen = slow = 0; } };
    const loop = ms => { pace(ms); for (const k in S) cur[k] += (S[k] - cur[k]) * (k === 'lit' ? .06 : .09); draw(ms); raf = on ? requestAnimationFrame(loop) : 0; };
    const ro = new ResizeObserver(size); ro.observe(canvas); size();
    let io;
    if (!still) { io = new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on && !raf) raf = requestAnimationFrame(loop); if (!on) { cancelAnimationFrame(raf); raf = 0; } }); io.observe(canvas); }
    return {
      /** @param {{ lit?: number, day?: number, cam?: number }} v */
      set(v) { Object.assign(S, v); if (still) { Object.assign(cur, S); draw(0); } },
      stop() { on = false; cancelAnimationFrame(raf); ro.disconnect(); io?.disconnect(); },
    };
}

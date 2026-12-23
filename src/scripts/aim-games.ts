/* Tejo & Rana: user decides direction + strength, system simulates the hit.
   Drag up to aim (drag length = power, sideways = direction), release to throw.
   Keyboard: ←/→ direction, ↑/↓ power, Space throw.
   Physics: 3D projectile (lateral x, depth d, height z), gravity, bounce, skid/roll.
   Final resting position scores (tejo bocín direct hit = MECHA). */

const data = JSON.parse(document.getElementById('games-data')?.textContent ?? '{}');
const S = data.strings ?? {};
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (id: string) => document.getElementById(id)!;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

interface Body { x: number; d: number; z: number; vx: number; vd: number; vz: number; rot: number; rest: boolean; sunk: boolean }
interface Hole { x: number; d: number; v: number; r: number }

const GRAV = 5.6;

function launch(power: number, lat: number): Body {
  return {
    x: 0, d: 0.02, z: 0.02,
    vx: lat * 0.95 * power,
    vd: 1.58 * power,
    vz: 2.25 * power,
    rot: 0, rest: false, sunk: false,
  };
}

/* one physics step; returns 'bounce' on first ground contact of the step */
function step(b: Body, dt: number, bounce: number, keep: number, rollFriction: number): string | null {
  if (b.rest || b.sunk) return null;
  let event: string | null = null;
  b.vz -= GRAV * dt;
  b.x += b.vx * dt; b.d += b.vd * dt; b.z += b.vz * dt;
  b.rot += dt * 9;
  if (b.z <= 0 && b.vz < 0) {
    b.z = 0;
    event = 'bounce';
    b.vz = -b.vz * bounce;
    b.vx *= keep; b.vd *= keep;
    if (b.vz < 0.38) b.vz = 0; // settle into roll/skid
  }
  if (b.z === 0 && b.vz === 0) {
    const f = Math.exp(-rollFriction * dt);
    b.vx *= f; b.vd *= f;
    if (Math.hypot(b.vx, b.vd) < 0.035) { b.rest = true; event = 'rest'; }
  }
  if (b.d > 1.3 || Math.abs(b.x) > 1.45) { b.rest = true; event = 'rest'; }
  return event;
}

interface GameCfg {
  kind: 'tejo' | 'rana';
  fieldId: string; scoreId: string; leftId: string; fbId: string; againId: string;
  powerId: string; aimId: string; muteId: string;
  throws: number; bounce: number; keep: number; rollFriction: number;
}

function makeGame(cfg: GameCfg) {
  const field = $(cfg.fieldId);
  const canvas = field.querySelector('canvas')!;
  const ctx = canvas.getContext('2d')!;
  const fb = $(cfg.fbId);
  const powerFill = $(cfg.powerId);
  const aimLabel = $(cfg.aimId);
  let W = 340, H = 340, DPR = 1;
  let score = 0, left = cfg.throws, busy = false, muted = false;
  let power = 0.58, lat = 0, aiming = false, aimShown = false;
  let flying: Body | null = null;
  const settled: Body[] = [];
  let flash = 0;
  let audio: AudioContext | null = null;

  const holes: Hole[] = cfg.kind === 'rana' ? [
    { x: 0, d: 0.86, v: 100, r: 0.17 },
    { x: -0.44, d: 0.70, v: 60, r: 0.13 }, { x: 0.44, d: 0.70, v: 60, r: 0.13 },
    { x: -0.72, d: 0.46, v: 40, r: 0.12 }, { x: -0.24, d: 0.46, v: 80, r: 0.13 },
    { x: 0.24, d: 0.46, v: 80, r: 0.13 }, { x: 0.72, d: 0.46, v: 40, r: 0.12 },
    { x: -0.48, d: 0.17, v: 20, r: 0.12 }, { x: 0, d: 0.17, v: 50, r: 0.13 }, { x: 0.48, d: 0.17, v: 20, r: 0.12 },
  ] : [];
  const targetD = 0.78;
  const rings = [ // [radius, points]
    [0.11, 100], [0.24, 50], [0.38, 25], [0.54, 10],
  ] as const;

  function resize() {
    const r = field.getBoundingClientRect();
    W = Math.max(260, r.width); H = Math.max(260, r.height);
    DPR = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(W * DPR); canvas.height = Math.round(H * DPR);
    canvas.style.width = `${W}px`; canvas.style.height = `${H}px`;
    draw();
  }

  function proj(x: number, d: number, z = 0) {
    const t = Math.pow(clamp(d, 0, 1.2), 0.92);
    const spread = W * 0.46 * (1 - 0.46 * t);
    return {
      sx: W / 2 + x * spread,
      sy: H * 0.95 - t * H * 0.80 - z * H * 0.36 * (1 - 0.35 * t),
      scale: 1 - 0.52 * t,
      spread,
    };
  }

  function ellipse(x: number, d: number, r: number, fill: string, stroke?: string, lw = 3) {
    const p = proj(x, d);
    ctx.beginPath();
    ctx.ellipse(p.sx, p.sy, r * p.spread, r * p.spread * 0.56, 0, 0, Math.PI * 2);
    ctx.fillStyle = fill; ctx.fill();
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
    return p;
  }

  function drawDisc(b: Body, ghost = false) {
    const sh = proj(b.x, b.d, 0);
    const p = proj(b.x, b.d, b.z);
    const r = (cfg.kind === 'tejo' ? 21 : 17) * p.scale * (1 + b.z * 0.55);
    // shadow shows where it will land
    ctx.beginPath();
    ctx.ellipse(sh.sx, sh.sy, r * 0.95, r * 0.4, 0, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(0,0,0,${clamp(0.38 - b.z * 0.22, 0.08, 0.38)})`;
    ctx.fill();
    if (b.sunk) return;
    ctx.save();
    ctx.translate(p.sx, p.sy);
    ctx.rotate(b.rot * 0.35);
    ctx.beginPath(); ctx.ellipse(0, 0, r, r * 0.78, 0, 0, Math.PI * 2);
    ctx.fillStyle = cfg.kind === 'tejo' ? '#3d3d3d' : '#F5C518'; ctx.fill();
    ctx.lineWidth = Math.max(2, r * 0.22);
    ctx.strokeStyle = cfg.kind === 'tejo' ? '#b8b8b8' : '#B97F00'; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 0, r * 0.45, r * 0.35, 0, 0, Math.PI * 2);
    ctx.fillStyle = cfg.kind === 'tejo' ? '#6b6b6b' : '#ffe27a'; ctx.fill();
    ctx.restore();
    void ghost;
  }

  function draw() {
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    // backdrop + court/board in perspective
    const g = ctx.createLinearGradient(0, 0, 0, H);
    if (cfg.kind === 'tejo') { g.addColorStop(0, '#FDEBC8'); g.addColorStop(1, '#E3BE7E'); }
    else { g.addColorStop(0, '#2a63b8'); g.addColorStop(1, '#12325F'); }
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const bl = proj(-1.05, 0), br = proj(1.05, 0), tl = proj(-1.05, 1.08), tr = proj(1.05, 1.08);
    ctx.beginPath();
    ctx.moveTo(bl.sx, bl.sy); ctx.lineTo(br.sx, br.sy); ctx.lineTo(tr.sx, tr.sy); ctx.lineTo(tl.sx, tl.sy);
    ctx.closePath();
    ctx.fillStyle = cfg.kind === 'tejo' ? 'rgba(200,155,94,.55)' : 'rgba(255,255,255,.08)';
    ctx.fill();
    ctx.strokeStyle = cfg.kind === 'tejo' ? '#8A5A2B' : 'rgba(245,197,24,.6)';
    ctx.lineWidth = 3; ctx.stroke();

    if (cfg.kind === 'tejo') {
      // clay box + rings, far to near
      ellipse(0, targetD, 0.64, '#B9834C', '#7A4E21', 5);
      ellipse(0, targetD, rings[3][0], '#C89B5E', '#8A5A2B', 3);
      ellipse(0, targetD, rings[2][0], '#DDB57E', '#8A5A2B', 3);
      ellipse(0, targetD, rings[1][0], '#EAD09A', '#8A5A2B', 3);
      const c = ellipse(0, targetD, rings[0][0], flash > 0 ? '#FFD23F' : '#CE1126', '#fff', 4);
      ctx.font = `${Math.max(14, 26 * c.scale)}px serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('🧨', c.sx, c.sy);
      // ring labels
      ctx.fillStyle = '#5d3d17'; ctx.font = '800 12px system-ui';
      ctx.fillText('10', proj(-0.46, targetD).sx, proj(-0.46, targetD).sy);
      ctx.fillText('25', proj(-0.31, targetD).sx, proj(-0.31, targetD).sy);
      ctx.fillText('50', proj(-0.175, targetD).sx, proj(-0.175, targetD).sy);
    } else {
      // far holes first
      for (const h of [...holes].sort((a, b) => b.d - a.d)) {
        const p = ellipse(h.x, h.d, h.r, h.v === 100 ? '#00755A' : '#0B1E3A', '#F5C518', 3);
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        if (h.v === 100) {
          ctx.font = `${Math.max(26, 58 * p.scale)}px serif`;
          ctx.fillText('🐸', p.sx, p.sy - 8 * p.scale);
          ctx.fillStyle = '#fff'; ctx.font = '900 13px system-ui';
          ctx.fillText('100', p.sx, p.sy + 22 * p.scale);
        } else {
          ctx.fillStyle = '#fff'; ctx.font = `900 ${Math.max(11, 17 * p.scale)}px system-ui`;
          ctx.fillText(String(h.v), p.sx, p.sy);
        }
      }
    }

    for (const b of settled) drawDisc(b);

    // aim preview: dotted arc of the real simulated flight (fades, no landing X)
    if (aimShown && !busy && left > 0) {
      const sim = launch(power, lat);
      let i = 0;
      while (!sim.rest && i < 90) {
        const ev = step(sim, 1 / 45, cfg.bounce, cfg.keep, cfg.rollFriction);
        i++;
        if (i % 3 === 0) {
          const p = proj(sim.x, sim.d, sim.z);
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, Math.max(2.5, 5 * p.scale), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(206,17,38,${clamp(0.9 - i / 110, 0.15, 0.9)})`;
          ctx.fill();
        }
        if (ev === 'bounce') break; // preview only to first hit — bounce is the surprise
      }
      // launcher disc + direction arrow
      const lp = proj(0, 0.02, 0.02);
      const ap = proj(lat * 0.35, 0.22, 0.16);
      ctx.strokeStyle = '#CE1126'; ctx.lineWidth = 5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(lp.sx, lp.sy - 14); ctx.lineTo(ap.sx, ap.sy); ctx.stroke();
      ctx.beginPath();
      ctx.arc(ap.sx, ap.sy, 7, 0, Math.PI * 2); ctx.fillStyle = '#CE1126'; ctx.fill();
    }

    if (flying) drawDisc(flying);
    else if (!busy && left > 0) drawDisc({ x: 0, d: 0.02, z: 0.02, vx: 0, vd: 0, vz: 0, rot: 0, rest: false, sunk: false });

    if (flash > 0) {
      ctx.fillStyle = `rgba(255,210,63,${flash * 0.35})`;
      ctx.fillRect(0, 0, W, H);
    }
  }

  function updateAimUI() {
    powerFill.style.width = `${Math.round(power * 100)}%`;
    powerFill.parentElement?.setAttribute('aria-valuenow', String(Math.round(power * 100)));
    const dir = lat < -0.08 ? '↖' : lat > 0.08 ? '↗' : '↑';
    aimLabel.textContent = `${dir} ${Math.round(power * 100)}%`;
  }

  function tone(freq: number, dur = 0.12, type: OscillatorType = 'sine', gain = 0.12) {
    if (muted) return;
    try {
      audio ??= new AudioContext();
      const o = audio.createOscillator(); const gn = audio.createGain();
      o.type = type; o.frequency.value = freq;
      gn.gain.setValueAtTime(gain, audio.currentTime);
      gn.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + dur);
      o.connect(gn).connect(audio.destination);
      o.start(); o.stop(audio.currentTime + dur);
    } catch { /* no audio */ }
  }

  function tejoScoreAt(b: Body): number {
    const dx = b.x; const dd = (b.d - targetD) / 0.62; // depth compressed by perspective
    const dist = Math.hypot(dx, dd);
    for (const [r, pts] of rings) if (dist <= r) return pts;
    return 0;
  }
  function holeAt(b: Body): Hole | null {
    let best: Hole | null = null; let bestD = 1e9;
    for (const h of holes) {
      const dist = Math.hypot(b.x - h.x, (b.d - h.d) / 0.62);
      if (dist < bestD) { bestD = dist; best = h; }
    }
    return best && bestD <= best.r ? best : null;
  }

  function finishThrow(b: Body, directBocin: boolean, sunkHole: Hole | null) {
    let pts = 0;
    if (cfg.kind === 'tejo') {
      pts = directBocin ? 100 : tejoScoreAt(b);
      if (pts === 100) { fb.textContent = S.bocin; flash = 1; tone(160, 0.35, 'square', 0.2); tone(880, 0.25, 'triangle', 0.15); }
      else if (pts > 0) { fb.textContent = `${S.ring}${pts}`; tone(520, 0.15); }
      else fb.textContent = S.miss;
    } else {
      const h = sunkHole ?? holeAt(b);
      if (h) {
        pts = h.v; b.sunk = true;
        fb.textContent = h.v === 100 ? S.frog : `${S.hole}${h.v}`;
        tone(h.v === 100 ? 784 : 587, 0.2, 'triangle', 0.16);
      } else fb.textContent = S.ranaMiss;
    }
    score += pts;
    $(cfg.scoreId).textContent = String(score);
    settled.push(b);
    flying = null; busy = false;
    if (left <= 0) {
      fb.textContent += ` ${cfg.kind === 'tejo' ? S.done : S.ranaDone} ${score}`;
      $(cfg.againId).hidden = false;
    }
    draw();
    if (flash > 0) {
      const fade = () => { flash = Math.max(0, flash - 0.06); draw(); if (flash > 0) requestAnimationFrame(fade); };
      requestAnimationFrame(fade);
    }
  }

  function throwNow(p = power, l = lat) {
    if (busy || left <= 0) return false;
    busy = true; aimShown = false; aiming = false;
    left--; $(cfg.leftId).textContent = String(left);
    const b = launch(clamp(p, 0.05, 1), clamp(l, -0.65, 0.65));
    flying = b;
    tone(330, 0.08, 'triangle', 0.06);
    let directBocin = false; let sunkHole: Hole | null = null; let firstBounce = true;
    if (reduced) {
      let guard = 0;
      while (!b.rest && guard++ < 3000) {
        const ev = step(b, 1 / 120, cfg.bounce, cfg.keep, cfg.rollFriction);
        if (ev === 'bounce' && firstBounce) {
          firstBounce = false;
          if (cfg.kind === 'tejo' && tejoScoreAt(b) === 100) directBocin = true;
          if (cfg.kind === 'rana') { const h = holeAt(b); if (h) { sunkHole = h; b.sunk = true; b.rest = true; } }
        }
        if (cfg.kind === 'rana' && !sunkHole && b.z === 0 && Math.hypot(b.vx, b.vd) < 0.8) {
          const h = holeAt(b); if (h) { sunkHole = h; b.sunk = true; b.rest = true; }
        }
      }
      finishThrow(b, directBocin, sunkHole);
      return true;
    }
    let last = performance.now();
    const frame = (now: number) => {
      const dt = Math.min(0.033, (now - last) / 1000);
      last = now;
      // sub-step for stable bounce detection
      const sub = 4;
      for (let i = 0; i < sub && !b.rest; i++) {
        const ev = step(b, dt / sub, cfg.bounce, cfg.keep, cfg.rollFriction);
        if (ev === 'bounce') {
          tone(120, 0.09, 'sine', 0.1);
          if (firstBounce) {
            firstBounce = false;
            if (cfg.kind === 'tejo' && tejoScoreAt(b) === 100) { directBocin = true; flash = 0.9; }
            if (cfg.kind === 'rana') {
              const h = holeAt(b);
              if (h) { sunkHole = h; b.sunk = true; b.rest = true; }
            }
          }
        }
        if (cfg.kind === 'rana' && !sunkHole && b.z === 0 && Math.hypot(b.vx, b.vd) < 0.8) {
          const h = holeAt(b);
          if (h) { sunkHole = h; b.sunk = true; b.rest = true; }
        }
      }
      if (flash > 0) flash = Math.max(0, flash - dt * 2.2);
      draw();
      if (!b.rest) requestAnimationFrame(frame);
      else finishThrow(b, directBocin, sunkHole);
    };
    requestAnimationFrame(frame);
    return true;
  }

  function reset() {
    score = 0; left = cfg.throws; busy = false; flying = null;
    settled.length = 0; flash = 0;
    $(cfg.scoreId).textContent = '0';
    $(cfg.leftId).textContent = String(cfg.throws);
    fb.textContent = S.aimHint ?? '';
    $(cfg.againId).hidden = true;
    draw();
  }
  $(cfg.againId).addEventListener('click', reset);
  $(cfg.muteId).addEventListener('click', (e) => {
    muted = !muted;
    (e.currentTarget as HTMLElement).textContent = muted ? '🔇' : '🔊';
    (e.currentTarget as HTMLElement).setAttribute('aria-pressed', String(muted));
  });

  /* drag to aim: up = power, sideways = direction; release throws */
  let startX = 0, startY = 0, pointerId: number | null = null;
  field.addEventListener('pointerdown', (e) => {
    if (busy || left <= 0) return;
    pointerId = e.pointerId;
    startX = e.clientX; startY = e.clientY;
    aiming = true; aimShown = true;
    field.setPointerCapture(e.pointerId);
    e.preventDefault();
  });
  field.addEventListener('pointermove', (e) => {
    if (!aiming || e.pointerId !== pointerId) return;
    const dx = e.clientX - startX;
    const dy = startY - e.clientY; // drag up = stronger
    power = clamp(dy / 230, 0, 1);
    lat = clamp(dx / 190, -0.65, 0.65);
    updateAimUI(); draw();
    e.preventDefault();
  });
  const release = (e: PointerEvent) => {
    if (!aiming || e.pointerId !== pointerId) return;
    aiming = false; pointerId = null;
    if (power >= 0.14) throwNow();
    else { aimShown = false; fb.textContent = S.aimHint ?? ''; draw(); }
  };
  field.addEventListener('pointerup', release);
  field.addEventListener('pointercancel', release);

  field.addEventListener('keydown', (e) => {
    if (busy || left <= 0) return;
    const k = e.key;
    if (k === 'ArrowLeft') lat = clamp(lat - 0.07, -0.65, 0.65);
    else if (k === 'ArrowRight') lat = clamp(lat + 0.07, -0.65, 0.65);
    else if (k === 'ArrowUp') power = clamp(power + 0.04, 0.05, 1);
    else if (k === 'ArrowDown') power = clamp(power - 0.04, 0.05, 1);
    else if (k === ' ' || k === 'Enter') { e.preventDefault(); throwNow(); return; }
    else return;
    e.preventDefault();
    aimShown = true; updateAimUI(); draw();
  });
  field.addEventListener('focus', () => { if (!busy && left > 0) { aimShown = true; draw(); } });

  new ResizeObserver(() => resize()).observe(field);
  resize(); updateAimUI();
  fb.textContent = S.aimHint ?? '';

  return {
    throwNow,
    setAim(p: number, l: number) { power = p; lat = l; aimShown = true; updateAimUI(); draw(); },
    state: () => ({ score, left, busy, settled: settled.map((b) => ({ x: +b.x.toFixed(3), d: +b.d.toFixed(3), sunk: b.sunk })) }),
    reset,
  };
}

const tejo = makeGame({
  kind: 'tejo', fieldId: 'tejo-field', scoreId: 'tejo-score', leftId: 'tejo-left',
  fbId: 'tejo-feedback', againId: 'tejo-again', powerId: 'tejo-power-fill', aimId: 'tejo-aim',
  muteId: 'tejo-mute', throws: 6, bounce: 0.24, keep: 0.52, rollFriction: 3.4,
});
const rana = makeGame({
  kind: 'rana', fieldId: 'rana-board', scoreId: 'rana-score', leftId: 'rana-left',
  fbId: 'rana-feedback', againId: 'rana-again', powerId: 'rana-power-fill', aimId: 'rana-aim',
  muteId: 'rana-mute', throws: 6, bounce: 0.46, keep: 0.68, rollFriction: 2.4,
});

/* QA hooks: simulate throws with chosen direction/strength */
(window as any).__aimGames = { tejo, rana };

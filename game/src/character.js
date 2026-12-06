// Wren, the young cartographer. Drawn to read by silhouette: a teal cloak,
// a wide brim hat, a satchel at the hip, and a walk cycle of two simple
// leg swings. Clicking a hotspot walks Wren there at once and then acts.
import { FLOOR_Y } from './state.js';

const WALK_SPEED = 420;

export function updateWren(wren, dt, onStep) {
  const dx = wren.targetX - wren.x;
  if (Math.abs(dx) < 4) {
    wren.x = wren.targetX;
    if (wren.walking) {
      wren.walking = false;
      wren.step = 0;
    }
    return false;
  }
  wren.walking = true;
  wren.face = dx > 0 ? 1 : -1;
  const move = Math.sign(dx) * Math.min(Math.abs(dx), WALK_SPEED * dt);
  wren.x += move;
  const before = Math.floor(wren.step);
  wren.step += dt * 9;
  if (Math.floor(wren.step) !== before && onStep) onStep();
  return true;
}

export function drawWren(ctx, wren) {
  const x = wren.x;
  const bob = wren.walking ? Math.abs(Math.sin(wren.step)) * 3 : Math.sin(Date.now() / 900) * 1.2;
  const y = FLOOR_Y - 24 - bob;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1.35, 1.35);
  ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
  ctx.beginPath();
  ctx.ellipse(0, 42 - bob, 30, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  const swing = wren.walking ? Math.sin(wren.step) * 14 : 0;
  ctx.strokeStyle = '#2e2118';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 6);
  ctx.lineTo(-8 + swing, 46);
  ctx.moveTo(0, 6);
  ctx.lineTo(8 - swing, 46);
  ctx.stroke();
  ctx.fillStyle = '#2f7d7a';
  ctx.beginPath();
  ctx.moveTo(-16, 8);
  ctx.quadraticCurveTo(-22, -34, 0, -38);
  ctx.quadraticCurveTo(22, -34, 16, 8);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#256b68';
  ctx.beginPath();
  ctx.moveTo(-16, 8);
  ctx.quadraticCurveTo(0, 16, 16, 8);
  ctx.lineTo(12, -2);
  ctx.quadraticCurveTo(0, 4, -12, -2);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-14, -30);
  ctx.lineTo(14, -30);
  ctx.stroke();
  ctx.fillStyle = '#8a5a2e';
  ctx.fillRect(-14 * wren.face, -26, 12, 16);
  ctx.fillStyle = '#f2c9a0';
  ctx.beginPath();
  ctx.arc(0, -48, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3a2a18';
  ctx.beginPath();
  ctx.arc(0, -52, 12, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = '#2f7d7a';
  ctx.beginPath();
  ctx.ellipse(0, -56, 20, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#256b68';
  ctx.beginPath();
  ctx.ellipse(0, -60, 13, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2e2118';
  ctx.beginPath();
  ctx.arc(4 * wren.face, -48, 1.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f2c9a0';
  ctx.beginPath();
  ctx.arc(7 * wren.face, -44, 2.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#e8dcc0';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(10 * wren.face, -26);
  ctx.lineTo(16 * wren.face, -10);
  ctx.stroke();
  ctx.restore();
}

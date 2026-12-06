// The painted room. Every shape is drawn in canvas code: the night sea
// through the tall window, the keeper desk, the brass telescope, the sea
// chest, and the warm lamp glow that gives the scene its focal point.
import { VIEW_W, VIEW_H, FLOOR_Y } from './state.js';

const NIGHT = '#101c2e';
const WALL = '#2a2118';
const WOOD = '#6b4a2f';
const WOOD_DARK = '#4a3220';
const BRASS = '#d9a441';
const BRASS_DARK = '#9c6f24';

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function paintStars(ctx, t) {
  for (let i = 0; i < 46; i += 1) {
    const sx = 880 + ((i * 137) % 380);
    const sy = 30 + ((i * 71) % 260);
    const tw = 0.4 + 0.6 * Math.abs(Math.sin(t / 900 + i));
    ctx.fillStyle = 'rgba(255, 244, 200, ' + tw.toFixed(2) + ')';
    ctx.beginPath();
    ctx.arc(sx, sy, i % 5 === 0 ? 2.4 : 1.3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#f5e9c8';
  ctx.beginPath();
  ctx.arc(1180, 90, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(245, 233, 200, 0.25)';
  ctx.beginPath();
  ctx.arc(1180, 90, 40, 0, Math.PI * 2);
  ctx.fill();
}

export function paintSea(ctx, t) {
  const grad = ctx.createLinearGradient(0, 250, 0, 380);
  grad.addColorStop(0, '#1d3a52');
  grad.addColorStop(1, '#0e2233');
  ctx.fillStyle = grad;
  ctx.fillRect(880, 250, 380, 130);
  ctx.strokeStyle = 'rgba(180, 220, 255, 0.35)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 5; i += 1) {
    const y = 268 + i * 18;
    const off = Math.sin(t / 1400 + i * 2) * 12;
    ctx.beginPath();
    ctx.moveTo(900 + off, y);
    ctx.quadraticCurveTo(1000 + off, y - 6, 1100 + off, y);
    ctx.quadraticCurveTo(1180 + off, y + 6, 1240, y);
    ctx.stroke();
  }
  ctx.fillStyle = '#0a1826';
  ctx.beginPath();
  ctx.moveTo(1000, 380);
  ctx.lineTo(1030, 270);
  ctx.lineTo(1060, 380);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#f5e9c8';
  ctx.fillRect(1024, 252, 12, 20);
}

export function paintWindow(ctx, t, lightLit) {
  ctx.save();
  ctx.fillStyle = NIGHT;
  ctx.fillRect(860, 20, 400, 380);
  paintStars(ctx, t);
  paintSea(ctx, t);
  if (lightLit) {
    ctx.fillStyle = 'rgba(255, 230, 150, 0.5)';
    ctx.beginPath();
    ctx.moveTo(1030, 262);
    ctx.lineTo(880, 160);
    ctx.lineTo(880, 300);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(1030, 262);
    ctx.lineTo(1260, 150);
    ctx.lineTo(1260, 310);
    ctx.closePath();
    ctx.fill();
  }
  ctx.strokeStyle = '#3d2c1c';
  ctx.lineWidth = 14;
  ctx.strokeRect(860, 20, 400, 380);
  ctx.beginPath();
  ctx.moveTo(1060, 20);
  ctx.lineTo(1060, 400);
  ctx.moveTo(860, 230);
  ctx.lineTo(1260, 230);
  ctx.stroke();
  ctx.restore();
}

export function paintDesk(ctx, drawerOpen) {
  ctx.fillStyle = WOOD_DARK;
  ctx.fillRect(48, 390, 380, 80);
  ctx.fillStyle = WOOD;
  roundRect(ctx, 60, 300, 360, 90, 8);
  ctx.fill();
  ctx.fillStyle = '#7d5a38';
  ctx.fillRect(60, 300, 360, 12);
  ctx.fillStyle = '#efe3c2';
  ctx.save();
  ctx.translate(150, 318);
  ctx.rotate(-0.06);
  ctx.fillRect(0, 0, 110, 60);
  ctx.strokeStyle = '#8a7a55';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 4; i += 1) {
    ctx.beginPath();
    ctx.moveTo(10, 12 + i * 12);
    ctx.lineTo(100, 12 + i * 12);
    ctx.stroke();
  }
  ctx.restore();
  ctx.fillStyle = '#1c2733';
  ctx.beginPath();
  ctx.ellipse(300, 332, 26, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2e4a66';
  ctx.beginPath();
  ctx.ellipse(300, 328, 20, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8dcc0';
  ctx.fillRect(352, 308, 10, 30);
  ctx.fillStyle = '#ffb84d';
  ctx.beginPath();
  ctx.ellipse(357, 304, 7, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3a2a18';
  ctx.fillRect(352, 338, 10, 8);
  ctx.fillStyle = WOOD_DARK;
  roundRect(ctx, 210, 400, 120, 56, 6);
  ctx.fill();
  if (drawerOpen) {
    ctx.fillStyle = '#8a6136';
    roundRect(ctx, 210, 440, 120, 40, 6);
    ctx.fill();
    ctx.fillStyle = '#c9a35f';
    ctx.beginPath();
    ctx.ellipse(270, 460, 26, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#8a6a2a';
    ctx.beginPath();
    ctx.ellipse(270, 458, 26, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e8dcc0';
    ctx.beginPath();
    ctx.arc(270, 460, 4, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = BRASS;
    ctx.beginPath();
    ctx.arc(270, 428, 7, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function paintTelescope(ctx, t) {
  ctx.save();
  ctx.translate(900, 262);
  ctx.rotate(-0.5);
  ctx.fillStyle = BRASS;
  roundRect(ctx, -30, -66, 230, 34, 16);
  ctx.fill();
  ctx.fillStyle = '#f2c96a';
  roundRect(ctx, -30, -66, 230, 12, 6);
  ctx.fill();
  ctx.fillStyle = BRASS_DARK;
  ctx.fillRect(-14, -66, 8, 34);
  ctx.fillRect(120, -66, 8, 34);
  ctx.fillStyle = '#274b63';
  ctx.beginPath();
  ctx.arc(200, -48, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(200, 235, 255, 0.8)';
  ctx.beginPath();
  ctx.arc(205, -53, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = BRASS_DARK;
  ctx.beginPath();
  ctx.arc(-30, -48, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = BRASS_DARK;
  ctx.fillRect(952, 232, 18, 238);
  ctx.fillStyle = '#5a3d22';
  ctx.fillRect(920, 460, 84, 12);
  ctx.fillStyle = BRASS;
  ctx.beginPath();
  ctx.arc(961, 232, 12, 0, Math.PI * 2);
  ctx.fill();
  const tw = 0.5 + 0.5 * Math.sin(t / 700);
  ctx.fillStyle = 'rgba(255, 220, 130, ' + (0.25 + 0.3 * tw).toFixed(2) + ')';
  ctx.beginPath();
  ctx.arc(1060, 122, 10, 0, Math.PI * 2);
  ctx.fill();
}

export function paintChest(ctx, open, lightLit) {
  ctx.save();
  ctx.translate(700, 392);
  ctx.fillStyle = '#3d2a17';
  roundRect(ctx, 0, 40, 220, 70, 10);
  ctx.fill();
  ctx.fillStyle = '#5a3d22';
  roundRect(ctx, 0, 40, 220, 26, 10);
  ctx.fill();
  ctx.fillStyle = '#7d5a38';
  ctx.fillRect(0, 66, 220, 6);
  ctx.fillStyle = '#2c1e10';
  ctx.fillRect(24, 40, 14, 70);
  ctx.fillRect(182, 40, 14, 70);
  if (open) {
    ctx.save();
    ctx.translate(0, 40);
    ctx.rotate(-0.9);
    ctx.fillStyle = '#6b4a2f';
    roundRect(ctx, 0, -46, 220, 46, 12);
    ctx.fill();
    ctx.restore();
    ctx.fillStyle = '#f7e9bd';
    ctx.beginPath();
    ctx.moveTo(30, 40);
    ctx.lineTo(70, -6);
    ctx.lineTo(150, -6);
    ctx.lineTo(190, 40);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#8a7a55';
    for (let i = 0; i < 3; i += 1) {
      ctx.fillRect(52, 6 + i * 12, 116, 2);
    }
  } else {
    ctx.fillStyle = '#6b4a2f';
    roundRect(ctx, 0, -6, 220, 46, 14);
    ctx.fill();
    ctx.fillStyle = BRASS;
    roundRect(ctx, 96, 22, 28, 34, 6);
    ctx.fill();
    ctx.fillStyle = '#5c4312';
    ctx.beginPath();
    ctx.arc(110, 38, 6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  if (lightLit) {
    ctx.fillStyle = 'rgba(255, 230, 150, 0.35)';
    ctx.beginPath();
    ctx.moveTo(810, 392);
    ctx.lineTo(700, 60);
    ctx.lineTo(920, 60);
    ctx.closePath();
    ctx.fill();
  }
}

export function paintRoom(ctx, state, t) {
  const grad = ctx.createLinearGradient(0, 0, 0, VIEW_H);
  grad.addColorStop(0, '#1a2836');
  grad.addColorStop(0.6, '#241c12');
  grad.addColorStop(1, '#191008');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  ctx.fillStyle = '#33261a';
  ctx.fillRect(0, 0, 60, FLOOR_Y);
  ctx.fillStyle = WALL;
  ctx.fillRect(60, 0, 800, FLOOR_Y);
  ctx.fillStyle = '#3a2c1e';
  for (let y = 90; y < FLOOR_Y; y += 110) {
    ctx.fillRect(60, y, 800, 4);
  }
  paintWindow(ctx, t, state.flags.lightLit);
  ctx.fillStyle = '#5d3f24';
  ctx.fillRect(0, FLOOR_Y, VIEW_W, 130);
  ctx.fillStyle = '#6b4a2f';
  for (let x = 0; x < VIEW_W; x += 90) {
    ctx.fillRect(x, FLOOR_Y, 3, 130);
  }
  ctx.fillStyle = '#7a2e2e';
  ctx.beginPath();
  ctx.ellipse(640, 498, 260, 26, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8a3a3a';
  ctx.beginPath();
  ctx.ellipse(640, 498, 220, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c9a35f';
  ctx.beginPath();
  ctx.arc(640, 70, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffb84d';
  ctx.beginPath();
  ctx.arc(640, 70, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#2a1c10';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(640, 44);
  ctx.lineTo(640, 20);
  ctx.stroke();
  const glow = ctx.createRadialGradient(640, 90, 10, 640, 90, 260);
  glow.addColorStop(0, 'rgba(255, 190, 90, 0.28)');
  glow.addColorStop(1, 'rgba(255, 190, 90, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(380, 0, 520, 340);
  paintDesk(ctx, state.drawerOpen);
  paintTelescope(ctx, t);
  paintChest(ctx, state.flags.chestOpen, state.flags.lightLit);
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(1180, 392, 80, 78);
  ctx.fillStyle = '#5a3d22';
  ctx.fillRect(1172, 384, 96, 12);
}

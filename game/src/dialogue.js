// The dialogue bar and the small toast line. Dialogue is the voice of the
// game: Wren thinks aloud, Pip the gull answers, and the keeper log speaks
// through its faded page. Text wraps inside the bar so nothing is clipped.
import { VIEW_W } from './state.js';

function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line === '' ? word : line + ' ' + word;
    if (ctx.measureText(test).width > maxWidth && line !== '') {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line !== '') lines.push(line);
  return lines;
}

export function drawDialogue(ctx, state) {
  const d = state.dialogue;
  if (!d || !d.text) return;
  const x = 60;
  const y = 512;
  const w = 1160;
  const h = 80;
  ctx.save();
  ctx.fillStyle = 'rgba(20, 14, 8, 0.88)';
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 12);
  ctx.fill();
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 12);
  ctx.stroke();
  ctx.fillStyle = '#d9a441';
  ctx.font = 'bold 16px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(d.speaker, x + 22, y + 24);
  ctx.fillStyle = '#f2e8cf';
  ctx.font = '18px Georgia, serif';
  const lines = wrapText(ctx, d.text, w - 44);
  lines.slice(0, 2).forEach((line, i) => {
    ctx.fillText(line, x + 22, y + 48 + i * 22);
  });
  ctx.restore();
}

export function drawToast(ctx, state, now) {
  if (!state.toast || now > state.toastUntil) return;
  ctx.save();
  ctx.font = 'bold 16px Georgia, serif';
  const w = ctx.measureText(state.toast).width + 36;
  const x = (VIEW_W - w) / 2;
  ctx.fillStyle = 'rgba(20, 14, 8, 0.9)';
  ctx.beginPath();
  ctx.roundRect(x, 610, w, 34, 10);
  ctx.fill();
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(x, 610, w, 34, 10);
  ctx.stroke();
  ctx.fillStyle = '#ffe9a8';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(state.toast, VIEW_W / 2, 628);
  ctx.restore();
}

export function showToast(state, text, now) {
  state.toast = text;
  state.toastUntil = now + 2200;
}

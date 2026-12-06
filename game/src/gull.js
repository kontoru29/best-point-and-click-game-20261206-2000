// Pip, the talking gull. Pip perches on the barrel by the window and
// remembers everything: whether Wren showed the torn map, whether Wren
// shared fish, and whether the chest has opened. Every line Pip says is
// chosen from the real flags, never from a fixed script.

export const GULL_POS = { x: 1220, y: 372 };

export function gullLine(state) {
  const f = state.flags;
  if (f.lightLit) return 'The beam is back! I can see the whole bay from here. You did it, cartographer.';
  if (f.chestOpen) return 'The log! Read it aloud, quick. The keeper wrote the light back into being.';
  if (f.fishGiven && f.mapMatched) return 'You matched the stars and you fed me. Turn the key twice, mind. Twice, like a gull blinks.';
  if (f.fishGiven) return 'You fed me, so I remember you. The chart by the telescope knows the chest secret. Show it your torn map.';
  if (f.mapMatched) return 'Stars matched! Now the chest wants its key, and I want fish. The desk drawer smells of fish, friend.';
  if (f.gullMet) return 'Still here, still hungry. Show me the map, or bring me fish, and I will trade fair.';
  return 'A cartographer! I guard this room for the keeper. Show me what you carry, or bring me something shiny to eat.';
}

export function drawGull(ctx, state, t) {
  const bob = Math.sin(t / 500) * 2;
  const x = GULL_POS.x;
  const y = GULL_POS.y + bob;
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
  ctx.beginPath();
  ctx.ellipse(0, 26, 22, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#e8a13a';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-6, 24);
  ctx.lineTo(-8, 6);
  ctx.moveTo(6, 24);
  ctx.lineTo(8, 6);
  ctx.stroke();
  ctx.fillStyle = '#f4f6f8';
  ctx.beginPath();
  ctx.ellipse(0, 0, 20, 15, -0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#dfe6ec';
  ctx.beginPath();
  ctx.ellipse(-8, -8, 16, 9, -0.7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f4f6f8';
  ctx.beginPath();
  ctx.arc(14, -16, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8a13a';
  ctx.beginPath();
  ctx.moveTo(22, -18);
  ctx.lineTo(36, -14);
  ctx.lineTo(22, -11);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#1c2733';
  ctx.beginPath();
  ctx.arc(16, -18, 2.2, 0, Math.PI * 2);
  ctx.fill();
  const blink = (t % 3600) < 120 ? 0.2 : 1;
  ctx.fillStyle = '#f4f6f8';
  ctx.fillRect(12, -20, 8, 4 * blink);
  if (state.flags.fishGiven) {
    ctx.fillStyle = '#d9a441';
    ctx.beginPath();
    ctx.arc(-4, -22, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#9c6f24';
    ctx.beginPath();
    ctx.arc(-4, -22, 2, 0, Math.PI * 2);
    ctx.fill();
  }
  if (state.hover === 'gull') {
    ctx.strokeStyle = 'rgba(255, 220, 130, 0.9)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(4, -6, 34, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

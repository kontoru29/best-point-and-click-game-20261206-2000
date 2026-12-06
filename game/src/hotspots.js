// The four things Wren can click: the keeper desk, the brass telescope,
// the sea chest, and Pip the gull. Each hotspot has a home spot where Wren
// stands to use it, a verb for the cursor label, and a glow that marks it
// as usable even before the mouse arrives.
export const HOTSPOTS = [
  { id: 'desk', label: 'Keeper desk', verb: 'Search', x: 60, y: 300, w: 360, h: 170, standX: 250 },
  { id: 'telescope', label: 'Brass telescope', verb: 'Look', x: 860, y: 200, w: 240, h: 200, standX: 980 },
  { id: 'chest', label: 'Sea chest', verb: 'Open', x: 690, y: 360, w: 240, h: 140, standX: 810 },
  { id: 'gull', label: 'Pip the gull', verb: 'Talk', x: 1180, y: 330, w: 90, h: 110, standX: 1100 },
];

export function hotspotAt(px, py) {
  for (let i = HOTSPOTS.length - 1; i >= 0; i -= 1) {
    const h = HOTSPOTS[i];
    if (px >= h.x && px <= h.x + h.w && py >= h.y && py <= h.y + h.h) return h;
  }
  return null;
}

export function hotspotById(id) {
  return HOTSPOTS.find((h) => h.id === id) || null;
}

export function drawHotspotHints(ctx, state, t) {
  for (const h of HOTSPOTS) {
    const hovered = state.hover === h.id;
    const pulse = 0.45 + 0.35 * Math.sin(t / 450 + h.x);
    ctx.save();
    ctx.strokeStyle = hovered ? 'rgba(255, 220, 130, 0.95)' : 'rgba(255, 220, 130, ' + pulse.toFixed(2) + ')';
    ctx.lineWidth = hovered ? 3 : 2;
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.roundRect(h.x, h.y, h.w, h.h, 12);
    ctx.stroke();
    ctx.setLineDash([]);
    const label = h.label;
    ctx.font = 'bold 14px Georgia, serif';
    const tw = ctx.measureText(label).width;
    const lx = h.x + (h.w - tw) / 2 - 10;
    const ly = h.y - 26;
    ctx.fillStyle = 'rgba(20, 14, 8, 0.88)';
    ctx.beginPath();
    ctx.roundRect(lx, ly, tw + 20, 22, 8);
    ctx.fill();
    ctx.fillStyle = '#ffe9a8';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, lx + 10, ly + 12);
    if (hovered && state.mouse.inside) {
      const verb = h.verb;
      ctx.font = 'bold 15px Georgia, serif';
      const vw = ctx.measureText(verb).width;
      const vx = Math.min(Math.max(state.mouse.x + 14, 8), 1280 - vw - 30);
      const vy = Math.min(Math.max(state.mouse.y - 18, 8), 700);
      ctx.fillStyle = 'rgba(20, 14, 8, 0.92)';
      ctx.beginPath();
      ctx.roundRect(vx, vy, vw + 20, 26, 8);
      ctx.fill();
      ctx.strokeStyle = '#d9a441';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(vx, vy, vw + 20, 26, 8);
      ctx.stroke();
      ctx.fillStyle = '#ffe9a8';
      ctx.fillText(verb, vx + 10, vy + 14);
    }
    ctx.restore();
  }
}

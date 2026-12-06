// The inventory strip along the bottom of the screen. Items are drawn as
// little painted icons with names beneath them. Clicking an item selects it;
// clicking it again puts it away. A selected item is spent by clicking the
// thing it belongs to, and the game also spends the right item on its own
// when Wren uses a hotspot, so nobody is ever stuck guessing.
import { ITEM_DEFS, VIEW_W } from './state.js';

export const STRIP = { x: 0, y: 600, w: VIEW_W, h: 120 };

export function drawItemIcon(ctx, id, cx, cy, size) {
  ctx.save();
  ctx.translate(cx, cy);
  if (id === 'map') {
    ctx.fillStyle = '#efe3c2';
    ctx.save();
    ctx.rotate(-0.08);
    ctx.fillRect(-size / 2, -size / 3, size, size * 0.66);
    ctx.strokeStyle = '#8a7a55';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(-size / 2, -size / 3, size, size * 0.66);
    ctx.beginPath();
    ctx.moveTo(-size / 4, 0);
    ctx.lineTo(0, -size / 4);
    ctx.lineTo(size / 4, size / 6);
    ctx.stroke();
    ctx.fillStyle = '#c0392b';
    ctx.beginPath();
    ctx.arc(size / 5, -size / 5, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  } else if (id === 'fish') {
    ctx.fillStyle = '#c9a35f';
    ctx.beginPath();
    ctx.ellipse(0, 0, size / 2, size / 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(size / 2, 0);
    ctx.lineTo(size / 2 + 10, -size / 5);
    ctx.lineTo(size / 2 + 10, size / 5);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#2e2118';
    ctx.beginPath();
    ctx.arc(-size / 4, -2, 2, 0, Math.PI * 2);
    ctx.fill();
  } else if (id === 'key') {
    ctx.strokeStyle = '#d9a441';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(-size / 5, 0, size / 5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(size / 2, 0);
    ctx.moveTo(size / 3, 0);
    ctx.lineTo(size / 3, size / 5);
    ctx.moveTo(size / 2 - 6, 0);
    ctx.lineTo(size / 2 - 6, size / 5);
    ctx.stroke();
  } else if (id === 'log') {
    ctx.fillStyle = '#efe3c2';
    ctx.fillRect(-size / 3, -size / 3, size * 0.66, size * 0.66);
    ctx.strokeStyle = '#8a7a55';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(-size / 3, -size / 3, size * 0.66, size * 0.66);
    for (let i = 0; i < 3; i += 1) {
      ctx.beginPath();
      ctx.moveTo(-size / 4, -size / 6 + i * 8);
      ctx.lineTo(size / 4, -size / 6 + i * 8);
      ctx.stroke();
    }
  }
  ctx.restore();
}

export function inventorySlots(state) {
  return state.inventory.map((id, i) => ({
    id,
    x: 24 + i * 150,
    y: STRIP.y + 14,
    w: 138,
    h: 92,
  }));
}

export function slotAt(state, px, py) {
  if (py < STRIP.y) return null;
  for (const slot of inventorySlots(state)) {
    if (px >= slot.x && px <= slot.x + slot.w && py >= slot.y && py <= slot.y + slot.h) return slot;
  }
  return null;
}

export function drawInventory(ctx, state) {
  ctx.save();
  ctx.fillStyle = '#241a10';
  ctx.fillRect(STRIP.x, STRIP.y, STRIP.w, STRIP.h);
  ctx.fillStyle = '#3a2c1c';
  ctx.fillRect(STRIP.x, STRIP.y, STRIP.w, 4);
  ctx.fillStyle = '#d9a441';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('Satchel', VIEW_W - 24, STRIP.y + 16);
  ctx.textAlign = 'left';
  const slots = inventorySlots(state);
  for (const slot of slots) {
    const def = ITEM_DEFS[slot.id];
    const selected = state.selected === slot.id;
    ctx.fillStyle = selected ? '#4a3a1c' : '#33261a';
    ctx.beginPath();
    ctx.roundRect(slot.x, slot.y, slot.w, slot.h, 10);
    ctx.fill();
    ctx.strokeStyle = selected ? '#ffe9a8' : '#6b4a2f';
    ctx.lineWidth = selected ? 3 : 2;
    ctx.beginPath();
    ctx.roundRect(slot.x, slot.y, slot.w, slot.h, 10);
    ctx.stroke();
    drawItemIcon(ctx, slot.id, slot.x + 34, slot.y + 34, 44);
    ctx.fillStyle = '#f2e8cf';
    ctx.font = 'bold 14px Georgia, serif';
    ctx.fillText(def.name, slot.x + 66, slot.y + 30);
    ctx.fillStyle = '#cbb98f';
    ctx.font = '12px Georgia, serif';
    ctx.fillText(selected ? 'Ready to use' : 'Click to hold', slot.x + 66, slot.y + 50);
  }
  ctx.fillStyle = '#cbb98f';
  ctx.font = 'italic 14px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText('Click a place to walk there. Keys 1 to 4 jump to a hotspot.', VIEW_W - 24, STRIP.y + 104);
  ctx.textAlign = 'left';
  ctx.restore();
}

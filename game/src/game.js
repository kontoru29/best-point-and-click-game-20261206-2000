// The game itself: one scene, one loop, one click path. Clicking a hotspot
// walks Wren there at once and then acts, so walking and using answer
// together and nobody waits. Overlays for the star chart and the keeper log
// pause the room while they are open; Escape or a click closes them.
import { VIEW_W, VIEW_H, createState, say } from './state.js';
import { paintRoom } from './art.js';
import { drawWren, updateWren } from './character.js';
import { drawGull } from './gull.js';
import { drawDialogue, drawToast, showToast } from './dialogue.js';
import { drawHotspotHints, hotspotAt, hotspotById } from './hotspots.js';
import { drawInventory, slotAt } from './inventory.js';
import { actOn, lightTheLamp, progressText } from './puzzles.js';
import { createSoundBank } from './audio.js';

export function createGame(canvas) {
  const ctx = canvas.getContext('2d');
  const state = createState();
  const sounds = createSoundBank();
  let pendingAct = null;
  let lastStepAt = 0;

  function playSound(name) {
    if (name === 'click') sounds.click();
    else if (name === 'pickup') sounds.pickup();
    else if (name === 'caw') sounds.caw();
    else if (name === 'locked') sounds.locked();
    else if (name === 'chime') sounds.chime();
    else if (name === 'win') sounds.win();
  }

  function finishAct() {
    if (!pendingAct) return;
    const id = pendingAct;
    pendingAct = null;
    const result = actOn(id, state);
    playSound(result.sound);
    if (result.toast) showToast(state, result.toast, performance.now());
    updateStatus();
  }

  function walkToAndAct(hotspot) {
    if (state.screen === 'won') return;
    if (state.chartOpen || state.logOpen) return;
    state.wren.targetX = hotspot.standX;
    state.stepsTaken += 1;
    pendingAct = hotspot.id;
    sounds.unlock();
    if (Math.abs(state.wren.x - hotspot.standX) < 6) finishAct();
  }

  function updateStatus() {
    const el = document.getElementById('status');
    if (el) el.textContent = state.dialogue.speaker + ': ' + state.dialogue.text + ' ' + progressText(state);
  }

  function toGameCoords(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) * (VIEW_W / rect.width),
      y: (event.clientY - rect.top) * (VIEW_H / rect.height),
    };
  }

  function onPointerMove(event) {
    const p = toGameCoords(event);
    state.mouse.x = p.x;
    state.mouse.y = p.y;
    state.mouse.inside = true;
    const slot = slotAt(state, p.x, p.y);
    const hot = hotspotAt(p.x, p.y);
    state.hover = slot ? 'inventory:' + slot.id : hot ? hot.id : null;
    canvas.style.cursor = hot ? 'pointer' : slot ? 'pointer' : 'default';
  }

  function onPointerDown(event) {
    sounds.unlock();
    const p = toGameCoords(event);
    if (state.screen === 'won') {
      if (p.x > 490 && p.x < 790 && p.y > 520 && p.y < 580) {
        const fresh = createState();
        Object.keys(fresh).forEach((k) => { state[k] = fresh[k]; });
        state.wren.x = 640;
        state.wren.targetX = 640;
        updateStatus();
      }
      return;
    }
    if (state.chartOpen || state.logOpen) {
      if (p.x > 840 && p.x < 970 && p.y > 88 && p.y < 132) {
        state.chartOpen = false;
        state.logOpen = false;
        return;
      }
      if (state.logOpen && p.x > 490 && p.x < 790 && p.y > 470 && p.y < 530) {
        const result = lightTheLamp(state);
        playSound(result.sound);
        updateStatus();
        return;
      }
      return;
    }
    const slot = slotAt(state, p.x, p.y);
    if (slot) {
      state.selected = state.selected === slot.id ? null : slot.id;
      sounds.click();
      return;
    }
    const hot = hotspotAt(p.x, p.y);
    if (hot) {
      walkToAndAct(hot);
      return;
    }
    pendingAct = null;
    state.wren.targetX = Math.max(90, Math.min(1200, p.x));
    state.stepsTaken += 1;
    sounds.step();
  }

  function onKey(event) {
    if (event.key === 'Escape') {
      state.chartOpen = false;
      state.logOpen = false;
      return;
    }
    const map = { 1: 'desk', 2: 'telescope', 3: 'chest', 4: 'gull' };
    const id = map[event.key];
    if (id) {
      const hot = hotspotById(id);
      if (hot) walkToAndAct(hot);
    }
  }

  function drawChart(ctx2, state2, t) {
    ctx2.save();
    ctx2.fillStyle = 'rgba(8, 10, 16, 0.72)';
    ctx2.fillRect(0, 0, VIEW_W, VIEW_H);
    ctx2.fillStyle = '#efe3c2';
    ctx2.beginPath();
    ctx2.roundRect(280, 60, 720, 440, 14);
    ctx2.fill();
    ctx2.strokeStyle = '#8a7a55';
    ctx2.lineWidth = 2;
    ctx2.beginPath();
    ctx2.roundRect(280, 60, 720, 440, 14);
    ctx2.stroke();
    ctx2.fillStyle = '#2e2118';
    ctx2.font = 'bold 26px Georgia, serif';
    ctx2.textAlign = 'center';
    ctx2.fillText('Star chart of the keeper route', 640, 110);
    ctx2.strokeStyle = '#8a7a55';
    ctx2.lineWidth = 1.5;
    for (let i = 0; i < 3; i += 1) {
      const sx = 420 + i * 180;
      const sy = 200 + (i % 2) * 90;
      ctx2.fillStyle = '#c0392b';
      ctx2.beginPath();
      ctx2.arc(sx, sy, 10, 0, Math.PI * 2);
      ctx2.fill();
      ctx2.fillStyle = '#f5e9c8';
      ctx2.beginPath();
      ctx2.arc(sx, sy, 4, 0, Math.PI * 2);
      ctx2.fill();
      if (i < 2) {
        ctx2.beginPath();
        ctx2.moveTo(sx + 12, sy);
        ctx2.lineTo(420 + (i + 1) * 180 - 12, 200 + ((i + 1) % 2) * 90);
        ctx2.stroke();
      }
    }
    ctx2.fillStyle = '#2e2118';
    ctx2.font = '19px Georgia, serif';
    ctx2.fillText('Three stars point at the sea chest.', 640, 380);
    ctx2.fillText('Turn the key twice, never once.', 640, 412);
    ctx2.fillText('Your torn map fits this chart exactly.', 640, 444);
    ctx2.fillStyle = '#7a2e2e';
    ctx2.beginPath();
    ctx2.roundRect(840, 88, 130, 44, 10);
    ctx2.fill();
    ctx2.fillStyle = '#fff';
    ctx2.font = 'bold 18px Georgia, serif';
    ctx2.fillText('Close', 905, 117);
    ctx2.restore();
  }

  function drawLog(ctx2, state2) {
    ctx2.save();
    ctx2.fillStyle = 'rgba(8, 10, 16, 0.72)';
    ctx2.fillRect(0, 0, VIEW_W, VIEW_H);
    ctx2.fillStyle = '#efe3c2';
    ctx2.beginPath();
    ctx2.roundRect(280, 60, 720, 520, 14);
    ctx2.fill();
    ctx2.strokeStyle = '#8a7a55';
    ctx2.lineWidth = 2;
    ctx2.beginPath();
    ctx2.roundRect(280, 60, 720, 520, 14);
    ctx2.stroke();
    ctx2.fillStyle = '#2e2118';
    ctx2.font = 'bold 26px Georgia, serif';
    ctx2.textAlign = 'center';
    ctx2.fillText('The keeper log', 640, 110);
    ctx2.font = '20px Georgia, serif';
    ctx2.fillText('If you read this, the light has slept long enough.', 640, 180);
    ctx2.fillText('I hid the key with Pip because a gull never lies.', 640, 220);
    ctx2.fillText('The chart knows the trick: turn the key twice.', 640, 260);
    ctx2.fillText('Speak the lamp awake with a kind hand.', 640, 300);
    ctx2.fillText('Let the bay see the shore again.', 640, 340);
    ctx2.fillStyle = '#2f7d7a';
    ctx2.beginPath();
    ctx2.roundRect(490, 470, 300, 60, 12);
    ctx2.fill();
    ctx2.fillStyle = '#fff';
    ctx2.font = 'bold 20px Georgia, serif';
    ctx2.fillText('Light the lamp', 640, 508);
    ctx2.fillStyle = '#7a2e2e';
    ctx2.beginPath();
    ctx2.roundRect(840, 88, 130, 44, 10);
    ctx2.fill();
    ctx2.fillStyle = '#fff';
    ctx2.font = 'bold 18px Georgia, serif';
    ctx2.fillText('Close', 905, 117);
    ctx2.restore();
  }

  function drawWin(ctx2, state2, t) {
    ctx2.save();
    const grad = ctx2.createLinearGradient(0, 0, 0, VIEW_H);
    grad.addColorStop(0, '#0e2233');
    grad.addColorStop(1, '#f2c96a');
    ctx2.fillStyle = grad;
    ctx2.fillRect(0, 0, VIEW_W, VIEW_H);
    const glow = ctx2.createRadialGradient(640, 200, 10, 640, 200, 420);
    glow.addColorStop(0, 'rgba(255, 240, 180, 0.85)');
    glow.addColorStop(1, 'rgba(255, 240, 180, 0)');
    ctx2.fillStyle = glow;
    ctx2.fillRect(0, 0, VIEW_W, VIEW_H);
    ctx2.fillStyle = 'rgba(255, 230, 150, 0.4)';
    ctx2.beginPath();
    ctx2.moveTo(640, 200);
    ctx2.lineTo(40, 150);
    ctx2.lineTo(40, 250);
    ctx2.closePath();
    ctx2.fill();
    ctx2.beginPath();
    ctx2.moveTo(640, 200);
    ctx2.lineTo(1240, 150);
    ctx2.lineTo(1240, 250);
    ctx2.closePath();
    ctx2.fill();
    ctx2.fillStyle = '#ffe9a8';
    ctx2.beginPath();
    ctx2.arc(640, 200, 22, 0, Math.PI * 2);
    ctx2.fill();
    ctx2.fillStyle = '#f5e9c8';
    ctx2.font = 'bold 44px Georgia, serif';
    ctx2.textAlign = 'center';
    ctx2.fillText('The light is lit again', 640, 330);
    ctx2.font = '22px Georgia, serif';
    ctx2.fillStyle = '#2e2118';
    ctx2.fillText('Wren found the log, Pip kept the key, and the bay can see the shore.', 640, 390);
    ctx2.fillText(progressText(state2) + '  ·  ' + state2.stepsTaken + ' walks  ·  Pip spoke ' + state2.gullLinesHeard + ' times', 640, 430);
    ctx2.fillStyle = '#2f7d7a';
    ctx2.beginPath();
    ctx2.roundRect(490, 520, 300, 60, 12);
    ctx2.fill();
    ctx2.fillStyle = '#fff';
    ctx2.font = 'bold 20px Georgia, serif';
    ctx2.fillText('Play again', 640, 558);
    ctx2.restore();
  }

  function render(t, now) {
    ctx.clearRect(0, 0, VIEW_W, VIEW_H);
    if (state.screen === 'won') {
      drawWin(ctx, state, t);
      return;
    }
    paintRoom(ctx, state, t);
    drawGull(ctx, state, t);
    drawWren(ctx, state.wren);
    drawHotspotHints(ctx, state, t);
    drawDialogue(ctx, state);
    drawInventory(ctx, state);
    drawToast(ctx, state, now);
    if (state.chartOpen) drawChart(ctx, state, t);
    if (state.logOpen) drawLog(ctx, state);
    ctx.fillStyle = '#cbb98f';
    ctx.font = 'italic 14px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText(progressText(state), 24, 26);
  }

  function frame(now) {
    const dt = Math.min(0.05, (now - lastStepAt) / 1000 || 0.016);
    lastStepAt = now;
    if (state.screen !== 'won' && !state.chartOpen && !state.logOpen) {
      updateWren(state.wren, dt, () => sounds.step());
      if (pendingAct && !state.wren.walking) finishAct();
    }
    render(now, now);
    requestAnimationFrame(frame);
  }

  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('keydown', onKey);
  updateStatus();
  requestAnimationFrame(frame);

  return {
    state,
    walkToAndAct,
    actNow(id) {
      const hot = hotspotById(id);
      if (hot) {
        state.wren.x = hot.standX;
        state.wren.targetX = hot.standX;
        finishActDirect(id);
      }
    },
    lightTheLamp() {
      const result = lightTheLamp(state);
      playSound(result.sound);
      updateStatus();
    },
  };

  function finishActDirect(id) {
    pendingAct = null;
    const result = actOn(id, state);
    playSound(result.sound);
    if (result.toast) showToast(state, result.toast, performance.now());
    updateStatus();
  }
}

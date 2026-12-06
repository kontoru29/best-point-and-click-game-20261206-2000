// Synthesised sound only. No audio files are loaded; every note is an
// oscillator shaped in code, so the game stays silent on the network.
export function createSoundBank() {
  let ctx = null;
  let master = null;

  function ensure() {
    if (ctx) {
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      return true;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.16;
    master.connect(ctx.destination);
    return true;
  }

  function tone(freq, startAt, dur, type, vol, slideTo) {
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const t0 = ctx.currentTime + startAt;
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain);
    gain.connect(master);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  return {
    unlock() { ensure(); },
    click() {
      if (!ensure()) return;
      tone(660, 0, 0.09, 'sine', 0.5);
    },
    step() {
      if (!ensure()) return;
      tone(190, 0, 0.06, 'triangle', 0.25, 140);
    },
    pickup() {
      if (!ensure()) return;
      tone(520, 0, 0.12, 'sine', 0.5);
      tone(780, 0.09, 0.16, 'sine', 0.5);
    },
    caw() {
      if (!ensure()) return;
      tone(880, 0, 0.12, 'sawtooth', 0.22, 620);
      tone(880, 0.16, 0.14, 'sawtooth', 0.22, 590);
    },
    locked() {
      if (!ensure()) return;
      tone(220, 0, 0.14, 'square', 0.18);
      tone(180, 0.12, 0.18, 'square', 0.18);
    },
    chime() {
      if (!ensure()) return;
      tone(523, 0, 0.2, 'sine', 0.5);
      tone(659, 0.1, 0.2, 'sine', 0.5);
      tone(784, 0.2, 0.34, 'sine', 0.5);
    },
    win() {
      if (!ensure()) return;
      const notes = [523, 659, 784, 1047, 784, 1047];
      notes.forEach((n, i) => tone(n, i * 0.13, 0.3, 'triangle', 0.45));
    },
  };
}

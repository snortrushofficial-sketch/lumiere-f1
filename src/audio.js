// Lightweight procedural Web Audio V6 turbo-hybrid F1 sound (no large audio files)
export class EngineAudio {
  constructor() {
    this.ctx = null;
    this.osc1 = null;
    this.osc2 = null;
    this.gain = null;
    this.filter = null;
    this.enabled = true;
    this.ready = false;
  }

  unlock() {
    if (this.ready || typeof window === 'undefined') return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      this.ctx = new AC();
      this.osc1 = this.ctx.createOscillator();
      this.osc2 = this.ctx.createOscillator();
      this.filter = this.ctx.createBiquadFilter();
      this.gain = this.ctx.createGain();

      this.osc1.type = 'sawtooth';
      this.osc2.type = 'triangle';
      this.filter.type = 'lowpass';
      this.filter.frequency.value = 600;
      this.gain.gain.value = 0.0;

      this.osc1.connect(this.filter);
      this.osc2.connect(this.filter);
      this.filter.connect(this.gain);
      this.gain.connect(this.ctx.destination);

      this.osc1.start();
      this.osc2.start();
      this.ready = true;
    } catch {
      this.ready = false;
    }
  }

  setEnabled(on) {
    this.enabled = on;
    if (!this.ready || !this.gain) return;
    if (!on) this.gain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.04);
  }

  update(speedMs, throttle, active) {
    if (!this.ready || !this.ctx) return;
    if (this.ctx.state === 'suspended' && active && this.enabled) {
      this.ctx.resume().catch(() => {});
    }
    const now = this.ctx.currentTime;
    if (!active || !this.enabled) {
      this.gain.gain.setTargetAtTime(0, now, 0.06);
      return;
    }
    const kmh = Math.max(0, Math.abs(speedMs) * 3.6);
    // Simulate realistic gear shifts inside RPM band
    const gearBand = (kmh % 44) / 44;
    const baseHz = 78 + gearBand * 165 + Math.min(1, kmh / 315) * 65;
    this.osc1.frequency.setTargetAtTime(baseHz, now, 0.03);
    this.osc2.frequency.setTargetAtTime(baseHz * 1.99, now, 0.03);
    this.filter.frequency.setTargetAtTime(420 + throttle * 980 + gearBand * 650, now, 0.04);
    const vol = 0.025 + throttle * 0.055 + Math.min(0.03, kmh / 6000);
    this.gain.gain.setTargetAtTime(vol, now, 0.04);
  }
}

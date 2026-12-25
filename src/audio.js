// Complete procedural Web Audio F1 sound engine:
// 1. V6 turbo-hybrid engine rising with RPM & gear shifts
// 2. Tyre screech modulated by cornering lateral slip + off-track rumble
// 3. Aero wind rush rising smoothly above 90 km/h
// 4. Start-light countdown beeps (440 Hz red lights -> 880 Hz GO!)
export class EngineAudio {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.ready = false;
    this.osc1 = null;
    this.osc2 = null;
    this.engineFilter = null;
    this.engineGain = null;
    this.screechFilter = null;
    this.screechGain = null;
    this.windFilter = null;
    this.windGain = null;
    this.noiseBuffer = null;
  }

  unlock() {
    if (this.ready || typeof window === 'undefined') return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      this.ctx = new AC();

      // Engine oscillators
      this.osc1 = this.ctx.createOscillator();
      this.osc2 = this.ctx.createOscillator();
      this.engineFilter = this.ctx.createBiquadFilter();
      this.engineGain = this.ctx.createGain();
      this.osc1.type = 'sawtooth';
      this.osc2.type = 'triangle';
      this.engineFilter.type = 'lowpass';
      this.engineFilter.frequency.value = 600;
      this.engineGain.gain.value = 0.0;
      this.osc1.connect(this.engineFilter);
      this.osc2.connect(this.engineFilter);
      this.engineFilter.connect(this.engineGain);
      this.engineGain.connect(this.ctx.destination);
      this.osc1.start();
      this.osc2.start();

      // Shared 2-second looping white noise buffer (zero GC allocations!)
      const sampleRate = this.ctx.sampleRate;
      const len = sampleRate * 2;
      this.noiseBuffer = this.ctx.createBuffer(1, len, sampleRate);
      const data = this.noiseBuffer.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;

      // Tyre screech layer (bandpass around 1320 Hz)
      const screechSrc = this.ctx.createBufferSource();
      screechSrc.buffer = this.noiseBuffer;
      screechSrc.loop = true;
      this.screechFilter = this.ctx.createBiquadFilter();
      this.screechFilter.type = 'bandpass';
      this.screechFilter.frequency.value = 1320;
      this.screechFilter.Q.value = 4.2;
      this.screechGain = this.ctx.createGain();
      this.screechGain.gain.value = 0.0;
      screechSrc.connect(this.screechFilter);
      this.screechFilter.connect(this.screechGain);
      this.screechGain.connect(this.ctx.destination);
      screechSrc.start();

      // Wind aero rush layer (bandpass rising with speed)
      const windSrc = this.ctx.createBufferSource();
      windSrc.buffer = this.noiseBuffer;
      windSrc.loop = true;
      this.windFilter = this.ctx.createBiquadFilter();
      this.windFilter.type = 'bandpass';
      this.windFilter.frequency.value = 340;
      this.windFilter.Q.value = 0.85;
      this.windGain = this.ctx.createGain();
      this.windGain.gain.value = 0.0;
      windSrc.connect(this.windFilter);
      this.windFilter.connect(this.windGain);
      this.windGain.connect(this.ctx.destination);
      windSrc.start();

      this.ready = true;
    } catch {
      this.ready = false;
    }
  }

  setEnabled(on) {
    this.enabled = on;
    if (!this.ready || !this.ctx) return;
    const now = this.ctx.currentTime;
    if (!on) {
      this.engineGain.gain.setTargetAtTime(0, now, 0.04);
      this.screechGain.gain.setTargetAtTime(0, now, 0.04);
      this.windGain.gain.setTargetAtTime(0, now, 0.04);
    }
  }

  playBeep(isGo = false) {
    if (!this.enabled) return;
    if (!this.ready) this.unlock();
    if (!this.ready || !this.ctx) return;
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = isGo ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(isGo ? 880 : 440, now);
      if (isGo) osc.frequency.exponentialRampToValueAtTime(1046, now + 0.22);
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(isGo ? 0.11 : 0.075, now + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0008, now + (isGo ? 0.38 : 0.16));
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + (isGo ? 0.40 : 0.18));
    } catch {}
  }

  update(speedMs, throttle, active, yawRateRad = 0, surface = 'asphalt', isWet = false) {
    if (!this.ready || !this.ctx) return;
    if (this.ctx.state === 'suspended' && active && this.enabled) {
      this.ctx.resume().catch(() => {});
    }
    const now = this.ctx.currentTime;
    if (!active || !this.enabled) {
      this.engineGain.gain.setTargetAtTime(0, now, 0.06);
      this.screechGain.gain.setTargetAtTime(0, now, 0.05);
      this.windGain.gain.setTargetAtTime(0, now, 0.06);
      return;
    }

    const absSpd = Math.abs(speedMs);
    const kmh = absSpd * 3.6;

    // 1. Engine RPM synth (8-speed realistic shift steps)
    const gearBand = (kmh % 41) / 41;
    const baseHz = 82 + gearBand * 172 + Math.min(1, kmh / 315) * 68;
    this.osc1.frequency.setTargetAtTime(baseHz, now, 0.03);
    this.osc2.frequency.setTargetAtTime(baseHz * 1.99, now, 0.03);
    this.engineFilter.frequency.setTargetAtTime(420 + throttle * 1020 + gearBand * 680, now, 0.04);
    const eVol = 0.024 + throttle * 0.052 + Math.min(0.028, kmh / 6500);
    this.engineGain.gain.setTargetAtTime(eVol, now, 0.04);

    // 2. Tyre screech (cornering lateral load + gravel/grass rumble)
    const latG = Math.abs(yawRateRad * absSpd);
    const slip = Math.max(0, Math.min(1, (latG - 17.5) / 26.0)) * (absSpd > 8 ? 1 : 0);
    const offTrack = surface === 'grass' || surface === 'gravel';
    if (offTrack && absSpd > 5) {
      this.screechFilter.frequency.setTargetAtTime(surface === 'gravel' ? 520 : 340, now, 0.05);
      this.screechFilter.Q.setTargetAtTime(1.1, now, 0.05);
      this.screechGain.gain.setTargetAtTime(Math.min(0.075, (absSpd / 45) * 0.075), now, 0.05);
    } else {
      const pitch = (isWet ? 980 : 1280) + slip * 260;
      this.screechFilter.frequency.setTargetAtTime(pitch, now, 0.04);
      this.screechFilter.Q.setTargetAtTime(isWet ? 2.4 : 4.5, now, 0.04);
      this.screechGain.gain.setTargetAtTime(slip * (isWet ? 0.028 : 0.048), now, 0.04);
    }

    // 3. Aero wind rush above ~80 km/h
    const windRatio = Math.max(0, Math.min(1, (kmh - 70) / 245));
    this.windFilter.frequency.setTargetAtTime(280 + windRatio * 680, now, 0.06);
    this.windGain.gain.setTargetAtTime(windRatio * windRatio * 0.052, now, 0.06);
  }
}

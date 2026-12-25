// Complete procedural Web Audio F1 sound engine:
// 1. V6 turbo-hybrid engine rising with RPM & crisp gear-shift blips
// 2. Tyre screech modulated by cornering lateral slip + off-track rumble
// 3. Aero wind rush rising smoothly above 80 km/h
// 4. Start-light countdown beeps & DRS activate/deactivate tones
// 5. Master volume gain controlled by Settings slider
export class EngineAudio {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.volume = 0.8;
    this.ready = false;
    this.masterGain = null;
    this.osc1 = null;
    this.osc2 = null;
    this.oscWhine = null;
    this.engineFilter = null;
    this.engineGain = null;
    this.whineGain = null;
    this.screechFilter = null;
    this.screechGain = null;
    this.windFilter = null;
    this.windGain = null;
    this.noiseBuffer = null;
    this.lastGear = 'N';
    this.shiftBlipTimer = 0;
  }

  unlock() {
    if (this.ready || typeof window === 'undefined') return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      this.ctx = new AC();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.enabled ? this.volume : 0;
      this.masterGain.connect(this.ctx.destination);

      // Engine oscillators (V6 roar + octave harmonic + subtle turbo whine)
      this.osc1 = this.ctx.createOscillator();
      this.osc2 = this.ctx.createOscillator();
      this.oscWhine = this.ctx.createOscillator();
      this.engineFilter = this.ctx.createBiquadFilter();
      this.engineGain = this.ctx.createGain();
      this.whineGain = this.ctx.createGain();

      this.osc1.type = 'sawtooth';
      this.osc2.type = 'triangle';
      this.oscWhine.type = 'sine';
      this.engineFilter.type = 'lowpass';
      this.engineFilter.frequency.value = 600;
      this.engineGain.gain.value = 0.0;
      this.whineGain.gain.value = 0.0;

      this.osc1.connect(this.engineFilter);
      this.osc2.connect(this.engineFilter);
      this.engineFilter.connect(this.engineGain);
      this.engineGain.connect(this.masterGain);

      this.oscWhine.connect(this.whineGain);
      this.whineGain.connect(this.masterGain);

      this.osc1.start();
      this.osc2.start();
      this.oscWhine.start();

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
      this.screechGain.connect(this.masterGain);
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
      this.windGain.connect(this.masterGain);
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
    this.masterGain.gain.setTargetAtTime(on ? this.volume : 0, now, 0.03);
    if (!on) {
      this.engineGain.gain.setTargetAtTime(0, now, 0.04);
      this.whineGain.gain.setTargetAtTime(0, now, 0.04);
      this.screechGain.gain.setTargetAtTime(0, now, 0.04);
      this.windGain.gain.setTargetAtTime(0, now, 0.04);
    }
  }

  setVolume(vol) {
    this.volume = Math.max(0, Math.min(1, Number(vol) || 0));
    if (!this.ready || !this.ctx || !this.masterGain) return;
    this.masterGain.gain.setTargetAtTime(this.enabled ? this.volume : 0, this.ctx.currentTime, 0.03);
  }

  playBeep(isGo = false) {
    if (!this.enabled || this.volume <= 0.01) return;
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
      g.gain.linearRampToValueAtTime(isGo ? 0.14 : 0.09, now + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0008, now + (isGo ? 0.38 : 0.16));
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + (isGo ? 0.40 : 0.18));
    } catch {}
  }

  playDrsBeep(opening = true) {
    if (!this.enabled || this.volume <= 0.01) return;
    if (!this.ready) this.unlock();
    if (!this.ready || !this.ctx) return;
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      if (opening) {
        osc.frequency.setValueAtTime(1120, now);
        osc.frequency.setValueAtTime(1560, now + 0.075);
      } else {
        osc.frequency.setValueAtTime(840, now);
        osc.frequency.exponentialRampToValueAtTime(520, now + 0.14);
      }
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.11, now + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0008, now + (opening ? 0.19 : 0.16));
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.21);
    } catch {}
  }

  update(speedMs, throttle, active, yawRateRad = 0, surface = 'asphalt', isWet = false, gearLabel = 'N', drsActive = false) {
    if (!this.ready || !this.ctx) return;
    if (this.ctx.state === 'suspended' && active && this.enabled) {
      this.ctx.resume().catch(() => {});
    }
    const now = this.ctx.currentTime;
    if (!active || !this.enabled || this.volume <= 0.005) {
      this.engineGain.gain.setTargetAtTime(0, now, 0.06);
      this.whineGain.gain.setTargetAtTime(0, now, 0.06);
      this.screechGain.gain.setTargetAtTime(0, now, 0.05);
      this.windGain.gain.setTargetAtTime(0, now, 0.06);
      return;
    }

    const absSpd = Math.abs(speedMs);
    const kmh = absSpd * 3.6;

    // Gear-shift dip detection for crisp authentic F1 upshift sound!
    if (gearLabel !== this.lastGear) {
      const prevN = parseInt(this.lastGear, 10);
      const curN = parseInt(gearLabel, 10);
      if (Number.isFinite(prevN) && Number.isFinite(curN) && curN > prevN) {
        this.shiftBlipTimer = 0.065;
      }
      this.lastGear = gearLabel;
    }
    if (this.shiftBlipTimer > 0) this.shiftBlipTimer = Math.max(0, this.shiftBlipTimer - 0.016);
    const shiftCut = this.shiftBlipTimer > 0 ? 0.42 : 1.0;

    // 1. Engine RPM synth (real 8-speed gear curve!)
    const gearBounds = [0, 68, 108, 146, 182, 218, 252, 284, 340];
    const gNum = parseInt(gearLabel, 10);
    let rpmFrac = 0.15;
    if (Number.isFinite(gNum) && gNum >= 1 && gNum <= 8) {
      const lo = gearBounds[gNum - 1];
      const hi = gearBounds[gNum];
      rpmFrac = Math.max(0.18, Math.min(1.0, (kmh - lo * 0.72) / Math.max(20, hi - lo * 0.72)));
    } else if (gearLabel === 'R') {
      rpmFrac = Math.min(0.85, kmh / 65);
    }

    const baseHz = 95 + rpmFrac * 225 + (drsActive ? 22 : 0);
    this.osc1.frequency.setTargetAtTime(baseHz, now, 0.025);
    this.osc2.frequency.setTargetAtTime(baseHz * 1.98, now, 0.025);
    this.oscWhine.frequency.setTargetAtTime(baseHz * 4.2 + rpmFrac * 380, now, 0.04);
    this.engineFilter.frequency.setTargetAtTime(480 + throttle * 1150 + rpmFrac * 820, now, 0.035);
    const eVol = (0.028 + throttle * 0.068 + rpmFrac * 0.032) * shiftCut;
    this.engineGain.gain.setTargetAtTime(eVol, now, 0.025);
    this.whineGain.gain.setTargetAtTime(throttle * rpmFrac * (drsActive ? 0.022 : 0.013) * shiftCut, now, 0.04);

    // 2. Tyre screech (cornering lateral load + gravel/grass rumble)
    const latG = Math.abs(yawRateRad * absSpd);
    const slip = Math.max(0, Math.min(1, (latG - 16.5) / 25.0)) * (absSpd > 8 ? 1 : 0);
    const offTrack = surface === 'grass' || surface === 'gravel';
    if (offTrack && absSpd > 5) {
      this.screechFilter.frequency.setTargetAtTime(surface === 'gravel' ? 520 : 340, now, 0.05);
      this.screechFilter.Q.setTargetAtTime(1.1, now, 0.05);
      this.screechGain.gain.setTargetAtTime(Math.min(0.09, (absSpd / 42) * 0.09), now, 0.05);
    } else {
      const pitch = (isWet ? 960 : 1290) + slip * 280;
      this.screechFilter.frequency.setTargetAtTime(pitch, now, 0.04);
      this.screechFilter.Q.setTargetAtTime(isWet ? 2.4 : 4.6, now, 0.04);
      this.screechGain.gain.setTargetAtTime(slip * (isWet ? 0.034 : 0.062), now, 0.04);
    }

    // 3. Aero wind rush above ~75 km/h (slightly louder with DRS open!)
    const windRatio = Math.max(0, Math.min(1, (kmh - 70) / 260));
    this.windFilter.frequency.setTargetAtTime(300 + windRatio * (drsActive ? 860 : 700), now, 0.05);
    this.windGain.gain.setTargetAtTime(windRatio * windRatio * (drsActive ? 0.075 : 0.058), now, 0.05);
  }
}

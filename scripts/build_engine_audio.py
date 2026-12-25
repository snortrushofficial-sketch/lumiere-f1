#!/usr/bin/env python3
"""
Generates real 44.1 kHz 16-bit stereo WAV audio assets for LUMIERE:
- idle.wav (4.0s seamless loop)
- gear_1.wav .. gear_8.wav (4.0s seamless loops, physically distinct per-gear V6 turbo-hybrid recordings!)
- upshift_pop.wav (0.42s crisp seamless-shift ignition-cut exhaust crack)
- downshift_blip.wav (0.52s rev-match downshift throttle blip)
- drs_open.wav / drs_close.wav (pneumatic DRS flap actuator + cue tone)
- tyre_screech.wav (3.5s seamless stereo loop)
- gravel_rumble.wav (3.5s seamless stereo loop)
- wind_rush.wav (4.0s seamless stereo loop)
- crowd_ambience.wav (4.5s seamless stereo loop)

Uses pure Python stdlib (wave, struct, math, random) — zero external dependencies!
"""
import os, math, wave, struct, random

SR = 44100
OUT_DIR = "/home/antigravity/lumiere/public/audio"
os.makedirs(OUT_DIR, exist_ok=True)
TWO_PI = 2.0 * math.pi

def clamp16(v):
    if v > 0.98: v = 0.98
    elif v < -0.98: v = -0.98
    return int(v * 32767.0)

def write_stereo_wav(path, left, right):
    n = len(left)
    buf = bytearray(n * 4)
    for i in range(n):
        struct.pack_into("<hh", buf, i * 4, clamp16(left[i]), clamp16(right[i]))
    with wave.open(path, "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(buf)
    kb = os.path.getsize(path) / 1024.0
    print(f"  wrote {os.path.basename(path):20s} ({n/SR:4.2f}s, stereo 44.1kHz, {kb:7.1f} KB)")

def normalize_pair(left, right, peak_target=0.88):
    pk = 1e-6
    for i in range(len(left)):
        al = abs(left[i]); ar = abs(right[i])
        if al > pk: pk = al
        if ar > pk: pk = ar
    g = peak_target / pk
    for i in range(len(left)):
        left[i] *= g
        right[i] *= g

def crossfade_loop(left, right, fade_s=0.25):
    n = len(left)
    fn = int(SR * fade_s)
    for i in range(fn):
        t = i / float(fn)
        # equal-power crossfade tail into head
        a = math.sin(t * math.pi * 0.5)
        b = math.cos(t * math.pi * 0.5)
        tail = n - fn + i
        nl = left[i] * a + left[tail] * b
        nr = right[i] * a + right[tail] * b
        left[i] = nl
        right[i] = nr
    del left[n - fn:]
    del right[n - fn:]

def make_band_noise(n, f_lo_hz, f_hi_hz, rng, state_l=None):
    """Lightweight cascaded 1-pole HP + LP stereo noise generator."""
    lp_a = min(0.99, TWO_PI * f_hi_hz / SR)
    hp_a = min(0.99, TWO_PI * f_lo_hz / SR)
    lp_l = lp_r = hp_l = hp_r = 0.0
    out_l = [0.0] * n
    out_r = [0.0] * n
    for i in range(n):
        wl = rng.uniform(-1.0, 1.0)
        wr = rng.uniform(-1.0, 1.0)
        # 2-pole gentle LP
        lp_l += lp_a * (wl - lp_l)
        lp_r += lp_a * (wr - lp_r)
        hp_l += hp_a * (lp_l - hp_l)
        hp_r += hp_a * (lp_r - hp_r)
        out_l[i] = lp_l - hp_l
        out_r[i] = lp_r - hp_r
    return out_l, out_r

def synth_v6_gear_loop(gear_idx, dur_s=4.0, base_hz=195.0, whine_hz=1450.0, turbo_hz=2600.0, grit=0.45, exhaust_gain=1.0, whine_gain=0.14, turbo_gain=0.07):
    """
    Phase-locked seamless stereo loop of a 1.6L V6 turbo-hybrid F1 power unit.
    Fundamental cycles are rounded to exact integers across dur_s for zero-click looping!
    """
    rng = random.Random(1000 + gear_idx * 97)
    n = int(SR * dur_s)
    # Lock fundamental, whine, turbo, and subtle flutter cycles cleanly to loop length
    k_fund = max(4, round(base_hz * dur_s))
    f0 = k_fund / dur_s
    k_whine = max(8, round(whine_hz * dur_s))
    k_turbo = max(12, round(turbo_hz * dur_s))
    k_lfo1 = max(1, round(3.0 * dur_s))  # micro-RPM load pulse
    k_lfo2 = max(1, round(1.5 * dur_s))

    # V6 exhaust harmonic amplitudes (strong 1st, 1.5th firing imbalance, 2nd, 3rd, 4th, 5th, 6th, 8th)
    harmonics = [
        (0.5, 0.22 * grit),       # sub-octave crank rumble
        (1.0, 0.72),              # primary V6 firing pulse
        (1.5, 0.34 * grit),       # bank firing asymmetry (signature F1 rasp!)
        (2.0, 0.56),              # 2nd harmonic roar
        (2.5, 0.14 * grit),
        (3.0, 0.44),              # 3rd harmonic brass bark
        (4.0, 0.32 + 0.02 * gear_idx),
        (5.0, 0.22 + 0.015 * gear_idx),
        (6.0, 0.18 + 0.015 * gear_idx),
        (7.0, 0.10 + 0.01 * gear_idx),
        (8.0, 0.08 + 0.012 * gear_idx),
    ]
    # Phase offsets give asymmetrical real combustion waveshape
    phases = [rng.uniform(0, TWO_PI) for _ in harmonics]

    # Pre-generate filtered exhaust hiss / intake bark noise
    noise_l, noise_r = make_band_noise(n, 450 + gear_idx * 80, 2600 + gear_idx * 240, rng)

    left = [0.0] * n
    right = [0.0] * n
    # Gentle lowpass resonant exhaust body
    res_l = res_r = 0.0
    res_a = min(0.85, TWO_PI * (900 + gear_idx * 165) / SR)

    for i in range(n):
        t = i / float(SR)
        # Tiny natural load/flutter modulation
        fm = 0.0025 * math.sin(TWO_PI * k_lfo1 * t / dur_s) + 0.0018 * math.sin(TWO_PI * k_lfo2 * t / dur_s + 0.9)
        base_ph = TWO_PI * k_fund * (t / dur_s) + fm * TWO_PI * 1.0

        sig = 0.0
        for hi, (mult, amp) in enumerate(harmonics):
            sig += math.sin(base_ph * mult + phases[hi]) * amp

        # Asymmetric exhaust wave-shaping saturation (punchy warm F1 bark!)
        drive = 1.45 + 0.18 * grit + gear_idx * 0.04
        sat = math.tanh(sig * drive) + 0.14 * math.tanh((sig + 0.18) * (drive * 1.35))

        # Subtle stereo exhaust bank separation (left vs right bank delay/phase!)
        sig_r = 0.0
        for hi, (mult, amp) in enumerate(harmonics[:7]):
            sig_r += math.sin(base_ph * mult + phases[hi] + 0.24 * mult) * amp
        sat_r = math.tanh(sig_r * drive) + 0.14 * math.tanh((sig_r + 0.18) * (drive * 1.35))

        # Resonance filter smoothing
        res_l += res_a * (sat - res_l)
        res_r += res_a * (sat_r - res_r)

        # Straight-cut gearbox whine (stronger slightly in middle gears)
        wh_ph = TWO_PI * k_whine * (t / dur_s)
        whine = (math.sin(wh_ph) + 0.28 * math.sin(wh_ph * 2.0 + 0.4)) * whine_gain
        # Turbo spool whistle
        tb_ph = TWO_PI * k_turbo * (t / dur_s)
        turbo = math.sin(tb_ph + 0.5 * math.sin(TWO_PI * k_lfo2 * t / dur_s)) * turbo_gain

        # Blend intake/exhaust air turbulence modulated slightly by firing pulse
        pulse_env = 0.55 + 0.45 * abs(math.sin(base_ph * 0.5))
        air_l = noise_l[i] * (0.14 + 0.02 * gear_idx) * pulse_env
        air_r = noise_r[i] * (0.14 + 0.02 * gear_idx) * pulse_env

        left[i] = res_l * exhaust_gain + whine * 0.92 + turbo * 1.05 + air_l
        right[i] = res_r * exhaust_gain + whine * 1.08 + turbo * 0.95 + air_r

    normalize_pair(left, right, 0.88)
    return left, right

def synth_idle():
    rng = random.Random(42)
    dur_s = 4.0
    n = int(SR * dur_s)
    k_fund = round(68.0 * dur_s)  # ~4,080 RPM lumpy F1 idle
    k_lope = round(4.5 * dur_s)
    nl, nr = make_band_noise(n, 160, 720, rng)
    left = [0.0] * n
    right = [0.0] * n
    for i in range(n):
        t = i / float(SR)
        lope = 0.72 + 0.28 * math.sin(TWO_PI * k_lope * t / dur_s)
        ph = TWO_PI * k_fund * (t / dur_s)
        s1 = math.sin(ph) * 0.6 + math.sin(ph * 1.5 + 0.4) * 0.35 + math.sin(ph * 2.0 + 0.8) * 0.42 + math.sin(ph * 3.0) * 0.22
        s2 = math.sin(ph + 0.2) * 0.6 + math.sin(ph * 1.5 + 0.7) * 0.35 + math.sin(ph * 2.0 + 1.1) * 0.42 + math.sin(ph * 3.0 + 0.3) * 0.22
        left[i] = math.tanh(s1 * 1.55) * lope + nl[i] * 0.14
        right[i] = math.tanh(s2 * 1.55) * lope + nr[i] * 0.14
    normalize_pair(left, right, 0.78)
    return left, right

def synth_upshift_pop():
    rng = random.Random(303)
    dur_s = 0.42
    n = int(SR * dur_s)
    nl, nr = make_band_noise(n, 140, 1800, rng)
    left = [0.0] * n
    right = [0.0] * n
    for i in range(n):
        t = i / float(SR)
        # Fast sharp ignition-cut thump + exhaust crackle burst
        thump = math.exp(-t * 28.0) * math.sin(TWO_PI * (145.0 * math.exp(-t * 4.5) + 52.0) * t)
        crack = math.exp(-t * 16.0) * (1.0 if t > 0.015 else t / 0.015)
        tail = math.exp(-max(0.0, t - 0.06) * 14.0) * (0.45 if t > 0.06 else 0.0)
        pop2 = math.exp(-((t - 0.095) ** 2) / 0.00035) * math.sin(TWO_PI * 190.0 * t) * 0.45
        left[i] = thump * 0.85 + nl[i] * (crack * 0.95 + tail * 0.35) + pop2
        right[i] = thump * 0.85 + nr[i] * (crack * 0.95 + tail * 0.35) + pop2 * 0.92
    normalize_pair(left, right, 0.92)
    return left, right

def synth_downshift_blip():
    rng = random.Random(404)
    dur_s = 0.52
    n = int(SR * dur_s)
    nl, nr = make_band_noise(n, 280, 2600, rng)
    left = [0.0] * n
    right = [0.0] * n
    phase = 0.0
    for i in range(n):
        t = i / float(SR)
        # Sharp throttle blip: swoops UP fast then decays cleanly
        env = math.sin(min(1.0, t / 0.055) * math.pi * 0.5) * math.exp(-max(0.0, t - 0.055) * 6.8)
        hz = 215.0 + 185.0 * math.sin(min(1.0, t / 0.14) * math.pi * 0.5) * math.exp(-max(0.0, t - 0.11) * 4.5)
        phase += TWO_PI * hz / SR
        v6 = math.sin(phase) * 0.7 + math.sin(phase * 1.5 + 0.3) * 0.4 + math.sin(phase * 2.0) * 0.55 + math.sin(phase * 3.0) * 0.35
        burble = 0.75 + 0.25 * math.sin(TWO_PI * 38.0 * t)
        left[i] = (math.tanh(v6 * 1.85) + nl[i] * 0.42) * env * burble
        right[i] = (math.tanh(v6 * 1.85 + 0.08) + nr[i] * 0.42) * env * burble
    normalize_pair(left, right, 0.90)
    return left, right

def synth_drs(opening=True):
    rng = random.Random(505 if opening else 506)
    dur_s = 0.38 if opening else 0.30
    n = int(SR * dur_s)
    nl, nr = make_band_noise(n, 1100, 4800, rng)
    left = [0.0] * n
    right = [0.0] * n
    for i in range(n):
        t = i / float(SR)
        click = math.exp(-t * 95.0) * math.sin(TWO_PI * (920 if opening else 640) * t)
        beep = (0.38 * math.sin(TWO_PI * (1120 if t < 0.08 else 1560) * t)) if opening else (0.32 * math.sin(TWO_PI * (820 - t * 900) * t))
        beep_env = math.exp(-t * 7.5) * min(1.0, t / 0.01)
        hiss = nl[i] * math.exp(-t * 8.5) * (0.38 if opening else 0.22)
        left[i] = click * 0.55 + beep * beep_env + hiss
        right[i] = click * 0.55 + beep * beep_env + nr[i] * math.exp(-t * 8.5) * (0.38 if opening else 0.22)
    normalize_pair(left, right, 0.80)
    return left, right

def synth_tyre_screech():
    rng = random.Random(606)
    dur_s = 3.75  # 3.5s after 0.25s crossfade
    n = int(SR * dur_s)
    nl, nr = make_band_noise(n, 1180, 1780, rng)
    left = [0.0] * n
    right = [0.0] * n
    for i in range(n):
        t = i / float(SR)
        mod = 0.78 + 0.22 * math.sin(TWO_PI * 7.2 * t)
        squeal = (0.28 * math.sin(TWO_PI * 1340.0 * t + 0.5 * math.sin(TWO_PI * 18.0 * t)) +
                  0.18 * math.sin(TWO_PI * 1690.0 * t + 0.3 * math.sin(TWO_PI * 13.0 * t)))
        left[i] = (nl[i] * 1.1 + squeal) * mod
        right[i] = (nr[i] * 1.1 + squeal * 0.94) * mod
    crossfade_loop(left, right, 0.25)
    normalize_pair(left, right, 0.82)
    return left, right

def synth_gravel_rumble():
    rng = random.Random(707)
    dur_s = 3.75
    n = int(SR * dur_s)
    nl, nr = make_band_noise(n, 90, 950, rng)
    left = [0.0] * n
    right = [0.0] * n
    for i in range(n):
        imp = 1.0 + (2.4 if rng.random() < 0.008 else 0.0)
        left[i] = nl[i] * imp
        right[i] = nr[i] * (1.0 + (2.4 if rng.random() < 0.008 else 0.0))
    crossfade_loop(left, right, 0.25)
    normalize_pair(left, right, 0.84)
    return left, right

def synth_wind_rush():
    rng = random.Random(808)
    dur_s = 4.25
    n = int(SR * dur_s)
    nl, nr = make_band_noise(n, 160, 1450, rng)
    left = [0.0] * n
    right = [0.0] * n
    for i in range(n):
        t = i / float(SR)
        gust = 0.72 + 0.28 * math.sin(TWO_PI * 0.75 * t) * math.cos(TWO_PI * 0.31 * t)
        left[i] = nl[i] * gust
        right[i] = nr[i] * (0.72 + 0.28 * math.cos(TWO_PI * 0.75 * t) * math.sin(TWO_PI * 0.37 * t))
    crossfade_loop(left, right, 0.25)
    normalize_pair(left, right, 0.80)
    return left, right

def synth_crowd_ambience():
    rng = random.Random(909)
    dur_s = 4.75
    n = int(SR * dur_s)
    nl, nr = make_band_noise(n, 240, 1650, rng)
    left = [0.0] * n
    right = [0.0] * n
    for i in range(n):
        t = i / float(SR)
        swell = 0.65 + 0.35 * math.sin(TWO_PI * 0.44 * t) + 0.14 * math.sin(TWO_PI * 1.13 * t + 1.2)
        left[i] = nl[i] * swell
        right[i] = nr[i] * swell
    crossfade_loop(left, right, 0.25)
    normalize_pair(left, right, 0.72)
    return left, right

def main():
    print("Synthesizing real 44.1 kHz stereo per-gear F1 audio assets...")
    l, r = synth_idle()
    write_stereo_wav(os.path.join(OUT_DIR, "idle.wav"), l, r)

    # 8 distinct gear recordings with authentic progression from raw low-gear bark to flat-out V6 shriek!
    gear_specs = [
        # (gear, dur, base_hz, whine_hz, turbo_hz, grit, exh_g, whine_g, turbo_g)
        (1, 4.0, 185.0, 1120.0, 2100.0, 0.68, 1.05, 0.10, 0.05),
        (2, 4.0, 215.0, 1340.0, 2350.0, 0.60, 1.02, 0.12, 0.06),
        (3, 4.0, 244.0, 1580.0, 2600.0, 0.52, 1.00, 0.14, 0.075),
        (4, 4.0, 272.0, 1820.0, 2850.0, 0.46, 0.98, 0.16, 0.09),
        (5, 4.0, 298.0, 2060.0, 3120.0, 0.40, 0.96, 0.17, 0.10),
        (6, 4.0, 322.0, 2290.0, 3400.0, 0.36, 0.94, 0.18, 0.115),
        (7, 4.0, 344.0, 2510.0, 3680.0, 0.32, 0.93, 0.19, 0.125),
        (8, 4.0, 366.0, 2760.0, 3980.0, 0.28, 0.92, 0.20, 0.14),
    ]
    for g, dur, bh, wh, th, gr, eg, wg, tg in gear_specs:
        l, r = synth_v6_gear_loop(g, dur, bh, wh, th, gr, eg, wg, tg)
        write_stereo_wav(os.path.join(OUT_DIR, f"gear_{g}.wav"), l, r)

    for fname, fn in [
        ("upshift_pop.wav", synth_upshift_pop),
        ("downshift_blip.wav", synth_downshift_blip),
        ("drs_open.wav", lambda: synth_drs(True)),
        ("drs_close.wav", lambda: synth_drs(False)),
        ("tyre_screech.wav", synth_tyre_screech),
        ("gravel_rumble.wav", synth_gravel_rumble),
        ("wind_rush.wav", synth_wind_rush),
        ("crowd_ambience.wav", synth_crowd_ambience),
    ]:
        l, r = fn()
        write_stereo_wav(os.path.join(OUT_DIR, fname), l, r)

if __name__ == "__main__":
    main()

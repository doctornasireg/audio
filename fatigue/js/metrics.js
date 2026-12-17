// ---------------------------------------------------------------------------
// metrics.js — pure measurement logic. No DOM, no camera, no MediaPipe.
// Feed it one reading per frame and it returns the whole snapshot:
// EAR, blink rate, closure time, PERCLOS, fatigue 0..100, focus 0..100.
// Keeping it pure means it can be tested with synthetic eye data.
// ---------------------------------------------------------------------------

import { CONFIG } from './config.js';

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

function pruneSamples(list, now, windowMs) {
  const cut = now - windowMs;
  let i = 0;
  while (i < list.length && list[i].t < cut) i++;
  if (i) list.splice(0, i);
}

function pruneTimes(list, now, windowMs) {
  const cut = now - windowMs;
  let i = 0;
  while (i < list.length && list[i] < cut) i++;
  if (i) list.splice(0, i);
}

export class FatigueMetrics {
  constructor(cfg = CONFIG) {
    this.cfg = cfg;
    this.baselineOpenEar = cfg.calibration.defaultOpenEar;
    this.manualThreshold = null;
    this.longClosureMs = cfg.limits.longClosureMs.value;
    this.reset();
  }

  /** Absolute EAR threshold used to call an eye "closed". */
  get closeThreshold() {
    if (this.manualThreshold != null) return this.manualThreshold;
    return clamp(this.baselineOpenEar * this.cfg.blink.closeRatio, 0.05, 0.35);
  }

  /** Calibrated open-eye baseline; clears any manual override. */
  setBaseline(ear) {
    const { minOpenEar, maxOpenEar } = this.cfg.calibration;
    this.baselineOpenEar = clamp(ear, minOpenEar, maxOpenEar);
    this.manualThreshold = null;
  }

  /** Manual override of the threshold, or null to go back to the baseline. */
  setManualThreshold(value) {
    this.manualThreshold = value == null ? null : clamp(value, 0.05, 0.35);
  }

  /** Clear counters but keep the calibrated baseline and the settings. */
  reset() {
    this.lastT = null;
    this.observedMs = 0; // time with a face in view, gates the weak signals
    this.samples = []; // {t, dt, closed} inside the PERCLOS window
    this.blinks = []; // blink timestamps
    this.longClosures = []; // long-closure event timestamps
    this.faceSamples = []; // {t, found} inside the gaze window
    this.gaze = []; // {t, x, y} iris centre, normalised
    this.closedSince = null;
    this.longFired = false;
    this.earSmooth = NaN;
    this.fatigue = 0;
  }

  /**
   * One reading.
   * @param {{ear:number|null, gaze:{x:number,y:number}|null, faceFound:boolean, t:number}} input
   *        t is a monotonically increasing timestamp in ms.
   */
  update({ ear, gaze = null, faceFound, t }) {
    const dt = this.lastT == null ? 0 : clamp(t - this.lastT, 0, 200);
    this.lastT = t;

    this.faceSamples.push({ t, found: !!faceFound });
    pruneSamples(this.faceSamples, t, this.cfg.focus.gazeWindowMs);

    let newLongClosure = false;

    if (faceFound && Number.isFinite(ear)) {
      this.observedMs += dt;
      // Light smoothing only: too much and short blinks disappear.
      this.earSmooth = Number.isFinite(this.earSmooth)
        ? this.earSmooth + (ear - this.earSmooth) * 0.5
        : ear;

      const closed = this.earSmooth < this.closeThreshold;

      if (closed) {
        if (this.closedSince == null) {
          this.closedSince = t;
          this.longFired = false;
        } else if (!this.longFired && t - this.closedSince >= this.longClosureMs) {
          this.longClosures.push(t);
          this.longFired = true;
          newLongClosure = true;
        }
      } else if (this.closedSince != null) {
        const duration = t - this.closedSince;
        if (
          duration >= this.cfg.blink.minDurationMs &&
          duration <= this.cfg.blink.maxDurationMs
        ) {
          this.blinks.push(this.closedSince);
        }
        this.closedSince = null;
        this.longFired = false;
      }

      this.samples.push({ t, dt, closed });
      pruneSamples(this.samples, t, this.cfg.blink.perclosWindowMs);
      pruneTimes(this.blinks, t, this.cfg.blink.rateWindowMs);
      pruneTimes(this.longClosures, t, this.cfg.fatigue.longClosures.windowMs);

      if (gaze) {
        this.gaze.push({ t, x: gaze.x, y: gaze.y });
        pruneSamples(this.gaze, t, this.cfg.focus.gazeWindowMs);
      }
    } else {
      // No face: let the windows age out by wall-clock time. We do not push
      // "eyes open" samples here, because the eyes were not observed at all.
      pruneSamples(this.samples, t, this.cfg.blink.perclosWindowMs);
      pruneTimes(this.blinks, t, this.cfg.blink.rateWindowMs);
      pruneTimes(this.longClosures, t, this.cfg.fatigue.longClosures.windowMs);
      this.closedSince = null;
      this.longFired = false;
    }

    return this.snapshot({ faceFound, t, dt, newLongClosure });
  }

  snapshot({ faceFound, t, dt, newLongClosure }) {
    const cfg = this.cfg;
    const f = cfg.fatigue;
    const w = f.weights;

    const perclos = this.perclos();
    const bpm = this.blinks.length; // blinks inside a 60 s window = per minute
    const closureMs = this.closedSince != null ? t - this.closedSince : 0;
    const presence = this.presenceRatio();
    const jitter = this.gazeJitter();

    const cPerclos = clamp(
      (perclos - f.perclos.low) / (f.perclos.high - f.perclos.low),
      0,
      1
    );

    let cBlink = 0;
    if (bpm > f.blinkRate.strained) {
      cBlink = clamp((bpm - f.blinkRate.strained) / f.blinkRate.strainedSpan, 0, 1);
    } else if (bpm < f.blinkRate.drowsy && this.observedMs >= f.lowBlinkAfterMs) {
      cBlink =
        clamp((f.blinkRate.drowsy - bpm) / f.blinkRate.drowsy, 0, 1) * f.lowBlinkWeight;
    }

    const cLong = clamp(this.longClosures.length / f.longClosures.full, 0, 1);

    const cEarDrop = Number.isFinite(this.earSmooth)
      ? clamp(
          (this.baselineOpenEar - this.earSmooth) /
            this.baselineOpenEar /
            f.earDrop.full,
          0,
          1
        )
      : 0;

    const raw =
      w.perclos * cPerclos +
      w.blinkRate * cBlink +
      w.longClosures * cLong +
      w.earDrop * cEarDrop;

    // Time-based smoothing: the index drifts, it never jumps. It holds while
    // no face is in view, because there is no new evidence either way.
    if (dt > 0 && faceFound) {
      const alpha = 1 - Math.pow(0.5, dt / f.smoothing.halfLifeMs);
      this.fatigue += (raw * 100 - this.fatigue) * alpha;
    }

    const jitterNorm = clamp(jitter / cfg.focus.gazeJitterFull, 0, 1);
    const focus = clamp(
      100 -
        this.fatigue * cfg.focus.weightFatigue -
        (1 - presence) * 100 * cfg.focus.weightNoFace -
        jitterNorm * 100 * cfg.focus.weightGazeJitter,
      0,
      100
    );

    return {
      t,
      faceFound,
      ear: Number.isFinite(this.earSmooth) ? this.earSmooth : null,
      threshold: this.closeThreshold,
      baseline: this.baselineOpenEar,
      closed: this.closedSince != null,
      closureMs,
      longClosures: this.longClosures.length,
      newLongClosure,
      bpm,
      perclos,
      presence,
      gazeJitter: jitter,
      fatigue: Math.round(this.fatigue),
      focus: Math.round(focus),
      observedMs: this.observedMs,
      components: {
        perclos: cPerclos,
        blinkRate: cBlink,
        longClosures: cLong,
        earDrop: cEarDrop,
      },
    };
  }

  perclos() {
    let total = 0;
    let closed = 0;
    for (const s of this.samples) {
      total += s.dt;
      if (s.closed) closed += s.dt;
    }
    return total > 0 ? closed / total : 0;
  }

  presenceRatio() {
    if (!this.faceSamples.length) return 0;
    let found = 0;
    for (const s of this.faceSamples) if (s.found) found++;
    return found / this.faceSamples.length;
  }

  /** Combined horizontal + vertical stdev of the iris centre, normalised. */
  gazeJitter() {
    if (this.gaze.length < 5) return 0;
    let sx = 0;
    let sy = 0;
    for (const g of this.gaze) {
      sx += g.x;
      sy += g.y;
    }
    const mx = sx / this.gaze.length;
    const my = sy / this.gaze.length;
    let vx = 0;
    let vy = 0;
    for (const g of this.gaze) {
      vx += (g.x - mx) ** 2;
      vy += (g.y - my) ** 2;
    }
    return Math.hypot(
      Math.sqrt(vx / this.gaze.length),
      Math.sqrt(vy / this.gaze.length)
    );
  }
}

/** Eye Aspect Ratio for one eye from six landmark points. */
export function eyeAspectRatio(points) {
  const [p1, p2, p3, p4, p5, p6] = points;
  const d = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const vertical = d(p2, p6) + d(p3, p5);
  const horizontal = d(p1, p4);
  return horizontal === 0 ? 0 : vertical / (2 * horizontal);
}

export { clamp };

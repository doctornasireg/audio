// ---------------------------------------------------------------------------
// landmarker.js — MediaPipe Face Landmarker wrapper.
// Loads the model once, tries the GPU delegate first and falls back to CPU.
// The model files come from a CDN on first load; after that the browser
// caches them. No image data is ever uploaded: the model runs in the page.
// ---------------------------------------------------------------------------

import { CONFIG } from './config.js';

export class LandmarkerError extends Error {
  constructor(message, cause) {
    super(message);
    this.name = 'LandmarkerError';
    this.cause = cause;
  }
}

export class EyeLandmarker {
  constructor(cfg = CONFIG) {
    this.cfg = cfg;
    this.landmarker = null;
    this.delegate = null;
    this.loading = null;
    this.lastTimestamp = -1;
  }

  get ready() {
    return !!this.landmarker;
  }

  /**
   * Load the model. Safe to call repeatedly: the first call does the work.
   * @param {(text: string) => void} [onProgress]
   */
  async init(onProgress = () => {}) {
    if (this.landmarker) return this;
    if (this.loading) return this.loading;

    const mp = this.cfg.mediapipe;
    this.loading = (async () => {
      onProgress('جاري تحميل مكتبة التتبع…');
      let vision;
      let FaceLandmarker;
      let FilesetResolver;
      try {
        const mod = await import(`${mp.cdn}@${mp.version}/+esm`);
        FaceLandmarker = mod.FaceLandmarker;
        FilesetResolver = mod.FilesetResolver;
      } catch (err) {
        this.loading = null;
        throw new LandmarkerError(
          'تعذّر تحميل مكتبة MediaPipe. تأكد من وجود إنترنت، ثم أعد المحاولة.',
          err
        );
      }

      vision = await FilesetResolver.forVisionTasks(`${mp.cdn}@${mp.version}/wasm`);

      let lastError = null;
      for (const delegate of mp.delegates) {
        onProgress(`جاري تجهيز النموذج (${delegate})…`);
        try {
          this.landmarker = await FaceLandmarker.createFromOptions(vision, {
            baseOptions: { modelAssetPath: mp.modelUrl, delegate },
            runningMode: 'VIDEO',
            numFaces: mp.numFaces,
          });
          this.delegate = delegate;
          this.lastTimestamp = -1;
          onProgress('النموذج جاهز');
          return this;
        } catch (err) {
          lastError = err;
          this.landmarker = null;
        }
      }

      this.loading = null;
      throw new LandmarkerError(
        'تعذّر تشغيل نموذج تتبع الوجه على الجهاز. أعد تحميل الصفحة، ولو تكرر جرّب متصفح تاني.',
        lastError
      );
    })();

    return this.loading;
  }

  /**
   * Detect landmarks in the current video frame.
   * @returns {{faceFound: boolean, landmarks: Array<{x:number,y:number,z?:number}>|null}}
   */
  detect(video, timestampMs) {
    if (!this.landmarker) return { faceFound: false, landmarks: null };
    // MediaPipe needs strictly increasing timestamps.
    const ts = Math.max(Math.floor(timestampMs), this.lastTimestamp + 1);
    this.lastTimestamp = ts;
    try {
      const result = this.landmarker.detectForVideo(video, ts);
      const landmarks = result && result.faceLandmarks && result.faceLandmarks[0];
      return { faceFound: !!landmarks, landmarks: landmarks || null };
    } catch (err) {
      return { faceFound: false, landmarks: null, error: err };
    }
  }

  close() {
    if (this.landmarker && this.landmarker.close) {
      try {
        this.landmarker.close();
      } catch (_) {
        /* ignore */
      }
    }
    this.landmarker = null;
    this.loading = null;
  }
}

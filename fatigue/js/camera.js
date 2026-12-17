// ---------------------------------------------------------------------------
// camera.js — front-camera access with readable, mapped failures.
// Everything here stays on the device; no frame ever leaves the browser.
// ---------------------------------------------------------------------------

import { CONFIG } from './config.js';

/** An error we can show to a person, with a machine-readable code. */
export class CameraError extends Error {
  constructor(code, message) {
    super(message);
    this.name = 'CameraError';
    this.code = code;
  }
}

const MESSAGES = {
  insecure:
    'المتصفح لا يسمح بالكاميرا على رابط غير آمن. افتح الصفحة عبر HTTPS (الرابط المنشور يبدأ بـ https).',
  unsupported:
    'المتصفح ده لا يدعم الوصول للكاميرا. جرّب Chrome على أندرويد أو Safari على آيفون (iOS 13 أو أحدث).',
  denied:
    'تم رفض صلاحية الكاميرا. من إعدادات المتصفح: اسمح بالكاميرا لهذا الموقع، ثم اضغط «تشغيل الكاميرا» تاني.',
  notfound: 'لم يتم العثور على كاميرا على الجهاز.',
  busy: 'الكاميرا مشغولة بتطبيق تاني. اقفل التطبيق التاني وجرّب تاني.',
  constraint: 'الكاميرا لا تدعم الدقة المطلوبة. جرّب إغلاق التطبيقات التانية أو جهاز تاني.',
  unknown: 'تعذّر تشغيل الكاميرا. اقفل الصفحة وافتحها تاني، ولو المشكلة مستمرة جرّب متصفح تاني.',
};

function mapError(err) {
  if (err instanceof CameraError) return err;
  const name = err && err.name;
  if (name === 'NotAllowedError' || name === 'SecurityError') {
    return new CameraError('denied', MESSAGES.denied);
  }
  if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
    return new CameraError('notfound', MESSAGES.notfound);
  }
  if (name === 'NotReadableError' || name === 'TrackStartError') {
    return new CameraError('busy', MESSAGES.busy);
  }
  if (name === 'OverconstrainedError' || name === 'ConstraintNotSatisfiedError') {
    return new CameraError('constraint', MESSAGES.constraint);
  }
  return new CameraError('unknown', MESSAGES.unknown);
}

export class Camera {
  constructor(video, cfg = CONFIG) {
    this.video = video;
    this.cfg = cfg;
    this.stream = null;
  }

  get active() {
    return !!this.stream;
  }

  async start() {
    if (!window.isSecureContext) throw new CameraError('insecure', MESSAGES.insecure);
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      throw new CameraError('unsupported', MESSAGES.unsupported);
    }

    const { facingMode, width, height } = this.cfg.camera;
    const constraints = {
      audio: false,
      video: { facingMode, width: { ideal: width }, height: { ideal: height } },
    };

    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia(constraints);
    } catch (err) {
      // A phone that refuses the ideal size may still open with no size hint.
      if (err && (err.name === 'OverconstrainedError' || err.name === 'ConstraintNotSatisfiedError')) {
        try {
          stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: true });
        } catch (err2) {
          throw mapError(err2);
        }
      } else {
        throw mapError(err);
      }
    }

    this.stream = stream;
    this.video.srcObject = stream;
    this.video.setAttribute('playsinline', '');
    this.video.muted = true;
    try {
      await this.video.play();
    } catch (err) {
      // Autoplay can be refused until a gesture; the caller retries on click.
      throw mapError(err);
    }

    // Wait until the first frame has real dimensions.
    if (!this.video.videoWidth) {
      await new Promise((resolve) => {
        const done = () => {
          this.video.removeEventListener('loadedmetadata', done);
          resolve();
        };
        this.video.addEventListener('loadedmetadata', done);
        setTimeout(done, 2000);
      });
    }

    return { width: this.video.videoWidth, height: this.video.videoHeight };
  }

  stop() {
    if (this.stream) {
      for (const track of this.stream.getTracks()) track.stop();
      this.stream = null;
    }
    if (this.video) {
      this.video.srcObject = null;
    }
  }
}

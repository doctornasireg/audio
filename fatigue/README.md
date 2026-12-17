# مؤشر الإرهاق الذهني والتركيز — بروتوتايب

Prototype that estimates a **mental-fatigue index** and a **focus index** from the
front camera, live, entirely on the device. No frame, image or landmark ever
leaves the browser: MediaPipe runs in the page.

- Live page: <https://doctornasireg.github.io/audio/fatigue/>
- Works on Android Chrome and iOS Safari 13+. The camera needs HTTPS (GitHub
  Pages gives that) and a user tap to start.

## What it measures

| Reading | How |
| --- | --- |
| **EAR** (eye aspect ratio) | Vertical lid distance ÷ horizontal eye width, averaged over both eyes, from MediaPipe Face Landmarker (478 points). |
| **Blinks / minute** | A closure lasting 60–600 ms counts as a blink; the rate is the count inside a rolling 60 s window. |
| **Long eye closure** | The current continuous closure time, plus a count of closures over the alert threshold inside a rolling window. |
| **PERCLOS** | Share of the last 60 s spent with the eyes closed — the standard drowsiness measure. |
| **Fatigue 0–100** | Weighted mix of PERCLOS (35%), blink-rate deviation (25%), long closures (25%) and EAR drop below the calibrated baseline (15%), smoothed over time. |
| **Focus 0–100** | Derived: fatigue, how much of the recent window had a visible face, and how steady the gaze (iris) stayed. |

Everything above is an **estimate from a webcam**, not a medical measurement.
Lighting, glasses, distance and head angle all move the numbers.

## Structure

```
fatigue/
  index.html              markup only (Arabic, RTL)
  styles.css              layout and theme
  manifest.webmanifest    PWA manifest
  sw.js                   app-shell cache (CDN/model stay on the network)
  js/config.js            ALL tunable numbers and weights
  js/camera.js            getUserMedia + readable error mapping
  js/landmarker.js        MediaPipe wrapper (GPU, then CPU fallback)
  js/metrics.js           pure measurement logic — no DOM, unit-testable
  js/ui.js                all DOM reads/writes
  js/app.js               wiring: camera + landmarker + metrics + ui
```

`js/metrics.js` has no browser dependency, so it can be exercised in Node with
synthetic eye data (feed `update({ ear, gaze, faceFound, t })` and read the
snapshot).

## Tuning

Open `js/config.js`. The numbers you will actually want:

- `blink.closeRatio` (default `0.70`) — a closed eye is `openEyeBaseline × this`.
- `blink.longClosureMs` (default `1500`) — also adjustable from the UI.
- `fatigue.weights` — the four components must sum to 1.0.
- `fatigue.smoothing.halfLifeMs` — how fast the index moves.
- `limits.alertFatigue.value` — the alert level (also in the UI).

The calibration step measures the user's own open-eye EAR for ~6 s and sets
their threshold from it; the settings panel then allows a manual override.

## Deploy

The site is a static folder served by GitHub Pages from `main` of
`doctornasireg/audio`. To update: commit the changed files under `fatigue/` and
push. Nothing is built, so there is no build step to run.

## Limits and known gaps

- Tested in a desktop browser at phone width: layout, model load, error paths.
  Not yet tested with a real phone camera and a real face.
- iOS asks for motion/camera permission per site; the camera prompt appears on
  the first tap of «تشغيل الكاميرا».
- The model and the MediaPipe runtime come from public CDNs, so the very first
  open needs internet. After that the shell is cached; the model is cached by
  the browser.
- A single face is tracked. In a dark room the landmarks get noisy, which is
  why the page warns about low light instead of reporting numbers.

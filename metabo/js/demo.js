// وضع المحاكاة: بيولّد قراءات شبيهة بالجهاز الحقيقي كل ثانية.
// الهدف إن الشكل والمنطق يتجربوا كامل من غير ESP32.

import { CONFIG } from './config.js';

export class DemoSource extends EventTarget {
  constructor() {
    super();
    this.timer = null;
    this.startedAt = 0;
    this.t = 0;
    this.running = false;
  }

  _emit(type, detail) {
    this.dispatchEvent(new CustomEvent(type, { detail }));
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.startedAt = Date.now();
    this.t = 0;
    this.tick();
    this.timer = setInterval(() => this.tick(), CONFIG.demo.tickMs);
  }

  stop() {
    this.running = false;
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
  }

  // جلسة جديدة = منحنى جديد من الأول، عشان تشوف الاستجابة بتبدأ منين
  reset() {
    this.startedAt = Date.now();
    this.t = 0;
  }

  // منحنى استجابة بعد الوجبة: الغاز بينزل تدريجياً، الحرارة تعلى شوية،
  // الرطوبة بتتنفس مع النفس. نفس شكل البيانات الحقيقية.
  tick() {
    this.t += CONFIG.demo.tickMs / 1000;
    const t = this.t;

    const ramp = 1 - Math.exp(-t / 180);            // الاستجابة بتظهر في أول 3-6 دقايق
    const drift = Math.sin(t / 300) * 0.02;         // انحراف بطيء للحساس
    const noise = (Math.random() - 0.5) * 0.03;

    const gas = CONFIG.demo.gasKOhm * (1 - 0.28 * ramp + drift + noise);
    const temp = CONFIG.demo.tempC + 0.7 * ramp + (Math.random() - 0.5) * 0.06;
    const hum = CONFIG.demo.humPct + 1.1 * Math.sin(t / 38) + 1.6 * ramp + (Math.random() - 0.5) * 0.5;

    this._emit('reading', {
      temp: +temp.toFixed(1),
      hum: +Math.min(99, Math.max(1, hum)).toFixed(1),
      gas: +Math.max(1, gas).toFixed(2),
      t: Date.now()
    });
  }
}

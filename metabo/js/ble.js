// الاتصال بالجهاز عبر Web Bluetooth.
// بيطلّع أحداث: status / reading / rejected / device

import { CONFIG } from './config.js';
import { splitFrames, parseReading } from './metrics.js';

export class BreathDevice extends EventTarget {
  constructor() {
    super();
    this.device = null;
    this.characteristic = null;
    this.state = 'idle';
    this.buffer = '';
    this.lastFrameAt = 0;
    this.rejectedFrames = 0;
    this.reconnectLeft = 0;
    this.reconnectTimer = null;
    this._onValue = this._onValue.bind(this);
    this._onDisconnected = this._onDisconnected.bind(this);
  }

  get supported() {
    return typeof navigator !== 'undefined' && !!navigator.bluetooth;
  }

  _emit(type, detail) {
    this.dispatchEvent(new CustomEvent(type, { detail }));
  }

  _setState(state, detail = {}) {
    this.state = state;
    this._emit('status', { state, ...detail });
  }

  async connect() {
    if (!this.supported) {
      this._setState('unsupported', {
        message: 'المتصفح ده مش بيدعم Web Bluetooth. على الآيفون استخدم الوضع التجريبي.'
      });
      return false;
    }
    this._setState('connecting');
    try {
      const device = await navigator.bluetooth.requestDevice({
        filters: [
          { namePrefix: CONFIG.ble.namePrefix },
          { services: [CONFIG.ble.serviceUuid] }
        ],
        optionalServices: [CONFIG.ble.serviceUuid]
      });
      this.device = device;
      device.addEventListener('gattserverdisconnected', this._onDisconnected);
      this._emit('device', { name: device.name || 'جهاز من غير اسم' });
      await this._attach();
      return true;
    } catch (err) {
      this._failWith(err);
      return false;
    }
  }

  async _attach() {
    const server = await this.device.gatt.connect();
    const service = await server.getPrimaryService(CONFIG.ble.serviceUuid);
    const ch = await service.getCharacteristic(CONFIG.ble.characteristicUuid);
    this.characteristic = ch;
    ch.addEventListener('characteristicvaluechanged', this._onValue);
    await ch.startNotifications();
    this.reconnectLeft = CONFIG.ble.reconnectAttempts;
    this._setState('connected', { name: this.device.name || 'الجهاز' });
  }

  _failWith(err) {
    const name = (err && err.name) || 'Error';
    if (name === 'NotFoundError') {
      this._setState('idle', { message: 'مفيش جهاز اتختار من القايمة.' });
    } else if (name === 'SecurityError' || name === 'NotAllowedError') {
      this._setState('denied', {
        message: 'المتصفح رفض الوصول للبلوتوث. لازم تفتح الصفحة على HTTPS وتسمح بالبلوتوث والموقع.'
      });
    } else if (name === 'NetworkError') {
      this._setState('error', { message: 'الجهاز مش راضي يتوصل. قرّب منه وشغّله تاني.' });
    } else {
      this._setState('error', { message: 'فشل الاتصال: ' + (err.message || name) });
    }
  }

  _onValue(event) {
    const value = event.target.value;
    const text = new TextDecoder('utf-8').decode(value);
    this.buffer += text;

    const { frames, rest } = splitFrames(this.buffer);
    this.buffer = rest;

    for (const frame of frames) {
      const result = parseReading(frame);
      if (result.reading) {
        this.lastFrameAt = result.reading.t;
        this._emit('reading', result.reading);
      } else {
        this.rejectedFrames++;
        this._emit('rejected', { reason: result.error, frame });
      }
    }
  }

  _onDisconnected() {
    this.characteristic = null;
    if (this.reconnectLeft > 0) {
      this._setState('reconnecting', { attemptsLeft: this.reconnectLeft });
      this.reconnectTimer = setTimeout(() => this._reconnect(), CONFIG.ble.reconnectDelayMs);
    } else {
      this._setState('disconnected', {
        message: 'انقطع الاتصال بالجهاز. الجلسة اللي بتتسجل مكملة، واضغط «اتصل بالجهاز» تاني.'
      });
    }
  }

  async _reconnect() {
    this.reconnectLeft--;
    try {
      await this._attach();
    } catch (err) {
      if (this.reconnectLeft > 0) {
        this._setState('reconnecting', { attemptsLeft: this.reconnectLeft });
        this.reconnectTimer = setTimeout(() => this._reconnect(), CONFIG.ble.reconnectDelayMs);
      } else {
        this._setState('disconnected', {
          message: 'محاولات إعادة الاتصال خلصت. اضغط «اتصل بالجهاز» لما يكون جاهز.'
        });
      }
    }
  }

  disconnect() {
    if (this.reconnectTimer) clearTimeout(this.reconnectTimer);
    this.reconnectTimer = null;
    this.reconnectLeft = 0;
    try {
      if (this.characteristic) {
        this.characteristic.removeEventListener('characteristicvaluechanged', this._onValue);
        this.characteristic.stopNotifications().catch(() => {});
      }
      if (this.device && this.device.gatt && this.device.gatt.connected) this.device.gatt.disconnect();
    } catch (e) {
      /* الجهاز سقط أصلاً */
    }
    this.characteristic = null;
    this.buffer = '';
    this._setState('idle');
  }
}

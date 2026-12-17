// التخزين المحلي: خط الأساس + سجل الجلسات. كله على الجهاز.

import { CONFIG } from './config.js';

const EMPTY = { baseline: null, sessions: [], settings: { series: { gas: true, temp: true, hum: true } } };

function read() {
  try {
    const raw = localStorage.getItem(CONFIG.storageKey);
    if (!raw) return { ...EMPTY };
    const data = JSON.parse(raw);
    return {
      baseline: data.baseline || null,
      sessions: Array.isArray(data.sessions) ? data.sessions : [],
      settings: Object.assign({}, EMPTY.settings, data.settings || {})
    };
  } catch (e) {
    return { ...EMPTY };
  }
}

function write(data) {
  try {
    localStorage.setItem(CONFIG.storageKey, JSON.stringify(data));
    return true;
  } catch (e) {
    return false; // التخزين ممتلئ أو ممنوع (تصفح خاص)
  }
}

export const store = {
  load: read,

  setBaseline(baseline) {
    const data = read();
    data.baseline = baseline;
    return write(data);
  },

  addSession(session) {
    const data = read();
    data.sessions.unshift(session);
    data.sessions = data.sessions.slice(0, CONFIG.session.historyLimit);
    return write(data);
  },

  deleteSession(id) {
    const data = read();
    data.sessions = data.sessions.filter(s => s.id !== id);
    return write(data);
  },

  clearSessions() {
    const data = read();
    data.sessions = [];
    return write(data);
  },

  saveSettings(settings) {
    const data = read();
    data.settings = Object.assign({}, data.settings, settings);
    return write(data);
  }
};

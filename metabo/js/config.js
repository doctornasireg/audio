// كل الأرقام اللي ممكن تحتاج تغيّرها في مكان واحد.
// أي حد عايز يعدّل حساسية المؤشر أو يعايرة، بيبدأ من هنا.

export const CONFIG = {
  version: 1,

  ble: {
    serviceUuid: '4fafc201-1fb5-459e-8fcc-c5c9c331914b',
    characteristicUuid: 'beb5483e-36e1-4688-b7f5-ea07361b26a8',
    namePrefix: 'MetaboBreath',
    reconnectAttempts: 5,
    reconnectDelayMs: 2500,
    staleAfterMs: 15000,      // متصل بس مفيش قراءات
    maxSilenceKeepMs: 120000  // أقصى فرق مسموح بين قراءتين قبل ما نعتبره انقطاع
  },

  // حدود معقولة لحساس BME680 — أي قراءة برّاها بترفض كإطار تالف
  ranges: {
    temp: [-20, 60],
    hum: [0, 100],
    gas: [0, 10000]
  },

  index: {
    weights: { gasDrop: 0.45, gasSlope: 0.25, variability: 0.15, climate: 0.15 },
    gasDropFullScalePct: 15,          // انخفاض 15% في مقاومة الغاز = 100
    gasSlopeFullScalePctPerMin: 1.5,  // ميل 1.5% في الدقيقة = 100
    variabilityFullScaleCv: 0.12,     // معامل اختلاف 12% = 100
    tempFullScaleC: 2,
    humFullScalePct: 10,
    windowSeconds: 120,               // المؤشر بيتحسب على آخر دقيقتين
    bands: [
      { max: 33, key: 'stable', label: 'استجابة مستقرة', color: '#48b07a' },
      { max: 66, key: 'moderate', label: 'استجابة متوسطة', color: '#e0a33a' },
      { max: 100, key: 'elevated', label: 'استجابة مرتفعة', color: '#e06666' }
    ]
  },

  baseline: {
    minSamples: 30,        // 30 ثانية على الأقل
    windowSeconds: 180     // آخر 3 دقائق
  },

  session: {
    minSamplesForIndex: 20,
    storageSamplesMax: 150,
    historyLimit: 30
  },

  demo: {
    tickMs: 1000,
    gasKOhm: 48,
    tempC: 27.4,
    humPct: 55
  },

  storageKey: 'metabo.v1'
};

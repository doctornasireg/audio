// مخطط — لم يُبنَ ولم يُجرَّب. نفس حساب المؤشر اللي في js/metrics.js.
// لو عدّلت الحدود هنا، عدّلها في js/config.js كمان عشان النسختين يفضلوا متطابقين.

import 'dart:math' as math;

class MetaboConfig {
  static const serviceUuid = '4fafc201-1fb5-459e-8fcc-c5c9c331914b';
  static const characteristicUuid = 'beb5483e-36e1-4688-b7f5-ea07361b26a8';
  static const deviceNamePrefix = 'MetaboBreath';

  static const gasDropFullScalePct = 15.0;
  static const gasSlopeFullScalePctPerMin = 1.5;
  static const variabilityFullScaleCv = 0.12;
  static const tempFullScaleC = 2.0;
  static const humFullScalePct = 10.0;

  static const wGasDrop = 0.45;
  static const wGasSlope = 0.25;
  static const wVariability = 0.15;
  static const wClimate = 0.15;

  static const windowSeconds = 120;
  static const minSamplesForIndex = 20;
}

class Reading {
  final double temp;
  final double hum;
  final double gas;
  final DateTime t;
  Reading(this.temp, this.hum, this.gas, this.t);
}

class Baseline {
  final double gas;
  final double temp;
  final double hum;
  final DateTime takenAt;
  Baseline(this.gas, this.temp, this.hum, this.takenAt);
}

class IndexResult {
  final bool available;
  final int score;
  final String band;
  final Map<String, double> parts;
  IndexResult(this.available, this.score, this.band, this.parts);
}

double _mean(List<double> v) => v.isEmpty ? 0 : v.reduce((a, b) => a + b) / v.length;

double _stdev(List<double> v) {
  if (v.length < 2) return 0;
  final m = _mean(v);
  final s = v.map((x) => (x - m) * (x - m)).reduce((a, b) => a + b);
  return math.sqrt(s / (v.length - 1));
}

double _slopePerMinute(List<Reading> s, double Function(Reading) f) {
  if (s.length < 3) return 0;
  final t0 = s.first.t.millisecondsSinceEpoch;
  final xs = s.map((r) => (r.t.millisecondsSinceEpoch - t0) / 60000.0).toList();
  final ys = s.map(f).toList();
  final mx = _mean(xs);
  final my = _mean(ys);
  var num = 0.0, den = 0.0;
  for (var i = 0; i < s.length; i++) {
    num += (xs[i] - mx) * (ys[i] - my);
    den += (xs[i] - mx) * (xs[i] - mx);
  }
  return den == 0 ? 0 : num / den;
}

double _clamp(double v, [double lo = 0, double hi = 100]) => v < lo ? lo : (v > hi ? hi : v);

IndexResult computeIndex(List<Reading> samples, Baseline? baseline) {
  if (baseline == null || baseline.gas <= 0) {
    return IndexResult(false, 0, 'مفيش خط أساس', {});
  }
  final win = samples.length > MetaboConfig.windowSeconds
      ? samples.sublist(samples.length - MetaboConfig.windowSeconds)
      : samples;
  if (win.length < MetaboConfig.minSamplesForIndex) {
    return IndexResult(false, 0, 'قراءات مش كفاية', {});
  }

  final gasMean = _mean(win.map((r) => r.gas).toList());
  final dropPct = (baseline.gas - gasMean) / baseline.gas * 100;
  final slopePct = -_slopePerMinute(win, (r) => r.gas) / baseline.gas * 100;
  final cv = gasMean > 0 ? _stdev(win.map((r) => r.gas).toList()) / gasMean : 0.0;
  final tempDelta = (_mean(win.map((r) => r.temp).toList()) - baseline.temp).abs();
  final humDelta = (_mean(win.map((r) => r.hum).toList()) - baseline.hum).abs();

  final parts = <String, double>{
    'gasDrop': _clamp(dropPct / MetaboConfig.gasDropFullScalePct * 100),
    'gasSlope': _clamp(slopePct / MetaboConfig.gasSlopeFullScalePctPerMin * 100),
    'variability': _clamp(cv / MetaboConfig.variabilityFullScaleCv * 100),
    'climate': _clamp((tempDelta / MetaboConfig.tempFullScaleC * 100 +
            humDelta / MetaboConfig.humFullScalePct * 100) /
        2),
  };

  final score = _clamp(parts['gasDrop']! * MetaboConfig.wGasDrop +
      parts['gasSlope']! * MetaboConfig.wGasSlope +
      parts['variability']! * MetaboConfig.wVariability +
      parts['climate']! * MetaboConfig.wClimate);

  final band = score <= 33 ? 'استجابة مستقرة' : (score <= 66 ? 'استجابة متوسطة' : 'استجابة مرتفعة');
  return IndexResult(true, score.round(), band, parts);
}

// مخطط — لم يُبنَ ولم يُجرَّب. الشاشة الرئيسية: اتصال، جلسة، مؤشر، سجل.
// الشكل النهائي المفروض يطابق الويب؛ ده هيكل أدنى عشان البداية تبقى سهلة.

import 'package:flutter/material.dart';
import 'breath_service.dart';
import 'metrics.dart';

void main() => runApp(const MetaboApp());

class MetaboApp extends StatelessWidget {
  const MetaboApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'مؤشر الاستجابة بعد الوجبة',
      theme: ThemeData.dark(useMaterial3: true),
      builder: (context, child) => Directionality(textDirection: TextDirection.rtl, child: child!),
      home: const HomePage(),
    );
  }
}

class HomePage extends StatefulWidget {
  const HomePage({super.key});
  @override
  State<HomePage> createState() => _HomePageState();
}

class _HomePageState extends State<HomePage> {
  final _service = BreathService();
  final List<Reading> _session = [];
  Baseline? _baseline;
  String _status = 'غير متصل';
  bool _recording = false;
  IndexResult? _index;

  @override
  void initState() {
    super.initState();
    _service.status.listen((s) => setState(() => _status = s));
    _service.readings.listen((r) {
      setState(() {
        if (_recording) _session.add(r);
        if (_session.isNotEmpty) _index = computeIndex(_session, _baseline);
      });
    });
  }

  @override
  void dispose() {
    _service.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final score = _index?.available == true ? '${_index!.score}' : '—';
    return Scaffold(
      appBar: AppBar(title: const Text('مؤشر الاستجابة بعد الوجبة'), actions: [
        Padding(
          padding: const EdgeInsets.all(12),
          child: Center(child: Text(_status, style: const TextStyle(fontSize: 12))),
        ),
      ]),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          Card(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                children: [
                  Text(score, style: const TextStyle(fontSize: 48, fontWeight: FontWeight.bold)),
                  Text(_index?.band ?? 'لسه مفيش مؤشر'),
                  const SizedBox(height: 8),
                  const Text(
                    'مؤشر استرشادي تجريبي — مش تشخيص طبي',
                    style: TextStyle(fontSize: 11),
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(height: 12),
          Row(
            children: [
              Expanded(
                child: FilledButton(
                  onPressed: _service.connect,
                  child: const Text('اتصل بالجهاز'),
                ),
              ),
              const SizedBox(width: 8),
              Expanded(
                child: OutlinedButton(
                  onPressed: () => setState(() {
                    _recording = !_recording;
                    if (_recording) _session.clear();
                  }),
                  child: Text(_recording ? 'إيقاف وحفظ' : 'ابدأ قياس'),
                ),
              ),
            ],
          ),
          const SizedBox(height: 12),
          Card(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text('قراءات الجلسة: ${_session.length}'),
                  const SizedBox(height: 6),
                  Text(
                    _session.isEmpty
                        ? 'مفيش قراءات'
                        : 'آخر قراءة: ${_session.last.gas.toStringAsFixed(1)} kΩ · '
                            '${_session.last.temp.toStringAsFixed(1)}° · '
                            '${_session.last.hum.toStringAsFixed(0)}%',
                  ),
                  const SizedBox(height: 6),
                  // الرسم: fl_chart، خط للغاز وخطين للحرارة والرطوبة على مقياسين.
                  const Text('الرسم والسجل: نفس منطق الويب في js/chart.js وjs/store.js'),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}

// مخطط — لم يُبنَ ولم يُجرَّب. اتصال BLE + فك الرسايل، بنفس منطق js/ble.js.

import 'dart:async';
import 'dart:convert';
import 'package:flutter_blue_plus/flutter_blue_plus.dart';
import 'metrics.dart';

class BreathService {
  BluetoothDevice? _device;
  BluetoothCharacteristic? _char;
  final _buffer = StringBuffer();
  final _readings = StreamController<Reading>.broadcast();
  final _status = StreamController<String>.broadcast();

  Stream<Reading> get readings => _readings.stream;
  Stream<String> get status => _status.stream;

  Future<void> connect() async {
    if (!await FlutterBluePlus.isSupported) {
      _status.add('البلوتوث مش مدعوم على الجهاز ده.');
      return;
    }
    _status.add('بندور على الجهاز…');
    await FlutterBluePlus.startScan(
      withNames: [MetaboConfig.deviceNamePrefix + '_Device'],
      timeout: const Duration(seconds: 10),
    );

    final result = await FlutterBluePlus.scanResults.firstWhere(
      (r) => r.any((d) => d.device.platformName.startsWith(MetaboConfig.deviceNamePrefix)),
      orElse: () => <ScanResult>[],
    );
    if (result.isEmpty) {
      _status.add('مفيش جهاز ظهر. اتأكد إنه شغال وقريب.');
      return;
    }

    _device = result.first.device;
    await FlutterBluePlus.stopScan();
    _status.add('بتصل…');
    await _device!.connect();

    final services = await _device!.discoverServices();
    final service = services.firstWhere(
      (s) => s.uuid.toString().toLowerCase() == MetaboConfig.serviceUuid,
    );
    _char = service.characteristics.firstWhere(
      (c) => c.uuid.toString().toLowerCase() == MetaboConfig.characteristicUuid,
    );

    await _char!.setNotifyValue(true);
    _char!.onValueReceived.listen(_onChunk);
    _status.add('متصل');
  }

  void _onChunk(List<int> value) {
    _buffer.write(utf8.decode(value, allowMalformed: true));
    var text = _buffer.toString();

    // نفس فك الإطارات: أي كائن JSON مكتمل، والباقي يستنى
    var depth = 0, start = -1, consumedTo = 0;
    for (var i = 0; i < text.length; i++) {
      if (text[i] == '{') {
        if (depth == 0) start = i;
        depth++;
      } else if (text[i] == '}') {
        depth--;
        if (depth == 0 && start >= 0) {
          _parse(text.substring(start, i + 1));
          consumedTo = i + 1;
          start = -1;
        }
        if (depth < 0) depth = 0;
      }
    }
    if (consumedTo > 0) {
      _buffer.clear();
      _buffer.write(text.substring(consumedTo));
    }
    if (_buffer.length > 512) _buffer.clear();
  }

  void _parse(String frame) {
    try {
      final obj = jsonDecode(frame);
      final temp = (obj['temp'] as num).toDouble();
      final hum = (obj['hum'] as num).toDouble();
      final gas = (obj['gas'] as num).toDouble();
      if (temp < -20 || temp > 60 || hum < 0 || hum > 100 || gas < 0 || gas > 10000) return;
      _readings.add(Reading(temp, hum, gas, DateTime.now()));
    } catch (_) {
      // إطار تالف — بيتجاهل زي في الويب
    }
  }

  Future<void> disconnect() async {
    await _char?.setNotifyValue(false);
    await _device?.disconnect();
    _device = null;
    _char = null;
    _buffer.clear();
    _status.add('غير متصل');
  }

  void dispose() {
    _readings.close();
    _status.close();
  }
}

# هيكل تطبيق الموبايل (مخطط — مش مبني ولا متجرب)

التطبيق الشغال هو الويب في المجلد اللي فوق. المجلد ده هيكل جاهز للتطبيق الأصلي
اللي هيحتاجه الآيفون (Web Bluetooth مش موجود في Safari)، ولما نحتاج إشعارات
أو تسجيل في الخلفية.

**حالة الكود هنا:** مخطط مكتوب للمراجعة، **لم يُبنَ ولم يُجرَّب** على أي جهاز.
مفيش Flutter SDK ولا جهاز في بيئة الشغل دي. أي حد هيبدأ فيه لازم يعمل
`flutter pub get` ويجرب على جهاز حقيقي.

## ليه Flutter

- `flutter_blue_plus` بيشتغل على أندرويد وآيفون، فنفس الكود يغطي الاتنين.
- نفس منطق المؤشر بينتقل زي ما هو (`lib/metrics.dart` نسخة من `js/metrics.js`).
- الإشعار وقت ما المؤشر يعدي حد: `flutter_local_notifications`.

## البديل: React Native

نفس الفكرة بـ`react-native-ble-plx` بدل `flutter_blue_plus`، والملفات التلاتة
(main / breath_service / metrics) هتتكتب بنفس التقسيم. اختر واحد بس.

## التقسيم

```
lib/main.dart            الشاشة: الحالة، المؤشر، الرسم، السجل
lib/breath_service.dart  الاتصال BLE + فك الرسايل
lib/metrics.dart         نفس حساب المؤشر (مطابق للويب)
```

## الخطوات

1. `flutter create metabo_native` ثم استبدل `lib/` بالملفات دي و`pubspec.yaml` باللي هنا.
2. أذونات أندرويد في `android/app/src/main/AndroidManifest.xml`:
   `BLUETOOTH_SCAN`, `BLUETOOTH_CONNECT`, و`ACCESS_FINE_LOCATION` لأندرويد 11 وتحت.
3. آيفون: `NSBluetoothAlwaysUsageDescription` في `Info.plist`.
4. اختبر على جهاز حقيقي — المحاكي مش بيدعم BLE.

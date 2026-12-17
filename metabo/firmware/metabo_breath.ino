/*
 * جهاز التنفس — ESP32 + BME680 + BLE
 * بيبعت قراءة JSON كل ثانية على خاصية BLE.
 *
 * ده نفس الفيرموير اللي عندك، مع تعديلين صغيرين:
 *   1) سطر جديد في آخر كل رسالة ("\n") — بيخلي فصل الرسايل مضمون 100%،
 *      والتطبيق بيفهم الشكلين (بسطر ومن غيره) فمفيش كسر للتوافق.
 *   2) تعريف أسماء الـUUID في مكان واحد فوق.
 *
 * المكتبات المطلوبة من Arduino Library Manager:
 *   - Adafruit BME680 Library
 *   - Adafruit Unified Sensor
 */

#include <Wire.h>
#include <Adafruit_Sensor.h>
#include "Adafruit_BME680.h"
#include <BLEDevice.h>
#include <BLEServer.h>
#include <BLEUtils.h>
#include <BLE2902.h>

#define SERVICE_UUID        "4fafc201-1fb5-459e-8fcc-c5c9c331914b"
#define CHARACTERISTIC_UUID "beb5483e-36e1-4688-b7f5-ea07361b26a8"

Adafruit_BME680 bme;
BLECharacteristic *pCharacteristic;
bool deviceConnected = false;

class MyServerCallbacks : public BLEServerCallbacks {
  void onConnect(BLEServer *pServer) { deviceConnected = true; };
  void onDisconnect(BLEServer *pServer) {
    deviceConnected = false;
    // نرجّع الإعلان عشان التطبيق يقدر يتصل تاني
    pServer->getAdvertising()->start();
  }
};

void setup() {
  Serial.begin(115200);

  if (!bme.begin()) {
    Serial.println("لم يتم العثور على حساس BME680، تأكد من التوصيلات!");
    while (1);
  }

  bme.setTemperatureOversampling(BME680_OS_8X);
  bme.setHumidityOversampling(BME680_OS_2X);
  bme.setPressureOversampling(BME680_OS_4X);
  bme.setIIRFilterSize(BME680_FILTER_SIZE_3);
  bme.setGasHeater(320, 150);

  BLEDevice::init("MetaboBreath_Device");
  BLEServer *pServer = BLEDevice::createServer();
  pServer->setCallbacks(new MyServerCallbacks());
  BLEService *pService = pServer->createService(SERVICE_UUID);
  pCharacteristic = pService->createCharacteristic(
                      CHARACTERISTIC_UUID,
                      BLECharacteristic::PROPERTY_READ |
                      BLECharacteristic::PROPERTY_NOTIFY
                    );
  pCharacteristic->addDescriptor(new BLE2902());
  pService->start();

  BLEAdvertising *pAdvertising = pServer->getAdvertising();
  pAdvertising->addServiceUUID(SERVICE_UUID);
  pAdvertising->start();

  Serial.println("الجهاز جاهز للاتصال عبر البلوتوث!");
}

void loop() {
  if (!bme.performReading()) return;

  float gasResKOhms = bme.gas_resistance / 1000.0;
  String payload = "{\"temp\":" + String(bme.temperature, 1) +
                   ",\"hum\":" + String(bme.humidity, 1) +
                   ",\"gas\":" + String(gasResKOhms, 2) + "}\n";

  Serial.print(payload);

  if (deviceConnected) {
    pCharacteristic->setValue(payload.c_str());
    pCharacteristic->notify();
  }
  delay(1000);
}

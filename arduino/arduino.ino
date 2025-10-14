#include <WiFi.h>
#include <WiFiClientSecure.h>
#include <HTTPClient.h>
#include <NTPClient.h>
#include <WiFiUdp.h>

// ========================
// WiFi Configuration
// ========================
const char* ssid     = "sahid";
const char* password = "12345678";

// ========================
// Firebase URL
// ========================
const char* FIREBASE_URL_KELEMBAPAN = "https://monitoring-terong-default-rtdb.firebaseio.com/data_sensor/kelembapan.json";
const char* FIREBASE_URL_PH = "https://monitoring-terong-default-rtdb.firebaseio.com/data_sensor/ph_air.json";

// ========================
// NTP Time (GMT+7)
// ========================
WiFiUDP ntpUDP;
NTPClient timeClient(ntpUDP, "pool.ntp.org", 7 * 3600, 60000);

// ========================
// Pin Definition
// ========================
#define SOIL_PIN 34  // sensor kelembapan tanah
#define PH_PIN 35    // sensor pH air
#define RELAY_PIN 4  // pin relay

// ========================
// Variabel Global
// ========================
unsigned long lastMillis = 0;
long interval = 5000; // 5 detik

// Nilai kalibrasi pH (sesuaikan setelah uji)
const float PH_REF_VOLTAGE = 2.5;   // tegangan pada pH 7
const float PH_SENSITIVITY = 0.18;  // perubahan volt tiap 1 pH

// ========================
// Setup
// ========================
void setup() {
  Serial.begin(115200);
  pinMode(SOIL_PIN, INPUT);
  pinMode(PH_PIN, INPUT);
  pinMode(RELAY_PIN, OUTPUT);
  digitalWrite(RELAY_PIN, HIGH); // relay off (aktif rendah)

  // Koneksi WiFi
  WiFi.begin(ssid, password);
  Serial.print("Connecting");
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("\nConnected. IP: " + WiFi.localIP().toString());

  timeClient.begin();
}

// ========================
// Loop Utama
// ========================
void loop() {
  timeClient.update();

  if (WiFi.status() == WL_CONNECTED) {
    if (millis() - lastMillis > interval) {
      kirimKelembapan();
      kirimPhAir();
      lastMillis = millis();
    }
  } else {
    Serial.println("WiFi Disconnected");
  }
}

// ========================
// Kirim Data Kelembapan
// ========================
void kirimKelembapan() {
  int soilValue = analogRead(SOIL_PIN);
  float kelembapan = map(soilValue, 4095, 0, 0, 100);

  // Kontrol pompa
  if (kelembapan < 40) {
    digitalWrite(RELAY_PIN, LOW);
    Serial.println("Pompa ON");
  } else {
    digitalWrite(RELAY_PIN, HIGH);
    Serial.println("Pompa OFF");
  }

  String waktu = timeClient.getFormattedTime();

  String json_data = "{";
  json_data += "\"nilai\":" + String(kelembapan, 2) + ",";
  json_data += "\"waktu\":\"" + waktu + "\"";
  json_data += "}";

  Serial.println("JSON (Kelembapan) -> " + json_data);

  WiFiClientSecure client;
  client.setInsecure();
  HTTPClient http;

  http.begin(client, FIREBASE_URL_KELEMBAPAN);
  http.addHeader("Content-Type", "application/json");

  int httpResponseCode = http.PUT(json_data);
  Serial.print("HTTP Response code (Kelembapan): ");
  Serial.println(httpResponseCode);

  http.end();
}

// ========================
// Kirim Data pH Air (dengan waktu)
// ========================
void kirimPhAir() {
  int adcValue = analogRead(PH_PIN);
  float voltage = adcValue * (3.3 / 4095.0);
  float phValue = 7 + ((PH_REF_VOLTAGE - voltage) / PH_SENSITIVITY);

  String waktu = timeClient.getFormattedTime();

  Serial.print("ADC pH: ");
  Serial.print(adcValue);
  Serial.print(" | Tegangan: ");
  Serial.print(voltage, 2);
  Serial.print(" V | pH: ");
  Serial.print(phValue, 2);
  Serial.print(" | Waktu: ");
  Serial.println(waktu);

  // Buat data JSON dengan waktu
  String json_data = "{";
  json_data += "\"ph\":" + String(phValue, 2) + ",";
  json_data += "\"waktu\":\"" + waktu + "\"";
  json_data += "}";

  Serial.println("JSON (pH) -> " + json_data);

  WiFiClientSecure client;
  client.setInsecure();
  HTTPClient http;

  http.begin(client, FIREBASE_URL_PH);
  http.addHeader("Content-Type", "application/json");

  int httpResponseCode = http.PUT(json_data);
  Serial.print("HTTP Response code (pH): ");
  Serial.println(httpResponseCode);

  http.end();
}

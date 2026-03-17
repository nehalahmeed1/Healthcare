const userAgent = navigator.userAgent || '';
const isAndroidEmulator = /sdk_gphone|generic_x86|emulator|Android SDK built for x86/i.test(userAgent);
const emulatorApiBaseUrl = 'http://10.0.2.2:4000/api';
const deviceApiBaseUrl = 'http://192.168.1.23:4000/api';

// Emulator uses 10.0.2.2 to reach the host machine.
// A real phone on the same Wi-Fi uses the current laptop LAN IP.
window.__THERMAL_CONFIG__ = {
  API_BASE_URL: isAndroidEmulator ? emulatorApiBaseUrl : deviceApiBaseUrl,
};

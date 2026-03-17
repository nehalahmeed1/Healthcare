const runtimeConfig = window.__THERMAL_CONFIG__ || {};
const userAgent = navigator.userAgent || '';
const isAndroidWebView = /Android/i.test(userAgent);

function getDefaultApiBaseUrl() {
  if (isAndroidWebView && runtimeConfig.API_BASE_URL) {
    return runtimeConfig.API_BASE_URL;
  }

  if (import.meta.env.VITE_API_BASE_URL) {
    return import.meta.env.VITE_API_BASE_URL;
  }

  if (runtimeConfig.API_BASE_URL) {
    return runtimeConfig.API_BASE_URL;
  }

  if (isAndroidWebView) {
    return 'http://10.0.2.2:4000/api';
  }

  return 'http://localhost:4000/api';
}

const API_BASE_URL = getDefaultApiBaseUrl();

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  if (!response.ok) {
    let message = 'API request failed';
    try {
      const errorPayload = await response.json();
      message = errorPayload.message || message;
    } catch {
      const text = await response.text();
      message = text || message;
    }
    throw new Error(message);
  }

  return response.json();
}

export const api = {
  getDashboardSummary: () => request('/dashboard/summary'),
  getScans: (query = '') => request(`/scans${query}`),
  getScan: (id) => request(`/scans/${id}`),
  getPatients: () => request('/patients'),
  createPatient: (payload) => request('/patients', { method: 'POST', body: JSON.stringify(payload) }),
  analyzeScan: (payload) => request('/scans/analyze', { method: 'POST', body: JSON.stringify(payload) }),
  createScan: (payload) => request('/scans', { method: 'POST', body: JSON.stringify(payload) }),
  getAdminOverview: () => request('/admin/overview'),
};

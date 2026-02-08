const API_BASE = import.meta.env.VITE_API_BASE_URL;
const AUTH_BASE = import.meta.env.VITE_AUTH_BASE_URL || 'https://melodigram.app/api';

function getAuthHeaders() {
  const token = localStorage.getItem('melodigram_token');
  if (!token) {
    return { Accept: 'application/json' };
  }

  return {
    Accept: 'application/json',
    Authorization: `Bearer ${token}`
  };
}

async function request(path) {
  if (!API_BASE) {
    throw new Error('VITE_API_BASE_URL تنظیم نشده است.');
  }

  const response = await fetch(`${API_BASE}${path}`, {
    headers: getAuthHeaders()
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }

  return response.json();
}

export async function authWithPhone({ number, code }) {
  const formData = new FormData();
  formData.append('type', 'phone');
  formData.append('number', number);
  formData.append('device', navigator.userAgent || 'web');

  if (code?.trim()) {
    formData.append('code', code.trim());
  }

  const response = await fetch(`${AUTH_BASE}/auth`, {
    method: 'POST',
    headers: {
      Accept: 'application/json'
    },
    body: formData
  });

  const payload = await response.json().catch(() => ({}));

  if (!response.ok || payload.success === false) {
    throw new Error(payload.message || 'ورود ناموفق بود.');
  }

  return payload;
}

export async function getHomeFeed() {
  return request('/home');
}

export async function getTopTracks() {
  return request('/tracks/top');
}

export async function getPlaylists() {
  return request('/playlists');
}

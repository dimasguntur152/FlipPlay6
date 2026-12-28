const API_BASE_URL = 'http://127.0.0.1:8000/api';

async function apiFetch(endpoint, options = {}) {
    const token = localStorage.getItem('token');

    const headers = { ...options.headers };

    if (!(options.body instanceof FormData) && options.body) {
        headers['Content-Type'] = 'application/json';
    }

    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers,
    });

    if (response.status === 401) {
        localStorage.removeItem('token');
        localStorage.removeItem('userRole');
        alert('Sesi berakhir, silakan login ulang.');
        window.location.href = 'login.html';
        throw new Error('Unauthorized');
    }

    if (!response.ok) {
        const errorBody = await response.json().catch(() => null);
        const error = new Error(errorBody?.message || 'Terjadi kesalahan pada server');
        error.status = response.status;
        error.body = errorBody;
        throw error;
    }

    return response.json();
}
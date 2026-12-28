async function login(event) {
    event.preventDefault();
    const email = document.querySelector('#email').value;
    const password = document.querySelector('#password').value;
    const errorEl = document.querySelector('#error-message');
    const btn = document.querySelector('#login-btn');

    if (errorEl) errorEl.textContent = '';
    if (btn) btn.disabled = true;

    try {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || 'Login gagal');
        }

        localStorage.setItem('token', result.token);
        localStorage.setItem('userRole', result.user.role);
        window.location.href = 'index.html';
    } catch (error) {
        if (errorEl) errorEl.textContent = error.message;
        else alert(error.message);
    } finally {
        if (btn) btn.disabled = false;
    }
}

async function register(event) {
    event.preventDefault();
    const name = document.querySelector('#name').value;
    const email = document.querySelector('#email').value;
    const password = document.querySelector('#password').value;
    const password_confirmation = document.querySelector('#password_confirmation').value;
    const errorEl = document.querySelector('#error-message');
    const btn = document.querySelector('#register-btn');

    if (errorEl) errorEl.textContent = '';
    if (btn) btn.disabled = true;

    try {
        const response = await fetch(`${API_BASE_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password, password_confirmation }),
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || 'Register gagal');
        }

        alert('Register berhasil! Silakan login.');
        window.location.href = 'login.html';
    } catch (error) {
        if (errorEl) errorEl.textContent = error.message;
        else alert(error.message);
    } finally {
        if (btn) btn.disabled = false;
    }
}

async function logout() {
    try {
        await apiFetch('/auth/logout', { method: 'POST' });
    } catch (error) {
    } finally {
        localStorage.removeItem('token');
        localStorage.removeItem('userRole');
        window.location.href = 'login.html';
    }
}

function renderAuthState() {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('userRole');

    const creatorLink = document.querySelector('#creator-link');
    const loginLink = document.querySelector('#login-link');
    const registerLink = document.querySelector('#register-link');
    const logoutBtn = document.querySelector('#logout-btn');

    if (token) {
        if (loginLink) loginLink.classList.add('hidden');
        if (registerLink) registerLink.classList.add('hidden');
        if (logoutBtn) logoutBtn.classList.remove('hidden');

        if (creatorLink && role === 'creator') {
            creatorLink.classList.remove('hidden');
        } else if (creatorLink) {
            creatorLink.classList.add('hidden');
        }
    } else {
        if (loginLink) loginLink.classList.remove('hidden');
        if (registerLink) registerLink.classList.remove('hidden');
        if (logoutBtn) logoutBtn.classList.add('hidden');
        if (creatorLink) creatorLink.classList.add('hidden');
    }
}

function guardCreatorPage() {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('userRole');

    if (!token || role !== 'creator') {
        alert('Kamu tidak punya akses ke Creator Studio.');
        window.location.href = 'login.html';
    }
}

async function getMedia() {
    const listEl = document.querySelector('#media-list');
    const statusEl = document.querySelector('#status-message');

    if (!listEl) return;

    if (statusEl) statusEl.textContent = 'Memuat data...';

    try {
        const result = await apiFetch('/media');
        if (statusEl) statusEl.textContent = '';

        const isCreatorTable = document.querySelector('#media-form') !== null;

        if (isCreatorTable) {
            listEl.innerHTML = result.data.map(media => `
                <tr>
                    <td>${media.judul}</td>
                    <td>${media.jenis}</td>
                    <td>${media.genre}</td>
                    <td>
                        <button class="delete-btn" onclick="deleteMedia(${media.id})">Hapus</button>
                    </td>
                </tr>
            `).join('');
        } else {
            listEl.innerHTML = result.data.map(media => `
                <div class="media-card">
                    ${media.file_url ? `<img src="${media.file_url}" alt="${media.judul}">` : '<img src="" alt="No cover">'}
                    <div class="content">
                        <h3>${media.judul}</h3>
                        <p>${media.jenis} - ${media.genre}</p>
                    </div>
                </div>
            `).join('');
        }
    } catch (error) {
        if (statusEl) statusEl.textContent = `Gagal memuat data: ${error.message}`;
    }
}

async function submitMedia(event) {
    event.preventDefault();

    const form = event.target;
    const btn = document.querySelector('#submit-btn');
    if (btn) btn.disabled = true;

    ['judul', 'jenis', 'genre', 'file_path'].forEach(field => {
        const el = document.querySelector(`#error-${field}`);
        if (el) el.textContent = '';
    });

    try {
        const formData = new FormData(form);
        await apiFetch('/media', {
            method: 'POST',
            body: formData,
        });

        form.reset();
        getMedia();
    } catch (error) {
        if (error.status === 422) {
            Object.entries(error.body.errors).forEach(([field, messages]) => {
                const el = document.querySelector(`#error-${field}`);
                if (el) el.textContent = messages[0];
            });
        } else if (error.status === 403) {
            alert('Kamu tidak punya akses untuk menambah media.');
        } else {
            alert(`Gagal menyimpan: ${error.message}`);
        }
    } finally {
        if (btn) btn.disabled = false;
    }
}

async function deleteMedia(mediaId) {
    const confirmed = confirm('Yakin ingin menghapus media ini?');
    if (!confirmed) return;

    try {
        await apiFetch(`/media/${mediaId}`, { method: 'DELETE' });
        getMedia();
    } catch (error) {
        if (error.status === 403) {
            alert('Kamu tidak punya akses untuk menghapus media.');
        } else {
            alert(`Gagal menghapus: ${error.message}`);
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const path = window.location.pathname;

    if (path.includes('login.html')) {
        const form = document.querySelector('#login-form');
        if (form) form.addEventListener('submit', login);
    }

    if (path.includes('register.html')) {
        const form = document.querySelector('#register-form');
        if (form) form.addEventListener('submit', register);
    }

    if (path.includes('index.html') || path.endsWith('/')) {
        renderAuthState();
        getMedia();
    }

    if (path.includes('creator.html')) {
        guardCreatorPage();
        renderAuthState();
        getMedia();

        const form = document.querySelector('#media-form');
        if (form) form.addEventListener('submit', submitMedia);
    }
});
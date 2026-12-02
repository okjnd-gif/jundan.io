const editorApiBase = window.PORTFOLIO_EDITOR_API_URL?.replace(/\/+$/, '');
const editModeButton = document.getElementById('edit-mode-toggle');
const pinDialog = document.getElementById('edit-pin-dialog');
const pinForm = document.getElementById('edit-pin-form');
const pinInput = document.getElementById('edit-pin-input');
const pinSubmit = document.getElementById('edit-pin-submit');
const pinStatus = document.getElementById('edit-pin-status');
const editToolbar = document.getElementById('edit-toolbar');
const saveEditButton = document.getElementById('edit-save-button');
const cancelEditButton = document.getElementById('edit-cancel-button');
const exitEditButton = document.getElementById('edit-exit-button');
const editStatus = document.getElementById('edit-save-status');
const sessionStorageKey = 'portfolio-editor-session';
let editSessionToken = sessionStorage.getItem(sessionStorageKey);
let editModeActive = false;
let savedContentSnapshot = null;

function setEditMessage(element, message, kind = 'info') {
    element.textContent = message;
    element.dataset.kind = kind;
}

function editorApiConfigured() {
    return editorApiBase && !editorApiBase.includes('YOUR_PROJECT_REF');
}

async function callEditorApi(route, options = {}) {
    const headers = new Headers(options.headers || {});
    headers.set('Accept', 'application/json');
    if (options.body) headers.set('Content-Type', 'application/json');
    if (editSessionToken) headers.set('Authorization', `Bearer ${editSessionToken}`);

    let response;
    try {
        response = await fetch(`${editorApiBase}/${route}`, { ...options, headers });
    } catch (error) {
        console.error('Permintaan ke Edge Function gagal:', error);
        throw new Error('Tidak dapat menghubungi Edge Function. Periksa koneksi, deployment admin-api, dan ADMIN_ALLOWED_ORIGIN.');
    }

    let result;
    try {
        result = await response.json();
    } catch {
        throw new Error('Respons server tidak dapat dibaca.');
    }

    if (!response.ok) {
        const error = new Error(result.error || `Permintaan gagal (${response.status}).`);
        error.status = response.status;
        error.retryAfter = response.headers.get('Retry-After');
        throw error;
    }
    return result;
}

function showPinDialog() {
    pinDialog.hidden = false;
    setEditMessage(pinStatus, editorApiConfigured()
        ? ''
        : 'URL Edge Function Supabase belum dikonfigurasi.');
    if (!editorApiConfigured()) pinStatus.dataset.kind = 'error';
    requestAnimationFrame(() => pinInput.focus());
}

function hidePinDialog() {
    pinDialog.hidden = true;
    pinForm.reset();
}

function activateEditMode(values) {
    savedContentSnapshot = values;
    window.portfolioCMS.setEditMode(true);
    editModeActive = true;
    editToolbar.hidden = false;
    editModeButton.title = 'Keluar dari mode edit';
    editModeButton.setAttribute('aria-label', 'Keluar dari mode edit');
    setEditMessage(editStatus, 'Klik teks untuk mengedit. Klik kartu lalu buka Detail untuk mengedit detail proyek.');
}

async function enterEditMode() {
    await window.portfolioCMS.ready;
    const result = await callEditorApi('admin-content');
    const values = result.content?.values;
    if (!values || typeof values !== 'object' || Array.isArray(values)
        || Object.values(values).some(value => typeof value !== 'string')) {
        throw new Error('Data konten dari server tidak valid.');
    }

    window.portfolioCMS.apply(values);
    activateEditMode(window.portfolioCMS.getValues());
}

async function leaveEditMode(discardChanges) {
    if (discardChanges && savedContentSnapshot) {
        window.portfolioCMS.apply(savedContentSnapshot);
    }

    window.portfolioCMS.setEditMode(false);
    editModeActive = false;
    editToolbar.hidden = true;
    editModeButton.title = 'Aktifkan mode edit';
    editModeButton.setAttribute('aria-label', 'Aktifkan mode edit');

    try {
        await callEditorApi('logout', { method: 'POST' });
    } catch (error) {
        console.error('Sesi edit tidak dapat dihapus di server:', error);
    } finally {
        sessionStorage.removeItem(sessionStorageKey);
        editSessionToken = null;
        savedContentSnapshot = null;
    }
}

function handleExpiredSession(error) {
    if (error.status !== 401) return false;
    window.portfolioCMS.setEditMode(false);
    editModeActive = false;
    editToolbar.hidden = true;
    editModeButton.title = 'Aktifkan mode edit';
    editModeButton.setAttribute('aria-label', 'Aktifkan mode edit');
    sessionStorage.removeItem(sessionStorageKey);
    editSessionToken = null;
    savedContentSnapshot = null;
    setEditMessage(pinStatus, 'Sesi berakhir. Masukkan PIN kembali untuk mengedit.', 'error');
    showPinDialog();
    return true;
}

editModeButton.addEventListener('click', async () => {
    if (editModeActive) {
        const hasUnsavedChanges = JSON.stringify(window.portfolioCMS.getValues())
            !== JSON.stringify(savedContentSnapshot);
        if (hasUnsavedChanges && !window.confirm('Perubahan belum disimpan. Buang perubahan dan keluar?')) return;
        await leaveEditMode(hasUnsavedChanges);
        return;
    }

    if (editSessionToken && editorApiConfigured()) {
        try {
            await enterEditMode();
            return;
        } catch (error) {
            sessionStorage.removeItem(sessionStorageKey);
            editSessionToken = null;
            if (error.status !== 401) setEditMessage(pinStatus, error.message, 'error');
        }
    }

    showPinDialog();
});

pinForm.addEventListener('submit', async event => {
    event.preventDefault();
    if (!editorApiConfigured()) {
        setEditMessage(pinStatus, 'Atur URL Edge Function Supabase terlebih dahulu.', 'error');
        return;
    }

    pinSubmit.disabled = true;
    setEditMessage(pinStatus, 'Memverifikasi PIN...');
    try {
        const result = await callEditorApi('login', {
            method: 'POST',
            body: JSON.stringify({ pin: pinInput.value })
        });
        if (typeof result.token !== 'string' || !result.token) {
            throw new Error('Server tidak mengembalikan sesi edit yang valid.');
        }
        editSessionToken = result.token;
        sessionStorage.setItem(sessionStorageKey, editSessionToken);
        await enterEditMode();
        hidePinDialog();
    } catch (error) {
        const retryMessage = error.retryAfter
            ? ` Coba lagi dalam ${error.retryAfter} detik.`
            : '';
        setEditMessage(pinStatus, `${error.message}${retryMessage}`, 'error');
        if (error.status === 401 || error.status === 429) pinInput.value = '';
        if (error.status === 401 && editSessionToken) {
            sessionStorage.removeItem(sessionStorageKey);
            editSessionToken = null;
        }
    } finally {
        pinSubmit.disabled = false;
    }
});

saveEditButton.addEventListener('click', async () => {
    saveEditButton.disabled = true;
    setEditMessage(editStatus, 'Menyimpan perubahan...');
    try {
        const values = window.portfolioCMS.getValues();
        await callEditorApi('admin-content', {
            method: 'PUT',
            body: JSON.stringify({ values })
        });

        window.portfolioCMS.apply(values);
        window.portfolioCMS.setEditMode(true);
        savedContentSnapshot = window.portfolioCMS.getValues();
        setEditMessage(editStatus, 'Perubahan berhasil disimpan untuk semua pengunjung.');
    } catch (error) {
        if (handleExpiredSession(error)) return;
        setEditMessage(editStatus, error.message, 'error');
    } finally {
        saveEditButton.disabled = false;
    }
});

cancelEditButton.addEventListener('click', async () => {
    await leaveEditMode(true);
});

exitEditButton.addEventListener('click', async () => {
    const hasUnsavedChanges = JSON.stringify(window.portfolioCMS.getValues())
        !== JSON.stringify(savedContentSnapshot);
    if (hasUnsavedChanges && !window.confirm('Perubahan belum disimpan. Buang perubahan dan keluar?')) return;
    await leaveEditMode(hasUnsavedChanges);
});

document.getElementById('edit-pin-close').addEventListener('click', hidePinDialog);
pinDialog.addEventListener('click', event => {
    if (event.target === pinDialog) hidePinDialog();
});

document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !pinDialog.hidden) hidePinDialog();
});

document.addEventListener('click', event => {
    if (editModeActive && event.target instanceof Element && event.target.closest('a')) {
        event.preventDefault();
    }
});

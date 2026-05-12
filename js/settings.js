const ROOT = document.documentElement;

const DEFAULTS = {
    theme:     'light',
    animation: 'smooth',
    language:  'en',
    role:      'general',
    font:      'calibri',
    size:      'medium',
};

// ─── LOAD SAVED SETTINGS ───
function loadSettings() {
    Object.entries(DEFAULTS).forEach(([key, fallback]) => {
        const saved = localStorage.getItem(key) || fallback;
        applyAttribute(key, saved);
        syncDropdown(key, saved);
    });

    const accessibility = localStorage.getItem('accessibility') === 'true';
    document.getElementById('accessibility-toggle').checked = accessibility;
    if (accessibility) enableAccessibility();
}

// ─── APPLY DATA ATTRIBUTE TO <html> ───
function applyAttribute(key, value) {
    const attrMap = { theme: 'data-theme', font: 'data-font', size: 'data-size', animation: 'data-animation' };
    if (attrMap[key]) ROOT.setAttribute(attrMap[key], value);
}

// ─── SYNC DROPDOWN VISUAL STATE ───
function syncDropdown(key, value) {
    const dropdown = document.getElementById('dropdown-' + key);
    if (!dropdown) return;

    const toggle = dropdown.querySelector('.dropdown__toggle');
    const items  = dropdown.querySelectorAll('.dropdown__item');

    items.forEach(item => {
        item.classList.toggle('selected', item.dataset.value === value);
        if (item.dataset.value === value) toggle.textContent = item.textContent + ' ▾';
    });
}

// ─── DROPDOWN LOGIC ───
function initDropdowns() {
    document.querySelectorAll('.dropdown').forEach(dropdown => {
        const toggle = dropdown.querySelector('.dropdown__toggle');
        const menu   = dropdown.querySelector('.dropdown__menu');
        const items  = dropdown.querySelectorAll('.dropdown__item');
        const key    = dropdown.id.replace('dropdown-', '');

        toggle.addEventListener('click', e => {
    e.stopPropagation();
    if (dropdown.classList.contains('dropdown--locked')) return;
    const isOpen = menu.classList.contains('open');
    closeAllDropdowns();
    if (!isOpen) menu.classList.add('open');
});

        items.forEach(item => {
            item.addEventListener('click', () => {
                if (item.classList.contains('disabled')) return;
                localStorage.setItem(key, item.dataset.value);
                applyAttribute(key, item.dataset.value);
                syncDropdown(key, item.dataset.value);
                menu.classList.remove('open');
            });
        });
    });

    document.addEventListener('click', closeAllDropdowns);
}

function closeAllDropdowns() {
    document.querySelectorAll('.dropdown__menu.open').forEach(menu => {
        menu.classList.remove('open');
    });
}

// ─── MODAL LOGIC ───
function initModal() {
    const overlay  = document.getElementById('modal-overlay');
    const openBtn  = document.getElementById('settings-toggle');
    const closeBtn = document.getElementById('modal-close');

    openBtn.addEventListener('click', () => overlay.classList.add('open'));
    closeBtn.addEventListener('click', () => overlay.classList.remove('open'));

    overlay.addEventListener('click', e => {
        if (e.target === overlay) overlay.classList.remove('open');
    });

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') overlay.classList.remove('open');
    });
}

// ─── ACCESSIBILITY ───
function initAccessibility() {
    const toggle = document.getElementById('accessibility-toggle');
    toggle.addEventListener('change', () => {
        localStorage.setItem('accessibility', toggle.checked);
        toggle.checked ? enableAccessibility() : disableAccessibility();
    });
}

function enableAccessibility() {
    document.dispatchEvent(new CustomEvent('accessibility:enabled'));
    ROOT.setAttribute('data-size', 'large');
    ROOT.setAttribute('data-accessibility', 'true');
    syncDropdown('size', 'large');
}

function disableAccessibility() {
    document.dispatchEvent(new CustomEvent('accessibility:disabled'));
    ROOT.removeAttribute('data-accessibility');
    const savedSize = localStorage.getItem('size') || 'medium';
    ROOT.setAttribute('data-size', savedSize);
    syncDropdown('size', savedSize);
}

// ─── INIT ───
document.addEventListener('DOMContentLoaded', () => {
    loadSettings();
    initDropdowns();
    initModal();
    initAccessibility();
});
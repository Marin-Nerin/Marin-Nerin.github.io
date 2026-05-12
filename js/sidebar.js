// ─── PAGE REGISTRY ───
// To add a new page, add a new entry here
const SIDEBAR_CONFIG = {
    'index.html':          renderHome,
    'pages/about.html':    renderAbout,
    'pages/cv.html':       renderCV,
    'pages/blog.html':     renderBlog,
    'pages/projects.html': renderProjectsSidebar,
};

// ─── DETECT CURRENT PAGE ───
function getCurrentPage() {
    const path  = window.location.pathname;
    const found = Object.keys(SIDEBAR_CONFIG).find(key => path.endsWith(key));
    return found || 'index.html';
}

// ─── RENDER SIDEBAR ───
function renderSidebar() {
    const sidebar = document.getElementById('sidebar');
    if (!sidebar) return;

    const page     = getCurrentPage();
    const renderFn = SIDEBAR_CONFIG[page];
    if (renderFn) renderFn(sidebar);

    if (localStorage.getItem('accessibility') === 'true') {
        injectAccessibilityButtons(sidebar);
    }
}

// ─── PAGE: HOME ───
function renderHome(sidebar) {
    sidebar.innerHTML = '';
}

// ─── PAGE: ABOUT ───
function renderAbout(sidebar) {
    sidebar.innerHTML = '';
}

// ─── PAGE: CV ───
function renderCV(sidebar) {
    sidebar.innerHTML = `
        <div class="sidebar__section">
            <div class="dropdown" id="sidebar-download-dropdown">
                <button class="sidebar-btn dropdown__toggle" aria-haspopup="listbox">
                    ⬇ Download ▾
                </button>
                <div class="dropdown__menu" role="listbox">
                    <div class="dropdown__item" id="download-pdf">Download as PDF</div>
                    <div class="dropdown__item" id="download-jpeg">Download as JPEG</div>
                </div>
            </div>
        </div>
    `;

    initSidebarDropdown();
    initDownloadButtons();
}

// ─── PAGE: BLOG ───
function renderBlog(sidebar) {
    if (!sidebar) return;
    sidebar.innerHTML = `
        <div class="sidebar__section">
            <input
                class="projects-search"
                id="blog-search-input"
                type="text"
                placeholder="Search posts..."
                autocomplete="off"
            />
        </div>
    `;
    setTimeout(function() {
        if (window.initBlogSearch) window.initBlogSearch();
    }, 0);
}

// ─── PAGE: PROJECTS ───
function renderProjectsSidebar(sidebar) {
    if (!sidebar) return;
    sidebar.innerHTML = `
        <div class="sidebar__section">
            <input
                class="projects-search"
                id="projects-search-input"
                type="text"
                placeholder="Search projects..."
                autocomplete="off"
            />
        </div>
        <div class="sidebar__section">
            <div id="projects-tags-list" class="projects-tags"></div>
        </div>
    `;
    setTimeout(function() {
        if (window.initProjectsSearch) window.initProjectsSearch();
    }, 0);
}

// ─── SIDEBAR DROPDOWN (CV page only) ───
function initSidebarDropdown() {
    const dropdown = document.getElementById('sidebar-download-dropdown');
    if (!dropdown) return;

    const toggle = dropdown.querySelector('.dropdown__toggle');
    const menu   = dropdown.querySelector('.dropdown__menu');

    toggle.addEventListener('click', e => {
        e.stopPropagation();
        menu.classList.toggle('open');
    });

    document.addEventListener('click', () => menu.classList.remove('open'));
}

// ─── DOWNLOAD BUTTONS ───
function initDownloadButtons() {
    document.getElementById('download-pdf')?.addEventListener('click', downloadAsPDF);
    document.getElementById('download-jpeg')?.addEventListener('click', downloadAsJPEG);
}

function downloadAsPDF() {
    const link    = document.createElement('a');
    link.href     = '    Marin-Nerin.github.io/assets/cv.pdf';
    link.download = 'CV.pdf';
    link.click();
}

function downloadAsJPEG() {
    const files = ['../assets/cv-1.jpeg', '../assets/cv-2.jpeg'];
    files.forEach(function(file, index) {
        setTimeout(function() {
            const link    = document.createElement('a');
            link.href     = file;
            link.download = 'CV-' + (index + 1) + '.jpeg';
            link.click();
        }, index * 500);
    });
}

// ─── ACCESSIBILITY BUTTONS ───
function injectAccessibilityButtons(sidebar) {
    const divider     = document.createElement('hr');
    divider.className = 'sidebar__divider';

    const section     = document.createElement('div');
    section.className = 'sidebar__section';
    section.id        = 'accessibility-controls';
    section.innerHTML = `
        <button class="sidebar-btn" id="tts-select">⊙ Read from cursor</button>
        <button class="sidebar-btn" id="tts-pause">⏸ Pause</button>
        <button class="sidebar-btn" id="tts-stop">⏹ Stop</button>
    `;

    sidebar.appendChild(divider);
    sidebar.appendChild(section);

    document.getElementById('tts-select')?.addEventListener('click', () => document.dispatchEvent(new CustomEvent('tts:select')));
    document.getElementById('tts-pause')?.addEventListener('click', () => document.dispatchEvent(new CustomEvent('tts:pause')));
    document.getElementById('tts-stop')?.addEventListener('click',  () => document.dispatchEvent(new CustomEvent('tts:stop')));
}

// ─── ACCESSIBILITY EVENTS ───
document.addEventListener('accessibility:enabled', () => {
    const sidebar = document.getElementById('sidebar');
    if (!sidebar) return;

    const existing = document.getElementById('accessibility-controls');
    if (existing) {
        const prev = existing.previousElementSibling;
        if (prev && prev.classList.contains('sidebar__divider')) prev.remove();
        existing.remove();
    }

    injectAccessibilityButtons(sidebar);
});

document.addEventListener('accessibility:disabled', () => {
    const existing = document.getElementById('accessibility-controls');
    if (existing) {
        const prev = existing.previousElementSibling;
        if (prev && prev.classList.contains('sidebar__divider')) prev.remove();
        existing.remove();
    }
});

// ─── INIT ───
document.addEventListener('DOMContentLoaded', renderSidebar);

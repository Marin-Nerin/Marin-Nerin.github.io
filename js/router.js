// ─── ACTIVE NAV LINK ───
function setActiveLink() {
    const path  = window.location.pathname;
    const links = document.querySelectorAll('.header__nav a');

    links.forEach(link => {
        const href     = link.getAttribute('href');
        const isActive = path.endsWith(href) ||
            (href === 'index.html' && (path.endsWith('/') || path.endsWith('index.html')));

        link.classList.toggle('active', isActive);
    });
}

// ─── PAGE TITLE ───
// To add a new page, add a new entry here
const PAGE_TITLES = {
    'index.html':          'Home',
    'pages/about.html':    'About',
    'pages/cv.html':       'CV',
    'pages/blog.html':     'Blog',
    'pages/projects.html': 'Projects',
};

function setPageTitle() {
    const path  = window.location.pathname;
    const found = Object.keys(PAGE_TITLES).find(key => path.endsWith(key));
    const label = found ? PAGE_TITLES[found] : 'Home';
    document.title = label + ' — Portfolio';
}

// ─── INIT ───
document.addEventListener('DOMContentLoaded', () => {
    setActiveLink();
    setPageTitle();
});
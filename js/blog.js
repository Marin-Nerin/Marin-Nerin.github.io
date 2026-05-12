// ─── BLOG DATA ───
// To add a new post, add a new object to this array
const BLOG_POSTS = [
    {
        id:      'what-is-threat-modeling',
        title:   'What Is Threat Modeling and Why It Matters',
        date:    'May 2025',
        summary: 'Threat modeling is one of the most practical things you can do before writing a single line of code or deploying a single service. This post breaks down what it is and how to actually use it.',
        file:    'threat-modeling.txt',
    },
    {
        id:      'privacy-stack-self-hosted',
        title:   'Building a Self-Hosted Privacy Stack',
        date:    'April 2025',
        summary: 'A practical walkthrough of building a self-hosted privacy infrastructure — network-level blocking, VPN, encrypted mail, and more — without losing your mind in the process.',
        file:    'threat-modeling.txt',
    },
    {
        id:      'security-non-technical',
        title:   'Explaining Security to Non-Technical People',
        date:    'March 2025',
        summary: 'The hardest part of security is not the technical side. It is explaining why it matters to someone who has never had to think about it — without losing them in the first sentence.',
        file:    'threat-modeling.txt',
    },
];

// ─── STATE ───
let blogSearchQuery = '';

// ─── RENDER ───
function renderBlogPosts() {
    const container = document.getElementById('blog-container');
    if (!container) return;

    container.className = 'blog-grid';

    const filtered = filterBlogPosts();
    container.innerHTML = '';

    if (filtered.length === 0) {
        container.innerHTML = '<p class="about-text">No posts match your search.</p>';
        return;
    }

    filtered.forEach(function(post) {
        const card = document.createElement('div');
        card.className = 'blog-card';

        const title = document.createElement('h3');
        title.className   = 'blog-card__title';
        title.textContent = post.title;

        const date = document.createElement('span');
        date.className   = 'blog-card__date';
        date.textContent = post.date;

        const summary = document.createElement('p');
        summary.className   = 'blog-card__summary';
        summary.textContent = post.summary;

        card.appendChild(title);
        card.appendChild(date);
        card.appendChild(summary);

        card.addEventListener('click', function() {
            openBlogModal(post);
        });

        container.appendChild(card);
    });
}

// ─── FILTER ───
function filterBlogPosts() {
    const q = blogSearchQuery.toLowerCase().trim();
    if (!q) return BLOG_POSTS;
    return BLOG_POSTS.filter(function(post) {
        return post.title.toLowerCase().includes(q) ||
               post.summary.toLowerCase().includes(q);
    });
}

// ─── MODAL ───
function openBlogModal(post) {
    const overlay = document.getElementById('blog-modal-overlay');
    const content = document.getElementById('blog-modal-content');

    document.getElementById('blog-modal-title').textContent = post.title;
    document.getElementById('blog-modal-date').textContent  = post.date;
    content.innerHTML = '<p>Loading...</p>';
    overlay.classList.add('open');

    fetch('../blog-posts/' + post.file)
        .then(function(response) {
            if (!response.ok) throw new Error('File not found');
            return response.text();
        })
        .then(function(text) {
            content.innerHTML = text
                .split(/\r?\n\r?\n/)
                .map(function(para) {
                    return '<p>' + para.trim() + '</p>';
                })
                .filter(function(para) {
                    return para !== '<p></p>';
                })
                .join('');
        })
        .catch(function() {
            content.innerHTML = '<p>Could not load post content.</p>';
        });
}

function closeBlogModal() {
    const overlay = document.getElementById('blog-modal-overlay');
    if (overlay) overlay.classList.remove('open');
}

// ─── SIDEBAR SEARCH ───
// Called from sidebar.js after sidebar is rendered
function initBlogSearch() {
    const input = document.getElementById('blog-search-input');
    if (!input) return;

    input.addEventListener('input', function() {
        blogSearchQuery = input.value;
        renderBlogPosts();
    });
}

// ─── INIT ───
document.addEventListener('DOMContentLoaded', function() {
    if (!document.getElementById('blog-container')) return;

    blogSearchQuery = '';
    renderBlogPosts();

    document.getElementById('blog-modal-close')?.addEventListener('click', closeBlogModal);

    document.getElementById('blog-modal-overlay')?.addEventListener('click', function(e) {
        if (e.target === document.getElementById('blog-modal-overlay')) closeBlogModal();
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') closeBlogModal();
    });
});

window.initBlogSearch = initBlogSearch;
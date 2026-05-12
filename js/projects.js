// ─── PROJECT DATA ───
// To add a new project, add a new object to this array
const PROJECTS = [
    {
        id:      'secure-mobile-app',
        title:   'Secure Mobile Application',
        date:    '2025',
        summary: "Bachelor's thesis project. A mobile application with a full user data processing pipeline, secure data storage, and end-to-end encryption. Graded 96/100.",
        details: `
            <p>Developed as a bachelor's thesis at Igor Sikorsky Kyiv Polytechnic Institute. The application was designed from the ground up with security as a core requirement, not an afterthought.</p>
            <h4>Key implementation details:</h4>
            <ul>
                <li>Full user data processing pipeline with validation and sanitization at every stage</li>
                <li>End-to-end encryption ensuring data is never exposed in transit or at rest</li>
                <li>Secure local storage with encrypted containers</li>
                <li>Access control and session management</li>
            </ul>
            <p>Final grade: 96/100.</p>
        `,
        tags: ['End-to-End Encryption', 'Secure Storage', 'Mobile', 'Cryptography'],
    },
    {
        id:      'cybersecurity-education',
        title:   'Cybersecurity Education Initiative',
        date:    '2025 – Present',
        summary: 'An independent non-commercial project focused on helping non-technical people understand digital threats and take control of their data privacy.',
        details: `
            <p>An ongoing independent initiative built on the conviction that security and privacy are not technical luxuries – they are things every person deserves access to.</p>
            <h4>What this project does:</h4>
            <ul>
                <li>Translates hard technical concepts into plain language without watering them down</li>
                <li>Practical frameworks for threat awareness tailored to non-technical audiences</li>
                <li>Guidance on secure habits and privacy tooling accessible to people with no prior security background</li>
            </ul>
        `,
        tags: ['Privacy', 'Education', 'Threat Awareness', 'Communication'],
    },
    {
        id:      'privacy-infrastructure',
        title:   'Privacy Infrastructure Deployment',
        date:    'Ongoing',
        summary: 'Practical deployment and configuration of self-hosted privacy infrastructure: network-level ad blocking, VPN hosting, encrypted mail, password management, and secure synchronization tools.',
        details: `
            <p>A hands-on infrastructure project focused on building a fully self-hosted privacy stack. Every component was selected, deployed, and configured manually.</p>
            <h4>Infrastructure components:</h4>
            <ul>
                <li>Network-level ad and tracker blocking</li>
                <li>Self-hosted VPN configuration and management</li>
                <li>Encrypted mail server setup</li>
                <li>Password management infrastructure</li>
                <li>Secure file synchronization across devices</li>
            </ul>
            <p>Primary environment: Linux. All services configured for minimal attack surface.</p>
        `,
        tags: ['Linux', 'VPN', 'Self-Hosted', 'Infrastructure', 'Networking'],
    },
    {
        id:      'startup-security',
        title:   'B2C AI Startup Security Infrastructure',
        date:    '2025 – Present',
        summary: 'Built and own the full security posture of a B2C AI product that processes personal data.',
        details: `
            <p>As Head of Cybersecurity and Hardware Operations, responsible for the complete security posture of a product where the stakes of getting security wrong are immediate and real.</p>
            <h4>Scope of work:</h4>
            <ul>
                <li>Threat assessment and access control architecture</li>
                <li>Secure IT infrastructure built from the ground up</li>
                <li>Network configuration and secure system design</li>
                <li>Hardware operations – sole owner from initial setup through ongoing maintenance</li>
                <li>Regular security assessments and incident response planning</li>
                <li>Building security practices into organizational culture, not just systems</li>
            </ul>
        `,
        tags: ['Threat Assessment', 'IAM', 'Infrastructure', 'Incident Response', 'Hardware'],
    },
];

// ─── STATE ───
let activeTags  = new Set();
let searchQuery = '';

// ─── RENDER ───
function renderProjects() {
    const container = document.getElementById('projects-container');
    if (!container) return;

    const filtered = filterProjects();
    container.innerHTML = '';

    if (filtered.length === 0) {
        container.innerHTML = '<p class="about-text">No projects match your search.</p>';
        return;
    }

    filtered.forEach(function(project) {
        const card = document.createElement('div');
        card.className = 'project-card';
        card.setAttribute('data-id', project.id);

        const header = document.createElement('div');
        header.className = 'project-card__header';

        const title = document.createElement('span');
        title.className   = 'project-card__title';
        title.textContent = project.title;

        const date = document.createElement('span');
        date.className   = 'cv-entry__date';
        date.textContent = project.date;

        header.appendChild(title);
        header.appendChild(date);

        const desc = document.createElement('p');
        desc.className   = 'project-card__desc';
        desc.textContent = project.summary;

        const tagsDiv = document.createElement('div');
        tagsDiv.className = 'project-card__tags';

        project.tags.forEach(function(tag) {
            const tagEl = document.createElement('span');
            tagEl.className = 'tag' + (activeTags.has(tag) ? ' tag--active' : '');
            tagEl.setAttribute('data-tag', tag);
            tagEl.textContent = tag;

            tagEl.addEventListener('click', function(e) {
                e.stopPropagation();
                activeTags.has(tag) ? activeTags.delete(tag) : activeTags.add(tag);
                renderTagsList();
                renderProjects();
            });

            tagsDiv.appendChild(tagEl);
        });

        card.appendChild(header);
        card.appendChild(desc);
        card.appendChild(tagsDiv);

        card.addEventListener('click', function(e) {
            if (e.target.classList.contains('tag')) return;
            openProjectModal(project);
        });

        container.appendChild(card);
    });
}

// ─── FILTER ───
function filterProjects() {
    return PROJECTS.filter(function(project) {
        const matchesTags   = activeTags.size === 0 || project.tags.some(tag => activeTags.has(tag));
        const q             = searchQuery.toLowerCase().trim();
        const matchesSearch = !q || project.title.toLowerCase().includes(q);
        return matchesTags && matchesSearch;
    });
}

// ─── PROJECT MODAL ───
function openProjectModal(project) {
    document.getElementById('project-modal-title').textContent = project.title;
    document.getElementById('project-modal-date').textContent  = project.date;
    document.getElementById('project-modal-desc').textContent  = project.summary;
    document.getElementById('project-modal-details').innerHTML = project.details;
    document.getElementById('project-modal-tags').innerHTML    =
        project.tags.map(tag => '<span class="tag">' + tag + '</span>').join('');

    document.getElementById('project-modal-overlay').classList.add('open');
}

function closeProjectModal() {
    document.getElementById('project-modal-overlay')?.classList.remove('open');
}

// ─── SIDEBAR: TAG LIST ───
function renderTagsList() {
    const tagsList = document.getElementById('projects-tags-list');
    if (!tagsList) return;

    const allTags = [...new Set(PROJECTS.flatMap(p => p.tags))];

    tagsList.innerHTML = allTags.map(tag =>
        '<span class="tag ' + (activeTags.has(tag) ? 'tag--active' : '') +
        '" data-tag="' + tag + '">' + tag + '</span>'
    ).join('');

    tagsList.querySelectorAll('.tag').forEach(function(tagEl) {
        tagEl.addEventListener('click', function() {
            const tag = tagEl.dataset.tag;
            activeTags.has(tag) ? activeTags.delete(tag) : activeTags.add(tag);
            renderTagsList();
            renderProjects();
        });
    });
}

// ─── SIDEBAR: SEARCH INIT ───
// Called from sidebar.js after sidebar is rendered
function initProjectsSearch() {
    const input = document.getElementById('projects-search-input');
    if (!input) return;

    renderTagsList();

    input.addEventListener('input', function() {
        searchQuery = input.value;
        renderProjects();
    });
}

// ─── INIT ───
document.addEventListener('DOMContentLoaded', function() {
    if (!document.getElementById('projects-container')) return;

    activeTags  = new Set();
    searchQuery = '';
    renderProjects();

    document.getElementById('project-modal-close')?.addEventListener('click', closeProjectModal);

    document.getElementById('project-modal-overlay')?.addEventListener('click', function(e) {
        if (e.target === document.getElementById('project-modal-overlay')) closeProjectModal();
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') closeProjectModal();
    });
});

window.initProjectsSearch = initProjectsSearch;
// ==========================================================================
// Projects JavaScript - Authoritative Project Loading, Search, Filter & Modal
// Supports both root (index.html) and subpages (/projects/index.html)
// ==========================================================================

class ProjectManager {
    constructor() {
        this.projects = [];
        this.filteredProjects = [];
        this.currentFilter = 'all';
        this.currentSearch = '';
        this.currentSort = 'default';
        this.isFullProjectsPage = window.location.pathname.includes('/projects');
        this.visibleLimit = this.isFullProjectsPage ? Infinity : 9;
        this.isLoading = false;

        this.init();
    }

    getDataUrl() {
        return this.isFullProjectsPage ? '../data/projects.json' : './data/projects.json';
    }

    async init() {
        await this.loadProjectsData();
        this.setupEventListeners();
        this.updateFilterCounts();
        this.applyFiltersAndRender();
    }

    async loadProjectsData() {
        this.isLoading = true;
        this.showLoadingState();

        try {
            const response = await fetch(this.getDataUrl());
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            this.projects = data.featured || [];
            this.filteredProjects = [...this.projects];
        } catch (error) {
            console.error('Error loading projects:', error);
            this.loadFallbackProjects();
        } finally {
            this.isLoading = false;
        }
    }

    loadFallbackProjects() {
        this.projects = [
            {
                id: 'vw-aaos-ivi-evs',
                title: 'Next-Gen AAOS IVI Platform — Custom SystemUI, Car Launcher & 60fps EVS',
                role: 'Senior Android Automotive Engineer',
                description: 'Custom AAOS SystemUI, modular multi-display Car Launcher, and zero-copy 60fps Automotive EVS camera preview pipelines.',
                category: 'automotive',
                technologies: ['Android Automotive OS', 'AAOS', 'Kotlin', 'C++20', 'Binder IPC', 'AIDL', 'Automotive EVS'],
                image: 'assets/images/projects/covers/aaos-cockpit-evs.jpg',
                github: 'https://github.com/AbdullahAbdelhakeem6484',
                linkedin: 'https://www.linkedin.com/in/abdullah-abdelhakeem-3b5338116/',
                status: 'featured',
                year: '2026',
                impact: 'Deterministic 60fps zero-copy EVS camera preview and jank-free SystemUI/Car Launcher.'
            }
        ];
        this.filteredProjects = [...this.projects];
    }

    setupEventListeners() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                this.handleFilterChange(button);
            });
        });

        const searchInput = document.getElementById('project-search');
        const clearSearchBtn = document.getElementById('clear-search');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                const val = e.target.value;
                if (clearSearchBtn) {
                    clearSearchBtn.style.display = val.length > 0 ? 'inline-flex' : 'none';
                }
                this.handleSearch(val);
            });
        }
        if (clearSearchBtn && searchInput) {
            clearSearchBtn.addEventListener('click', () => {
                searchInput.value = '';
                clearSearchBtn.style.display = 'none';
                this.handleSearch('');
                searchInput.focus();
            });
        }

        const sortSelect = document.getElementById('sort-projects');
        if (sortSelect) {
            sortSelect.addEventListener('change', (e) => {
                this.sortProjects(e.target.value);
            });
        }

        const showMoreBtn = document.getElementById('projects-show-more-btn');
        if (showMoreBtn) {
            showMoreBtn.addEventListener('click', () => {
                if (this.visibleLimit === Infinity) {
                    this.visibleLimit = 9;
                } else {
                    this.visibleLimit = Infinity;
                }
                this.renderProjects();
            });
        }
    }

    matchesTechFilter(project, filter) {
        if (filter === 'all') return true;
        const techStack = (project.technologies || []).map(t => t.toLowerCase());

        switch (filter) {
            case 'android-automotive':
                return techStack.some(tech =>
                    tech.includes('android automotive') ||
                    tech.includes('aosp') ||
                    tech.includes('aaos') ||
                    tech.includes('broadcastradio')
                ) || project.category === 'android';

            case 'embedded-linux':
                return techStack.some(tech =>
                    tech.includes('embedded linux') ||
                    tech.includes('linux kernel') ||
                    tech.includes('yocto') ||
                    tech.includes('buildroot') ||
                    tech.includes('device tree')
                ) || project.category === 'embedded';

            case 'firmware':
                return techStack.some(tech =>
                    tech.includes('firmware') ||
                    tech.includes('spi') ||
                    tech.includes('i2c') ||
                    tech.includes('uart') ||
                    tech.includes('dma') ||
                    tech.includes('adc') ||
                    tech.includes('pwm') ||
                    tech.includes('can') ||
                    tech.includes('cortex-m') ||
                    tech.includes('stm32') ||
                    tech.includes('s32k') ||
                    tech.includes('tda3x') ||
                    tech.includes('bootloader') ||
                    tech.includes('rtos') ||
                    tech.includes('autosar') ||
                    tech.includes('jtag')
                );

            case 'cpp':
                return techStack.some(tech =>
                    tech.includes('c++') ||
                    tech.includes('c/c++') ||
                    tech === 'cpp'
                );

            case 'rust':
                return techStack.some(tech => tech.includes('rust'));

            case 'ai-ml':
                return techStack.some(tech =>
                    tech.includes('pytorch') ||
                    tech.includes('tensorflow') ||
                    tech.includes('llm') ||
                    tech.includes('langchain') ||
                    tech.includes('rag') ||
                    tech.includes('ai agent') ||
                    tech.includes('machine learning') ||
                    tech.includes('computer vision') ||
                    tech.includes('opencv') ||
                    tech.includes('yolo') ||
                    tech.includes('gan') ||
                    tech.includes('diffusion') ||
                    tech.includes('huggingface') ||
                    tech.includes('vosk')
                ) || project.category === 'ai';

            default:
                return project.category === filter;
        }
    }

    updateFilterCounts() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        filterButtons.forEach(btn => {
            const filter = btn.getAttribute('data-filter');
            const count = this.projects.filter(p => this.matchesTechFilter(p, filter)).length;
            let badge = btn.querySelector('.filter-count');
            if (!badge) {
                badge = document.createElement('span');
                badge.className = 'filter-count';
                btn.appendChild(badge);
            }
            badge.textContent = `(${count})`;
            btn.setAttribute('aria-pressed', String(btn.classList.contains('active')));
        });
    }

    handleFilterChange(button) {
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
            btn.setAttribute('aria-pressed', 'false');
        });
        button.classList.add('active');
        button.setAttribute('aria-pressed', 'true');

        this.currentFilter = button.getAttribute('data-filter');
        this.applyFiltersAndRender();
    }

    handleSearch(searchTerm) {
        this.currentSearch = (searchTerm || '').trim().toLowerCase();
        this.applyFiltersAndRender();
    }

    filterProjects(filter) {
        this.currentFilter = filter;
        this.applyFiltersAndRender();
    }

    sortProjects(sortBy) {
        this.currentSort = sortBy;
        this.applyFiltersAndRender();
    }

    getYearNumeric(yearStr) {
        if (!yearStr) return 0;
        const matches = String(yearStr).match(/\d{4}/g);
        if (!matches) return 0;
        return Math.max(...matches.map(Number));
    }

    applyFiltersAndRender() {
        let result = this.projects.filter(project => {
            const matchesFilter = this.matchesTechFilter(project, this.currentFilter);
            if (!matchesFilter) return false;

            if (!this.currentSearch) return true;
            const hay = [
                project.title,
                project.description,
                project.role || '',
                project.impact || '',
                (project.technologies || []).join(' ')
            ].join(' ').toLowerCase();
            return hay.includes(this.currentSearch);
        });

        if (this.currentSort === 'newest') {
            result.sort((a, b) => this.getYearNumeric(b.year) - this.getYearNumeric(a.year));
        } else if (this.currentSort === 'oldest') {
            result.sort((a, b) => this.getYearNumeric(a.year) - this.getYearNumeric(b.year));
        } else if (this.currentSort === 'name') {
            result.sort((a, b) => a.title.localeCompare(b.title));
        } else if (this.currentSort === 'category') {
            result.sort((a, b) => (a.category || '').localeCompare(b.category || ''));
        }

        this.filteredProjects = result;
        this.renderProjects();
    }

    renderProjects() {
        const projectsGrid = document.getElementById('projects-grid');
        if (!projectsGrid) return;

        const countLabel = document.getElementById('projects-count-label');
        const showMoreBtn = document.getElementById('projects-show-more-btn');

        const isFilteredOrSearching = this.currentFilter !== 'all' || this.currentSearch.length > 0;
        const effectiveLimit = (this.isFullProjectsPage || isFilteredOrSearching) ? Infinity : this.visibleLimit;
        const itemsToRender = this.filteredProjects.slice(0, effectiveLimit);

        if (countLabel) {
            countLabel.textContent = `Showing ${itemsToRender.length} of ${this.filteredProjects.length} projects`;
        }

        if (showMoreBtn) {
            if (this.isFullProjectsPage || isFilteredOrSearching || this.filteredProjects.length <= 9) {
                showMoreBtn.style.display = 'none';
            } else {
                showMoreBtn.style.display = 'inline-flex';
                showMoreBtn.innerHTML = this.visibleLimit === Infinity
                    ? '<i class="fas fa-chevron-up"></i> Show Fewer Projects'
                    : `<i class="fas fa-layer-group"></i> Show All ${this.filteredProjects.length} Projects`;
            }
        }

        if (itemsToRender.length === 0) {
            this.showEmptyState();
            return;
        }

        projectsGrid.innerHTML = itemsToRender.map(project => this.createProjectCard(project)).join('');
        this.animateProjectCards();
        this.setupLazyLoading();
    }

    createProjectCard(project) {
        const visibleTechs = (project.technologies || []).slice(0, 6);
        const extraCount = (project.technologies || []).length - visibleTechs.length;
        const techTags = visibleTechs.map(tech => `<span class="tech-tag">${tech}</span>`).join('') +
            (extraCount > 0 ? `<span class="tech-tag">+${extraCount}</span>` : '');

        const links = this.createProjectLinks(project);

        return `
            <article class="project-card" data-category="${project.category}" data-project-id="${project.id}">
                <div class="project-image">
                    <img src="${this.getProjectImage(project)}"
                         alt="${project.title}"
                         loading="lazy"
                         onerror="this.onerror=null;this.src='${this.resolveAssetPath('assets/images/projects/covers/aaos-cockpit-evs.jpg')}'">
                    <div class="project-overlay">
                        <div class="project-links">
                            ${links}
                        </div>
                    </div>
                    <div class="project-status ${project.status}">
                        ${this.getStatusText(project.status)}
                    </div>
                </div>
                <div class="project-content">
                    <div class="project-header">
                        <h3 class="project-title">${project.title}</h3>
                        <span class="project-year">${project.year || ''}</span>
                    </div>
                    ${project.role ? `<p style="font-size:0.8rem;color:var(--primary-color);font-weight:600;margin-bottom:0.4rem;">${project.role}</p>` : ''}
                    <p class="project-description">${project.description}</p>
                    <div class="project-tech">
                        ${techTags}
                    </div>
                    <div class="project-actions">
                        <button type="button" class="btn-learn-more" onclick="projectManager.showProjectDetails('${project.id}')">
                            <i class="fas fa-info-circle" aria-hidden="true"></i>
                            Technical Details
                        </button>
                    </div>
                </div>
            </article>
        `;
    }

    createProjectLinks(project) {
        let links = '';

        const codeUrl = project.github || '#';
        const codeLabel = project.github ? 'View Code on GitHub' : 'View Code (Coming Soon)';
        const codeClass = project.github ? '' : 'placeholder-link';
        links += `<a href="${codeUrl}" target="_blank" rel="noopener noreferrer"
                     aria-label="${codeLabel}"
                     title="${codeLabel}"
                     class="project-action-btn ${codeClass}"
                     ${!project.github ? 'onclick="event.preventDefault();"' : ''}>
            <i class="fab fa-github" aria-hidden="true"></i>
        </a>`;

        const demoUrl = project.youtube || project.demo || '#';
        const demoLabel = (project.youtube || project.demo) ? 'Watch Demo' : 'Watch Demo (Coming Soon)';
        const demoClass = (project.youtube || project.demo) ? '' : 'placeholder-link';
        links += `<a href="${demoUrl}" target="_blank" rel="noopener noreferrer"
                     aria-label="${demoLabel}"
                     title="${demoLabel}"
                     class="project-action-btn ${demoClass}"
                     ${!(project.youtube || project.demo) ? 'onclick="event.preventDefault();"' : ''}>
            <i class="fab fa-youtube" aria-hidden="true"></i>
        </a>`;

        const linkedinUrl = project.linkedin || 'https://www.linkedin.com/in/abdullah-abdelhakeem-3b5338116/';
        links += `<a href="${linkedinUrl}" target="_blank" rel="noopener noreferrer"
                     aria-label="View on LinkedIn"
                     title="View on LinkedIn"
                     class="project-action-btn">
            <i class="fab fa-linkedin" aria-hidden="true"></i>
        </a>`;

        return links;
    }

    resolveAssetPath(path) {
        if (!path) return '';
        if (/^(https?:)?\/\//i.test(path) || path.startsWith('data:') || path.startsWith('/')) {
            return path;
        }
        const cleaned = path.replace(/^\.\/+/, '');
        return this.isFullProjectsPage ? `../${cleaned}` : `./${cleaned}`;
    }

    getProjectImage(project) {
        const img = project && project.image ? project.image : 'assets/images/projects/covers/aaos-cockpit-evs.jpg';
        return this.resolveAssetPath(img);
    }

    getStatusText(status) {
        const statusMap = {
            'completed': 'Completed',
            'in-progress': 'In Progress',
            'planning': 'Planning',
            'featured': 'Featured 2026'
        };
        return statusMap[status] || 'Project';
    }

    showProjectDetails(projectId) {
        const project = this.projects.find(p => p.id === projectId);
        if (!project) return;
        this.createProjectModal(project);
    }

    createProjectModal(project) {
        this.closeModal(true);

        const modal = document.createElement('div');
        modal.className = 'project-modal';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-label', project.title);
        modal.innerHTML = `
            <div class="modal-backdrop" onclick="projectManager.closeModal()"></div>
            <div class="modal-content">
                <div class="modal-header">
                    <div>
                        <h2 style="margin:0;font-size:1.35rem;">${project.title}</h2>
                        ${project.role ? `<p style="margin:0.25rem 0 0;font-size:0.88rem;color:var(--primary-color);font-weight:600;">${project.role} ${project.year ? '· ' + project.year : ''}</p>` : ''}
                    </div>
                    <button type="button" class="modal-close" aria-label="Close modal" onclick="projectManager.closeModal()">
                        <i class="fas fa-times" aria-hidden="true"></i>
                    </button>
                </div>
                <div class="modal-body">
                    <div class="project-details">
                        <div class="project-image-large">
                            <img src="${this.getProjectImage(project)}" alt="${project.title}">
                        </div>
                        <div class="project-info">
                            ${project.impact ? `<div style="padding:0.85rem 1rem;border-radius:8px;background:var(--pill-bg, rgba(37,99,235,0.08));border-left:3.5px solid var(--primary-color);margin-bottom:1rem;font-size:0.92rem;color:var(--text-primary);"><strong>Impact:</strong> ${project.impact}</div>` : ''}
                            <p class="project-description-full">${project.description}</p>

                            ${project.features ? `
                                <div class="project-section">
                                    <h4><i class="fas fa-star" aria-hidden="true"></i> Key Architecture &amp; Features</h4>
                                    <ul>
                                        ${project.features.map(feature => `<li>${feature}</li>`).join('')}
                                    </ul>
                                </div>
                            ` : ''}

                            ${project.challenges ? `
                                <div class="project-section">
                                    <h4><i class="fas fa-cog" aria-hidden="true"></i> Technical Challenges</h4>
                                    <ul>
                                        ${project.challenges.map(challenge => `<li>${challenge}</li>`).join('')}
                                    </ul>
                                </div>
                            ` : ''}

                            ${project.results ? `
                                <div class="project-section">
                                    <h4><i class="fas fa-trophy" aria-hidden="true"></i> Engineering Results</h4>
                                    <ul>
                                        ${project.results.map(result => `<li>${result}</li>`).join('')}
                                    </ul>
                                </div>
                            ` : ''}

                            <div class="project-section">
                                <h4><i class="fas fa-code" aria-hidden="true"></i> Technologies Used</h4>
                                <div class="tech-tags-list">
                                    ${(project.technologies || []).map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                                </div>
                            </div>

                            <div class="project-actions-modal">
                                ${project.github ? `<a href="${project.github}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" aria-label="View Code on GitHub">
                                    <i class="fab fa-github" aria-hidden="true"></i> View Code
                                </a>` : ''}
                                ${(project.youtube || project.demo) ? `<a href="${project.youtube || project.demo}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary" aria-label="Watch Demo">
                                    <i class="fab fa-youtube" aria-hidden="true"></i> Watch Demo
                                </a>` : ''}
                                <a href="${project.linkedin || 'https://www.linkedin.com/in/abdullah-abdelhakeem-3b5338116/'}" target="_blank" rel="noopener noreferrer" class="btn btn-outline" aria-label="View on LinkedIn">
                                    <i class="fab fa-linkedin" aria-hidden="true"></i> LinkedIn
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(modal);
        setTimeout(() => modal.classList.add('show'), 10);
        document.body.style.overflow = 'hidden';
        const closeBtn = modal.querySelector('.modal-close');
        if (closeBtn) closeBtn.focus();
    }

    closeModal(immediate = false) {
        const modal = document.querySelector('.project-modal');
        if (!modal) return;
        if (immediate) {
            modal.remove();
            document.body.style.overflow = '';
            return;
        }
        modal.classList.remove('show');
        setTimeout(() => {
            if (modal.parentNode) modal.parentNode.removeChild(modal);
            document.body.style.overflow = '';
        }, 250);
    }

    animateProjectCards() {
        const cards = document.querySelectorAll('.project-card');
        cards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(16px)';

            setTimeout(() => {
                card.style.transition = 'opacity 0.35s ease-out, transform 0.35s ease-out';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, Math.min(index * 45, 360));
        });
    }

    setupLazyLoading() {
        const images = document.querySelectorAll('.project-card img[loading="lazy"]');
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        imageObserver.unobserve(entry.target);
                    }
                });
            });
            images.forEach(img => imageObserver.observe(img));
        }
    }

    showLoadingState() {
        const projectsGrid = document.getElementById('projects-grid');
        if (projectsGrid) {
            projectsGrid.innerHTML = `
                <div class="loading-state">
                    <div class="loading-spinner"></div>
                    <p>Loading projects...</p>
                </div>
            `;
        }
    }

    showEmptyState() {
        const projectsGrid = document.getElementById('projects-grid');
        if (projectsGrid) {
            projectsGrid.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-search" aria-hidden="true"></i>
                    <h3>No projects found</h3>
                    <p>Try adjusting your search keywords or technology filter.</p>
                </div>
            `;
        }
    }
}

document.addEventListener('DOMContentLoaded', function () {
    if (document.getElementById('projects-grid')) {
        window.projectManager = new ProjectManager();
    }
});

document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && document.querySelector('.project-modal')) {
        window.projectManager.closeModal();
    }
});

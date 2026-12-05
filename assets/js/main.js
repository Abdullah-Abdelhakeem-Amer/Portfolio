// ==========================================================================
// Main JavaScript - Abdullah Abdelhakeem Portfolio
// ==========================================================================

document.addEventListener('DOMContentLoaded', function () {
    initializeNavigation();
    initializeThemeToggle();
    initializeSmoothScrolling();
    initializeAnimations();
    initializeContactForm();
    initializeSkillBars();
    if (typeof ProjectManager === 'undefined') {
        initializeProjectFilters();
    }
    initializeMobileMenu();
    initializeScrollIndicator();
    initializeLazyLoading();
});

// ==========================================================================
// Navigation
// ==========================================================================

function initializeNavigation() {
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    if (!navbar) return;

    let lastScrollTop = 0;

    window.addEventListener('scroll', function () {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        if (scrollTop > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        if (scrollTop > lastScrollTop && scrollTop > 120) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }

        lastScrollTop = Math.max(0, scrollTop);
    }, { passive: true });

    window.addEventListener('scroll', function () {
        let current = '';
        const sections = document.querySelectorAll('section[id]');

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            const sectionAttr = link.getAttribute('data-section');
            if (sectionAttr) {
                link.classList.toggle('active', sectionAttr === current);
            }
        });
    }, { passive: true });
}

// ==========================================================================
// Theme Toggle
// ==========================================================================

function initializeThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    if (!themeToggle) return;
    const themeIcon = themeToggle.querySelector('i');

    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const savedTheme = localStorage.getItem('theme');
    const currentTheme = savedTheme || (prefersDark ? 'dark' : 'light');

    document.documentElement.setAttribute('data-theme', currentTheme);
    updateThemeIcon(currentTheme, themeIcon);

    themeToggle.addEventListener('click', function () {
        const activeTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = activeTheme === 'dark' ? 'light' : 'dark';

        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme, themeIcon);

        document.body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
        setTimeout(() => {
            document.body.style.transition = '';
        }, 300);
    });
}

function updateThemeIcon(theme, iconElement) {
    if (!iconElement) return;
    iconElement.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

// ==========================================================================
// Smooth Scrolling
// ==========================================================================

function initializeSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-link[data-section]');
    const ctaButtons = document.querySelectorAll('a[href^="#"]');
    const uniqueLinks = new Set([...navLinks, ...ctaButtons]);

    uniqueLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (!href || href === '#' || !href.startsWith('#')) return;

            const targetId = href.substring(1);
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                e.preventDefault();
                const navbar = document.getElementById('navbar');
                const navbarHeight = navbar ? navbar.offsetHeight : 0;
                const targetPosition = targetSection.offsetTop - navbarHeight;

                const mobileMenu = document.getElementById('nav-menu');
                const mobileToggle = document.getElementById('mobile-menu-toggle');
                if (mobileMenu && mobileMenu.classList.contains('active')) {
                    mobileMenu.classList.remove('active');
                    if (mobileToggle) {
                        mobileToggle.classList.remove('active');
                        mobileToggle.setAttribute('aria-expanded', 'false');
                    }
                    document.body.style.overflow = '';
                }

                setTimeout(() => {
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }, 60);
            }
        });
    });
}

// ==========================================================================
// Animations & Skill Bars
// ==========================================================================

function initializeAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');

                if (entry.target.classList.contains('skills-section')) {
                    animateSkillBars();
                }

                if (entry.target.classList.contains('hero-stats')) {
                    animateCounters();
                }
            }
        });
    }, observerOptions);

    const animateElements = document.querySelectorAll('.service-card, .timeline-item, .skill-category, .hero-stats, .skills-section');
    animateElements.forEach(el => observer.observe(el));
}

function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');

    counters.forEach(counter => {
        if (counter.dataset.animated === 'true') return;
        counter.dataset.animated = 'true';

        const originalText = counter.textContent.trim();
        const suffix = originalText.replace(/[0-9]/g, '');
        const target = parseInt(originalText.replace(/\D/g, ''), 10);
        if (isNaN(target)) return;

        const duration = 900;
        const startTime = performance.now();

        function step(now) {
            const progress = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const value = Math.max(1, Math.round(eased * target));
            counter.textContent = value + suffix;
            if (progress < 1) {
                requestAnimationFrame(step);
            } else {
                counter.textContent = target + suffix;
            }
        }
        requestAnimationFrame(step);
    });
}

function initializeSkillBars() {
    // Triggered by IntersectionObserver; fallback for immediate visibility
    setTimeout(() => {
        const skillsSec = document.querySelector('.skills-section');
        if (skillsSec && skillsSec.getBoundingClientRect().top < window.innerHeight) {
            animateSkillBars();
        }
    }, 300);
}

function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    skillBars.forEach(bar => {
        const progress = bar.getAttribute('data-progress');
        if (progress) {
            bar.style.width = progress + '%';
        }
    });
}

// Legacy fallback only when projects.js is not loaded
function initializeProjectFilters() {
    const projectsGrid = document.getElementById('projects-grid');
    if (!projectsGrid) return;
}

// ==========================================================================
// Mobile Menu
// ==========================================================================

function initializeMobileMenu() {
    const mobileToggle = document.getElementById('mobile-menu-toggle');
    const mobileMenu = document.getElementById('nav-menu');
    if (!mobileToggle || !mobileMenu) return;

    mobileToggle.setAttribute('aria-expanded', 'false');

    mobileToggle.addEventListener('click', function () {
        const isOpen = mobileMenu.classList.toggle('active');
        mobileToggle.classList.toggle('active', isOpen);
        mobileToggle.setAttribute('aria-expanded', String(isOpen));
        document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    document.addEventListener('click', function (e) {
        if (!mobileToggle.contains(e.target) && !mobileMenu.contains(e.target)) {
            mobileMenu.classList.remove('active');
            mobileToggle.classList.remove('active');
            mobileToggle.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        }
    });
}

// ==========================================================================
// Contact Form (Real Mailto + Clipboard Confirmation)
// ==========================================================================

function initializeContactForm() {
    const contactForm = document.getElementById('contact-form');
    if (!contactForm) return;

    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        handleFormSubmission(this);
    });
}

function handleFormSubmission(form) {
    const formData = new FormData(form);
    const name = (formData.get('name') || '').toString().trim();
    const email = (formData.get('email') || '').toString().trim();
    const subject = (formData.get('subject') || '').toString().trim();
    const message = (formData.get('message') || '').toString().trim();

    if (!name || !email || !subject || !message) {
        showNotification('Please complete all required fields.', 'error');
        return;
    }

    const recipient = 'abdullah.abdelhakeem25@gmail.com';
    const bodyText = `Hi Abdullah,\n\n${message}\n\nBest regards,\n${name}\nEmail: ${email}`;
    const mailtoHref = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;

    window.location.href = mailtoHref;
    showNotification(`Email draft prepared for ${recipient}. You can also copy the email directly!`, 'success');
    form.reset();
}

function showNotification(message, type) {
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();

    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.setAttribute('role', 'status');
    notification.setAttribute('aria-live', 'polite');
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}" aria-hidden="true"></i>
        <span>${message}</span>
        <button class="notification-close" aria-label="Close notification">&times;</button>
    `;

    document.body.appendChild(notification);
    setTimeout(() => notification.classList.add('show'), 40);

    const removeNote = () => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) notification.parentNode.removeChild(notification);
        }, 300);
    };

    setTimeout(removeNote, 5000);
    notification.querySelector('.notification-close').addEventListener('click', removeNote);
}
window.showNotification = showNotification;

// ==========================================================================
// Scroll Indicator & Utilities
// ==========================================================================

function initializeScrollIndicator() {
    const scrollIndicator = document.querySelector('.scroll-indicator');
    const hero = document.querySelector('.hero');

    if (scrollIndicator && hero) {
        window.addEventListener('scroll', function () {
            const scrolled = window.pageYOffset;
            scrollIndicator.style.opacity = scrolled > hero.offsetHeight * 0.75 ? '0' : '1';
        }, { passive: true });
    }
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func(...args), wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function () {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => { inThrottle = false; }, limit);
        }
    };
}

function initializeLazyLoading() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    observer.unobserve(img);
                }
            });
        });
        images.forEach(img => imageObserver.observe(img));
    }
}

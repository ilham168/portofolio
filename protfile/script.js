(() => {
    'use strict';

    document.documentElement.classList.add('js');

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobileQuery = window.matchMedia('(max-width: 768px)');
    const professions = [
        'Exploring Backend Tech',
        'Aspiring AI Engineer',
        'Never Stop Learning '
    ];

    function onMediaChange(query, handler) {
        if (typeof query.addEventListener === 'function') {
            query.addEventListener('change', handler);
        } else if (typeof query.addListener === 'function') {
            query.addListener(handler);
        }
    }

    const VALID_THEMES = ['dark', 'light'];

    function getStoredTheme() {
        try {
            const saved = localStorage.getItem('theme');
            return VALID_THEMES.includes(saved) ? saved : null;
        } catch (e) {
            return null;
        }
    }

    function getSystemTheme() {
        return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    }

    function getCurrentTheme() {
        return document.documentElement.getAttribute('data-theme') || getStoredTheme() || getSystemTheme();
    }

    let transitionTimer = 0;

    function setTheme(theme, persist = true) {
        if (!VALID_THEMES.includes(theme)) return;

        const root = document.documentElement;
        const previousTheme = root.getAttribute('data-theme');
        const needsTransition = !reduceMotion.matches && previousTheme && previousTheme !== theme;

        if (needsTransition) {
            root.classList.add('theme-transitioning');
            window.clearTimeout(transitionTimer);
            transitionTimer = window.setTimeout(() => {
                root.classList.remove('theme-transitioning');
            }, 320);
        }

        root.setAttribute('data-theme', theme);
        root.style.colorScheme = theme;

        if (persist) {
            try {
                localStorage.setItem('theme', theme);
            } catch (e) {}
        }

        const isDetail = document.body && document.body.classList.contains('project-detail');
        const metaTheme = document.querySelector('meta[name="theme-color"]');
        if (metaTheme) {
            metaTheme.setAttribute('content', theme === 'light' ? '#f8fafc' : (isDetail ? '#0f0f0f' : '#0a0a0a'));
        }

        updateThemeUI(theme);

        window.dispatchEvent(new CustomEvent('themechange', { detail: { theme } }));
    }

    function updateThemeUI(theme) {
        const isLight = theme === 'light';
        const toggles = document.querySelectorAll('[data-theme-toggle]');
        const lang = (window.i18n && typeof window.i18n.getLanguage === 'function')
            ? window.i18n.getLanguage()
            : (document.documentElement.getAttribute('lang') || 'en');

        toggles.forEach((toggle) => {
            toggle.setAttribute('aria-pressed', String(isLight));
            if (lang.startsWith('id')) {
                toggle.setAttribute('aria-label', isLight ? 'Ganti ke tema gelap' : 'Ganti ke tema terang');
            } else {
                toggle.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
            }
        });
    }

    function toggleTheme() {
        const current = getCurrentTheme();
        setTheme(current === 'light' ? 'dark' : 'light', true);
    }

    function getActiveProfessions() {
        if (window.i18n && typeof window.i18n.getProfessions === 'function') {
            return window.i18n.getProfessions();
        }
        return professions;
    }

    function getTypewriterPrefix() {
        if (window.i18n && typeof window.i18n.t === 'function') {
            const prefix = window.i18n.t('hero.typewriterPrefix');
            if (prefix && prefix !== 'hero.typewriterPrefix') return prefix;
        }
        return "I'm a ";
    }

    function getCvNotificationMessage() {
        if (window.i18n && typeof window.i18n.t === 'function') {
            const msg = window.i18n.t('hero.cvToast');
            if (msg && msg !== 'hero.cvToast') return msg;
        }
        return 'CV downloaded successfully!';
    }

    function init() {
        const header = document.querySelector('header');
        const navMenu = document.querySelector('.nav-menu');
        const navToggle = document.querySelector('.hamburger');
        const navLinks = Array.from(document.querySelectorAll('.nav-link'));
        const sections = Array.from(document.querySelectorAll('section[id]'));
        const subtitle = document.getElementById('rotating-profession');
        const aboutButton = document.querySelector('.about-btn');
        const hireButtons = document.querySelectorAll('.hire-btn');
        const revealItems = document.querySelectorAll('[data-reveal]');
        const revealGroups = document.querySelectorAll('[data-reveal-group]');
        const tiltItems = document.querySelectorAll('[data-tilt]');

        let menuOpen = false;
        let typeTimer = 0;
        let professionIndex = 0;
        let charIndex = 0;
        let deleting = false;
        let currentNotification = null;

        function setActiveLink(hash) {
            navLinks.forEach((link) => {
                const active = link.getAttribute('href') === hash;
                link.classList.toggle('active', active);

                if (active) {
                    link.setAttribute('aria-current', 'location');
                } else {
                    link.removeAttribute('aria-current');
                }
            });
        }

        function scrollToHash(hash, smooth = !reduceMotion.matches) {
            const target = document.querySelector(hash);

            if (!target) return false;

            const headerHeight = header?.offsetHeight || 0;
            const top = target.getBoundingClientRect().top + window.scrollY - headerHeight - 8;

            window.scrollTo({
                top,
                behavior: smooth ? 'smooth' : 'auto'
            });

            setActiveLink(hash);
            return true;
        }

        function setMenu(open, restoreFocus = true) {
            if (!navMenu || !navToggle) return;

            menuOpen = open;
            navMenu.classList.toggle('active', open);
            navToggle.classList.toggle('active', open);
            navToggle.setAttribute('aria-expanded', String(open));
            navToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
            document.body.classList.toggle('menu-open', open);

            if (open) {
                const firstLink = navMenu.querySelector('.nav-link');
                window.requestAnimationFrame(() => {
                    window.requestAnimationFrame(() => firstLink?.focus());
                });
            } else if (restoreFocus && navMenu.contains(document.activeElement)) {
                navToggle.focus();
            }
        }

        function stopTyping() {
            window.clearTimeout(typeTimer);
            typeTimer = 0;
        }

        function renderSubtitle(text) {
            if (subtitle) subtitle.textContent = text;
        }

        function typeWriter() {
            if (!subtitle || reduceMotion.matches || document.hidden) return;

            const activeProfessions = getActiveProfessions();
            const current = activeProfessions[professionIndex % activeProfessions.length] || '';

            if (deleting) {
                charIndex = Math.max(0, charIndex - 1);
            } else {
                charIndex = Math.min(current.length, charIndex + 1);
            }

            renderSubtitle(`${getTypewriterPrefix()}${current.slice(0, charIndex)}`);

            if (!deleting && charIndex === current.length) {
                deleting = true;
                typeTimer = window.setTimeout(typeWriter, 1800);
                return;
            }

            if (deleting && charIndex === 0) {
                deleting = false;
                professionIndex = (professionIndex + 1) % activeProfessions.length;
                typeTimer = window.setTimeout(typeWriter, 420);
                return;
            }

            typeTimer = window.setTimeout(typeWriter, deleting ? 40 : 80);
        }

        function startTyping() {
            stopTyping();

            if (!subtitle) return;

            const activeProfessions = getActiveProfessions();
            if (reduceMotion.matches) {
                subtitle.classList.add('is-static');
                renderSubtitle(`${getTypewriterPrefix()}${activeProfessions[0] || ''}`);
                return;
            }

            subtitle.classList.remove('is-static');
            typeWriter();
        }

        function handleMotionPreference() {
            if (reduceMotion.matches) {
                stopTyping();
                subtitle?.classList.add('is-static');
                renderSubtitle(`I'm a ${professions[professionIndex]}`);
                revealItems.forEach((item) => item.classList.add('is-visible'));
            } else {
                subtitle?.classList.remove('is-static');
                startTyping();
            }
        }

        function showNotification(message) {
            if (!message) return;

            currentNotification?.remove();

            const notification = document.createElement('div');
            const icon = document.createElement('i');
            const text = document.createElement('span');

            notification.className = 'notification';
            notification.setAttribute('role', 'status');
            notification.setAttribute('aria-live', 'polite');
            icon.className = 'fas fa-info-circle';
            icon.setAttribute('aria-hidden', 'true');
            text.textContent = message;
            notification.append(icon, text);
            document.body.append(notification);
            currentNotification = notification;

            window.requestAnimationFrame(() => notification.classList.add('is-visible'));

            window.setTimeout(() => {
                notification.classList.remove('is-visible');
                window.setTimeout(() => notification.remove(), 260);
            }, 3200);
        }

        function updateScrollState() {
            const scrollY = window.scrollY;
            header?.classList.toggle('scrolled', scrollY > 10);

            if (!sections.length) return;

            const offset = (header?.offsetHeight || 0) + Math.min(window.innerHeight * 0.22, 160);
            let currentSection = sections[0];

            for (const section of sections) {
                const sectionTop = section.getBoundingClientRect().top + scrollY;

                if (sectionTop <= scrollY + offset) {
                    currentSection = section;
                } else {
                    break;
                }
            }

            if (currentSection) {
                setActiveLink(`#${currentSection.id}`);
            }
        }

        let scrollTicking = false;

        window.addEventListener('scroll', () => {
            if (scrollTicking) return;

            scrollTicking = true;
            window.requestAnimationFrame(() => {
                updateScrollState();
                scrollTicking = false;
            });
        }, { passive: true });

        window.addEventListener('resize', () => {
            if (!mobileQuery.matches && menuOpen) {
                setMenu(false, false);
            }

            updateScrollState();
        }, { passive: true });

        document.querySelectorAll('a[href^="#"]').forEach((link) => {
            link.addEventListener('click', (event) => {
                const hash = link.getAttribute('href');

                if (!hash || hash === '#') return;
                if (!scrollToHash(hash)) return;

                event.preventDefault();

                if (menuOpen) {
                    setMenu(false, false);
                }

                const nextUrl = hash === '#home'
                    ? `${window.location.pathname}${window.location.search}`
                    : hash;

                window.history.replaceState(null, '', nextUrl);

                const target = document.querySelector(hash);
                target?.setAttribute('tabindex', '-1');
                target?.focus({ preventScroll: true });
            });
        });

        navToggle?.addEventListener('click', () => setMenu(!menuOpen));

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && menuOpen) {
                setMenu(false);
                return;
            }

            if (!menuOpen || !mobileQuery.matches || event.key !== 'Tab' || !navMenu || !navToggle) {
                return;
            }

            const focusable = [navToggle, ...navMenu.querySelectorAll('a[href]')];
            const firstLink = navMenu.querySelector('.nav-link');
            const lastLink = focusable[focusable.length - 1];

            if (event.shiftKey && document.activeElement === firstLink) {
                event.preventDefault();
                navToggle.focus();
            } else if (!event.shiftKey && document.activeElement === navToggle) {
                event.preventDefault();
                firstLink?.focus();
            } else if (!event.shiftKey && document.activeElement === lastLink) {
                event.preventDefault();
                navToggle.focus();
            }
        });

        document.addEventListener('click', (event) => {
            if (!menuOpen || !navMenu || !navToggle) return;
            if (navMenu.contains(event.target) || navToggle.contains(event.target)) return;

            setMenu(false, false);
        });

        onMediaChange(mobileQuery, (event) => {
            if (!event.matches && menuOpen) {
                setMenu(false, false);
            }
        });

        hireButtons.forEach((button) => {
            button.addEventListener('click', () => {
                if (button.querySelector('.fa-download') || button.hasAttribute('data-download-cv')) {
                    showNotification(getCvNotificationMessage());
                    return;
                }

                const contact = document.querySelector('#contact');

                if (contact) {
                    scrollToHash('#contact');
                    window.history.replaceState(null, '', '#contact');
                }
            });
        });

        aboutButton?.addEventListener('click', () => {
            showNotification(getCvNotificationMessage());
        });

        setupTilt();

        onMediaChange(reduceMotion, handleMotionPreference);
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                stopTyping();
            } else {
                startTyping();
            }
        });

        window.addEventListener('hashchange', () => {
            if (window.location.hash) {
                scrollToHash(window.location.hash);
            }
        });

        function setupTilt() {
            if (!tiltItems.length || reduceMotion.matches) return;
            if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

            tiltItems.forEach((card) => {
                let frame = 0;

                card.addEventListener('pointermove', (event) => {
                    if (reduceMotion.matches) return;

                    const { clientX, clientY } = event;

                    window.cancelAnimationFrame(frame);
                    frame = window.requestAnimationFrame(() => {
                        const rect = card.getBoundingClientRect();

                        if (!rect.width || !rect.height) return;

                        const x = (clientX - rect.left) / rect.width - 0.5;
                        const y = (clientY - rect.top) / rect.height - 0.5;

                        card.style.setProperty('--tilt-x', `${(-y * 3).toFixed(2)}deg`);
                        card.style.setProperty('--tilt-y', `${(x * 3).toFixed(2)}deg`);
                    });
                }, { passive: true });

                card.addEventListener('pointerleave', () => {
                    window.cancelAnimationFrame(frame);
                    card.style.removeProperty('--tilt-x');
                    card.style.removeProperty('--tilt-y');
                }, { passive: true });
            });
        }

        if (revealItems.length) {
            if (reduceMotion.matches || !('IntersectionObserver' in window)) {
                revealItems.forEach((item) => item.classList.add('is-visible'));
            } else {
                const observer = new IntersectionObserver((entries) => {
                    entries.forEach((entry) => {
                        if (!entry.isIntersecting) return;

                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    });
                }, {
                    threshold: 0.12,
                    rootMargin: '0px 0px -60px 0px'
                });

                revealGroups.forEach((group) => {
                    group.querySelectorAll('[data-reveal]').forEach((item, index) => {
                        item.style.setProperty('--delay', `${Math.min(index, 8) * 70}ms`);
                    });
                });

                revealItems.forEach((item) => observer.observe(item));
            }
        }

        const initialHash = window.location.hash;

        if (initialHash && document.querySelector(initialHash)) {
            setActiveLink(initialHash);
            window.requestAnimationFrame(() => scrollToHash(initialHash, false));
        } else {
            setActiveLink('#home');
        }

        const themeButtons = document.querySelectorAll('[data-theme-toggle]');
        themeButtons.forEach((btn) => {
            btn.addEventListener('click', toggleTheme);
        });

        updateThemeUI(getCurrentTheme());

        window.addEventListener('languagechange', () => {
            updateThemeUI(getCurrentTheme());
            stopTyping();
            professionIndex = 0;
            charIndex = 0;
            deleting = false;
            startTyping();
        });

        const lightQuery = window.matchMedia('(prefers-color-scheme: light)');
        onMediaChange(lightQuery, (e) => {
            if (!getStoredTheme()) {
                setTheme(e.matches ? 'light' : 'dark', false);
            }
        });

        updateScrollState();
        window.setTimeout(startTyping, 450);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init, { once: true });
    } else {
        init();
    }
})();

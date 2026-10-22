(() => {
    'use strict';

    const canvas = document.getElementById('particle-field');
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const DARK_PALETTE = ['#2563eb', '#3b82f6', '#60a5fa', '#60a5fa', '#22d3ee'];
    const LIGHT_PALETTE = ['#1d4ed8', '#2563eb', '#0284c7', '#3b82f6'];
    const COUNT_PER_AREA = 9000;
    const MAX_DESKTOP = 150;
    const MAX_MOBILE = 60;
    const MIN_COUNT = 24;
    const REDUCED_COUNT = 35;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointer = { x: 0, y: 0, active: false };

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];
    let rafId = 0;
    let running = false;
    let lastTime = 0;
    let resizeTimer = 0;

    const random = (min, max) => min + Math.random() * (max - min);

    function hexToRgb(hex) {
        const clean = hex.replace('#', '');
        const num = parseInt(clean, 16);
        return {
            r: (num >> 16) & 255,
            g: (num >> 8) & 255,
            b: num & 255
        };
    }

    function getActiveTheme() {
        return document.documentElement.getAttribute('data-theme') || 'dark';
    }

    function getParticleCount() {
        const count = Math.round((width * height) / COUNT_PER_AREA);
        const cap = width <= 768 ? MAX_MOBILE : MAX_DESKTOP;
        return Math.max(MIN_COUNT, Math.min(cap, count));
    }

    function createParticle() {
        const direction = Math.random() * Math.PI * 2;
        const speed = random(0.06, 0.22);
        const isLight = getActiveTheme() === 'light';
        const palette = isLight ? LIGHT_PALETTE : DARK_PALETTE;
        const hex = palette[(Math.random() * palette.length) | 0];
        const rgb = hexToRgb(hex);
        const alpha = isLight ? random(0.35, 0.75) : random(0.18, 0.58);

        return {
            x: Math.random() * width,
            y: Math.random() * height,
            vx: Math.cos(direction) * speed,
            vy: Math.sin(direction) * speed,
            baseVx: Math.cos(direction) * speed,
            baseVy: Math.sin(direction) * speed,
            size: random(1, 3),
            r: rgb.r,
            g: rgb.g,
            b: rgb.b,
            alpha: alpha,
            targetR: rgb.r,
            targetG: rgb.g,
            targetB: rgb.b,
            targetAlpha: alpha,
            dash: Math.random() < 0.3,
            dashLength: random(4, 10),
            angle: direction,
            phase: Math.random() * Math.PI * 2,
            frequency: random(0.15, 0.5),
            amplitude: random(0.02, 0.08)
        };
    }

    function setThemePalette(theme) {
        const isLight = theme === 'light';
        const palette = isLight ? LIGHT_PALETTE : DARK_PALETTE;
        const minAlpha = isLight ? 0.35 : 0.18;
        const maxAlpha = isLight ? 0.75 : 0.58;

        for (const particle of particles) {
            const hex = palette[(Math.random() * palette.length) | 0];
            const rgb = hexToRgb(hex);
            particle.targetR = rgb.r;
            particle.targetG = rgb.g;
            particle.targetB = rgb.b;
            particle.targetAlpha = random(minAlpha, maxAlpha);

            if (reduceMotion.matches) {
                particle.r = particle.targetR;
                particle.g = particle.targetG;
                particle.b = particle.targetB;
                particle.alpha = particle.targetAlpha;
            }
        }

        if (reduceMotion.matches) {
            drawParticles();
        }
    }

    function createParticles(count) {
        particles = Array.from({ length: count }, createParticle);
    }

    function drawParticles() {
        ctx.clearRect(0, 0, width, height);

        for (const particle of particles) {
            const currentAlpha = Math.max(0, Math.min(1, particle.alpha));
            // Alpha is written at full precision so the dark theme renders exactly
            // like the original globalAlpha-based implementation.
            const colorStyle = `rgba(${particle.r | 0}, ${particle.g | 0}, ${particle.b | 0}, ${currentAlpha})`;
            ctx.strokeStyle = colorStyle;
            ctx.fillStyle = colorStyle;

            if (particle.dash) {
                const half = particle.dashLength / 2;
                const dx = Math.cos(particle.angle) * half;
                const dy = Math.sin(particle.angle) * half;

                ctx.lineWidth = Math.max(1, particle.size * 0.6);
                ctx.lineCap = 'round';
                ctx.beginPath();
                ctx.moveTo(particle.x - dx, particle.y - dy);
                ctx.lineTo(particle.x + dx, particle.y + dy);
                ctx.stroke();
            } else {
                ctx.beginPath();
                ctx.arc(particle.x, particle.y, particle.size / 2, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    }

    function updateParticle(particle, delta, timeSeconds) {
        if (!reduceMotion.matches) {
            const colorSpeed = 0.08 * delta;
            particle.r += (particle.targetR - particle.r) * colorSpeed;
            particle.g += (particle.targetG - particle.g) * colorSpeed;
            particle.b += (particle.targetB - particle.b) * colorSpeed;
            particle.alpha += (particle.targetAlpha - particle.alpha) * colorSpeed;
        }
        const repelRadius = width <= 768 ? 110 : 140;

        if (pointer.active) {
            const dx = particle.x - pointer.x;
            const dy = particle.y - pointer.y;
            const distanceSquared = dx * dx + dy * dy;
            const radiusSquared = repelRadius * repelRadius;

            if (distanceSquared > 0.01 && distanceSquared < radiusSquared) {
                const distance = Math.sqrt(distanceSquared);
                const force = (1 - distance / repelRadius) * 0.6;

                particle.vx += (dx / distance) * force * delta;
                particle.vy += (dy / distance) * force * delta;
            }
        }

        // Ease back toward the particle's natural drift after a cursor push.
        particle.vx += (particle.baseVx - particle.vx) * 0.02 * delta;
        particle.vy += (particle.baseVy - particle.vy) * 0.02 * delta;

        const wobble = Math.sin(timeSeconds * particle.frequency + particle.phase) * particle.amplitude;
        const perpendicular = particle.angle + Math.PI / 2;

        particle.x += (particle.vx + Math.cos(perpendicular) * wobble) * delta;
        particle.y += (particle.vy + Math.sin(perpendicular) * wobble) * delta;

        const targetAngle = Math.atan2(particle.vy, particle.vx);
        let angleDiff = targetAngle - particle.angle;

        while (angleDiff > Math.PI) angleDiff -= Math.PI * 2;
        while (angleDiff < -Math.PI) angleDiff += Math.PI * 2;

        particle.angle += angleDiff * Math.min(1, 0.1 * delta);

        if (particle.x < -20) particle.x = width + 20;
        if (particle.x > width + 20) particle.x = -20;
        if (particle.y < -20) particle.y = height + 20;
        if (particle.y > height + 20) particle.y = -20;
    }

    function animate(now) {
        if (!running) return;

        const delta = Math.min((now - lastTime) / 16.667, 2);
        const timeSeconds = now / 1000;

        lastTime = now;

        for (const particle of particles) {
            updateParticle(particle, delta, timeSeconds);
        }

        drawParticles();
        rafId = window.requestAnimationFrame(animate);
    }

    function start() {
        if (running || reduceMotion.matches || document.hidden) return;

        running = true;
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(animate);
    }

    function stop() {
        running = false;
        window.cancelAnimationFrame(rafId);
    }

    function resizeCanvas() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = window.innerWidth;
        height = window.innerHeight;

        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        createParticles(reduceMotion.matches ? Math.min(REDUCED_COUNT, getParticleCount()) : getParticleCount());

        if (reduceMotion.matches) {
            drawParticles();
        } else {
            lastTime = performance.now();
        }
    }

    function handleResize() {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(resizeCanvas, 180);
    }

    function handleVisibility() {
        if (document.hidden) {
            stop();
        } else {
            start();
        }
    }

    function handleMotionChange() {
        stop();
        resizeCanvas();

        if (!reduceMotion.matches) {
            start();
        }
    }

    function updatePointer(event) {
        if (reduceMotion.matches) return;

        pointer.x = event.clientX;
        pointer.y = event.clientY;
        pointer.active = true;
    }

    function updateTouch(event) {
        if (reduceMotion.matches) return;

        const touch = event.touches[0];
        if (!touch) return;

        pointer.x = touch.clientX;
        pointer.y = touch.clientY;
        pointer.active = true;
    }

    function clearPointer() {
        pointer.active = false;
    }

    function init() {
        resizeCanvas();

        window.addEventListener('resize', handleResize, { passive: true });
        window.addEventListener('pointermove', (event) => {
            if (event.pointerType !== 'touch') updatePointer(event);
        }, { passive: true });
        window.addEventListener('pointerleave', clearPointer, { passive: true });
        window.addEventListener('blur', clearPointer, { passive: true });
        window.addEventListener('touchstart', updateTouch, { passive: true });
        window.addEventListener('touchmove', updateTouch, { passive: true });
        window.addEventListener('touchend', clearPointer, { passive: true });
        window.addEventListener('touchcancel', clearPointer, { passive: true });
        document.addEventListener('visibilitychange', handleVisibility);

        if (typeof reduceMotion.addEventListener === 'function') {
            reduceMotion.addEventListener('change', handleMotionChange);
        } else if (typeof reduceMotion.addListener === 'function') {
            reduceMotion.addListener(handleMotionChange);
        }

        window.addEventListener('themechange', (event) => {
            const nextTheme = event.detail?.theme || getActiveTheme();
            setThemePalette(nextTheme);
        });

        if ('MutationObserver' in window) {
            const themeObserver = new MutationObserver((mutations) => {
                for (const mutation of mutations) {
                    if (mutation.attributeName === 'data-theme') {
                        setThemePalette(getActiveTheme());
                    }
                }
            });
            themeObserver.observe(document.documentElement, {
                attributes: true,
                attributeFilter: ['data-theme']
            });
        }

        start();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init, { once: true });
    } else {
        init();
    }
})();

/* ==========================================================================
   Site behaviour: theme, language, navigation, rendering, video modal.
   No dependencies. All DOM writes use textContent / setAttribute.
   ========================================================================== */
(function () {
  'use strict';

  var SITE = window.SITE;
  var root = document.documentElement;
  var LANGS = ['en', 'id'];
  var lang = LANGS.indexOf(root.getAttribute('lang')) > -1 ? root.getAttribute('lang') : 'en';

  /* ---------- helpers ---------- */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function t(key) {
    var dict = SITE.strings[lang] || SITE.strings.en;
    return key in dict ? dict[key] : (SITE.strings.en[key] || key);
  }
  function loc(v) { return v && typeof v === 'object' ? (v[lang] || v.en || '') : (v || ''); }
  function fmt(str, vars) { return str.replace(/\{(\w+)\}/g, function (_, k) { return vars[k] || ''; }); }
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (attrs[k] === null || attrs[k] === undefined || attrs[k] === false) return;
      if (k === 'text') node.textContent = attrs[k];
      else if (k === 'class') node.className = attrs[k];
      else node.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return node;
  }
  var SVGNS = 'http://www.w3.org/2000/svg';
  function icon(name, extra) {
    var svg = document.createElementNS(SVGNS, 'svg');
    svg.setAttribute('class', 'icon' + (extra ? ' ' + extra : ''));
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    var use = document.createElementNS(SVGNS, 'use');
    use.setAttribute('href', '#i-' + name);
    svg.appendChild(use);
    return svg;
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function safeStore(key, value) { try { localStorage.setItem(key, value); } catch (e) { /* private mode */ } }

  /* ---------- video URL parsing (only valid URLs produce a player) ---------- */
  function parseVideo(raw) {
    if (!raw || typeof raw !== 'string') return null;
    var url = raw.trim();
    if (/^[\w./-]+\.(mp4|webm)(\?.*)?$/i.test(url) && url.indexOf('//') === -1) return { type: 'file', src: url };
    var u;
    try { u = new URL(url); } catch (e) { return null; }
    if (u.protocol !== 'https:') return null;
    var host = u.hostname.replace(/^www\.|^m\./, '');
    var id;
    if (host === 'youtu.be') id = u.pathname.slice(1).split('/')[0];
    else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
      if (u.pathname === '/watch') id = u.searchParams.get('v');
      else {
        var m = u.pathname.match(/^\/(embed|shorts|live)\/([\w-]{11})/);
        if (m) id = m[2];
      }
    }
    if (id && /^[\w-]{11}$/.test(id)) {
      return { type: 'iframe', src: 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&modestbranding=1&playsinline=1' };
    }
    if (host === 'vimeo.com' || host === 'player.vimeo.com') {
      var vm = u.pathname.match(/(?:\/video)?\/(\d{6,})(?:\/([\da-f]+))?/);
      if (vm) {
        var hash = vm[2] || u.searchParams.get('h');
        return { type: 'iframe', src: 'https://player.vimeo.com/video/' + vm[1] + '?autoplay=1&dnt=1' + (hash ? '&h=' + hash : '') };
      }
    }
    if (/\.(mp4|webm)$/i.test(u.pathname)) return { type: 'file', src: u.href };
    return null;
  }
  function isHttpsUrl(v) {
    if (!v) return false;
    try { return new URL(v).protocol === 'https:'; } catch (e) { return false; }
  }

  /* ---------- theme ---------- */
  function currentTheme() { return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'; }
  function syncThemeButton() {
    var btn = $('[data-theme-toggle]');
    if (!btn) return;
    var dark = currentTheme() === 'dark';
    btn.setAttribute('aria-label', dark ? t('nav.toLight') : t('nav.toDark'));
    btn.setAttribute('aria-pressed', String(dark));
    var meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#111110' : '#FAFAF9');
  }
  function initTheme() {
    var btn = $('[data-theme-toggle]');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      safeStore('theme', next);
      syncThemeButton();
    });
    syncThemeButton();
  }

  /* ---------- static copy ---------- */
  function applyStrings() {
    root.setAttribute('lang', lang);
    document.title = t('meta.title');
    var desc = $('meta[name="description"]');
    if (desc) desc.setAttribute('content', t('meta.description'));
    $$('[data-i18n]').forEach(function (node) { node.textContent = t(node.getAttribute('data-i18n')); });
    $$('[data-i18n-attr]').forEach(function (node) {
      node.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var p = pair.split(':');
        if (p.length === 2) node.setAttribute(p[0].trim(), t(p[1].trim()));
      });
    });
    $$('[data-lang]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang)); });
    syncThemeButton();
    syncMenuLabel();
  }

  /* ---------- projects ---------- */
  function coverArt(index) {
    // Quiet, structural line drawing — a grid with one emphasised column per project.
    var svg = document.createElementNS(SVGNS, 'svg');
    svg.setAttribute('viewBox', '0 0 160 100');
    svg.setAttribute('preserveAspectRatio', 'none');
    svg.setAttribute('aria-hidden', 'true');
    for (var i = 1; i < 8; i++) {
      var line = document.createElementNS(SVGNS, 'line');
      line.setAttribute('x1', i * 20); line.setAttribute('x2', i * 20);
      line.setAttribute('y1', 0); line.setAttribute('y2', 100);
      line.setAttribute('stroke', 'currentColor');
      line.setAttribute('stroke-opacity', '0.06');
      line.setAttribute('vector-effect', 'non-scaling-stroke');
      svg.appendChild(line);
    }
    var col = document.createElementNS(SVGNS, 'rect');
    col.setAttribute('x', 100 + (index % 3) * 20); col.setAttribute('y', 0);
    col.setAttribute('width', 20); col.setAttribute('height', 100);
    col.setAttribute('fill', 'currentColor'); col.setAttribute('fill-opacity', '0.035');
    svg.appendChild(col);
    return svg;
  }

  var compact = window.matchMedia('(max-width: 560px)');
  function renderProjects() {
    var list = $('#projects-list');
    if (!list) return;
    list.textContent = '';
    SITE.projects.forEach(function (p, i) {
      var video = parseVideo(p.demoVideoUrl);
      var num = pad(i + 1);

      var meta = el('div', { class: 'plate__meta' }, [
        el('div', { class: 'plate__top' }, [
          el('span', { class: 'plate__index', text: num + ' — ' + p.title }),
          el('span', { class: 'status', text: p.status })
        ]),
        el('span', { class: 'plate__name', 'aria-hidden': 'true', text: loc(p.tagline) || p.title })
      ]);
      var poster = p.thumbnail || '';
      var posterSrcset = p.thumbnailSmall ? p.thumbnailSmall + ' 1200w, ' + p.thumbnail + ' 2400w' : null;
      var plate;
      if (video && video.type === 'file') {
        // Inline preview: muted, looping, starts when the project scrolls into view.
        var vid = el('video', {
          class: 'plate__video', muted: '', loop: '', playsinline: '', preload: 'none',
          poster: poster, 'aria-label': fmt(t('projects.previewAria'), { title: p.title }),
          'data-src-hd': video.src, 'data-src-sd': p.demoVideoMobileUrl || video.src
        });
        vid.muted = true;
        plate = el('div', { class: 'plate plate--video' }, [
          vid,
          el('span', { class: 'status plate__badge', text: p.status }),
          el('button', { type: 'button', class: 'plate__ctl', 'data-toggle-preview': '', 'aria-label': t('projects.pause') }, [icon('pause', 'icon--fill icon-pause'), icon('play', 'icon--fill icon-play')]),
          el('button', { type: 'button', class: 'plate__play', 'data-video': p.id, 'aria-label': fmt(t('projects.watchAria'), { title: p.title }) }, [icon('expand'), el('span', { text: t('projects.fullscreen') })])
        ]);
      } else {
        var visualInner = poster
          ? [el('img', { src: poster, srcset: posterSrcset, sizes: '(max-width: 960px) 100vw, 60vw', alt: fmt(t('projects.thumbAlt'), { title: p.title }), loading: 'lazy', decoding: 'async', width: '1600', height: '900' }),
             el('span', { class: 'status plate__badge', text: p.status })]
          : [el('span', { class: 'plate__art' }, [coverArt(i)]), el('div', { class: 'plate__meta' }, [
              el('div', { class: 'plate__top' }, [
                el('span', { class: 'plate__index', text: num + ' — ' + p.title }),
                el('span', { class: 'status', text: p.status })
              ]),
              el('span', { class: 'plate__name', 'aria-hidden': 'true', text: loc(p.tagline) || p.title })
            ])];
        plate = video
          ? el('button', { type: 'button', class: 'plate', 'aria-label': fmt(t('projects.watchAria'), { title: p.title }), 'data-video': p.id },
              visualInner.concat([el('span', { class: 'plate__play' }, [icon('play', 'icon--fill'), t('projects.watch')])]))
          : el('div', { class: 'plate' }, visualInner);
      }

      var rows = [
        ['projects.problem', loc(p.problem)],
        ['projects.solution', loc(p.solution)],
        ['projects.role', loc(p.role)]
      ].filter(function (r) { return r[1]; }).map(function (r) {
        return el('div', null, [el('dt', { text: t(r[0]) }), el('dd', { text: r[1] })]);
      });
      if (p.technologies && p.technologies.length) {
        rows.push(el('div', null, [
          el('dt', { text: t('projects.stack') }),
          el('dd', null, [el('ul', { class: 'tags', 'aria-label': t('projects.stack') }, p.technologies.map(function (x) { return el('li', { text: x }); }))])
        ]));
      }

      var actions = el('div', { class: 'project__actions' });
      if (video) {
        var inline = video.type === 'file';
        var watch = el('button', { type: 'button', class: 'btn btn--' + (inline ? 'ghost' : 'primary') + ' btn--sm', 'data-video': p.id, 'aria-label': fmt(t('projects.watchAria'), { title: p.title }) },
          [icon(inline ? 'expand' : 'play', inline ? '' : 'icon--fill'), el('span', { text: t(inline ? 'projects.fullscreen' : 'projects.watch') })]);
        actions.appendChild(watch);
      }
      if (isHttpsUrl(p.repositoryUrl)) {
        actions.appendChild(el('a', { class: 'link-arrow', href: p.repositoryUrl, target: '_blank', rel: 'noopener noreferrer', 'aria-label': fmt(t('projects.repoAria'), { title: p.title }) },
          [icon('github', 'icon--fill'), el('span', { text: t('projects.repo') }), icon('arrow-up-right')]));
      }

      var intro = el('div', { class: 'project__intro' }, [
        el('p', { class: 'project__kicker' }, [
          el('span', { class: 'num', text: num }),
          el('span', { text: loc(p.category) }),
          el('span', { class: 'status', text: p.status })
        ]),
        el('h3', { class: 'project__title', text: p.title }),
        el('p', { class: 'project__desc', text: loc(p.description) }),
        p.note ? el('p', { class: 'project__note', text: loc(p.note) }) : null,
        actions
      ]);

      // Details are always open on larger screens; on phones they collapse to keep entries short.
      var details = el('details', { class: 'project__more', open: compact.matches ? null : '' }, [
        el('summary', null, [el('span', { text: t('projects.more') }), icon('arrow-right')]),
        el('dl', { class: 'project__details' }, rows)
      ]);

      var article = el('article', { class: 'project' + (p.featured ? ' project--lead' : ''), id: 'project-' + p.id, 'data-reveal': '' }, [
        el('div', { class: 'project__visual' }, [plate]),
        el('div', { class: 'project__body' }, [intro, details])
      ]);
      list.appendChild(article);
    });
  }

  /* ---------- experience ---------- */
  function renderExperience() {
    var list = $('#experience-list');
    if (!list) return;
    list.textContent = '';
    SITE.experience.forEach(function (x, i) {
      var when = loc(x.period) || pad(i + 1);
      list.appendChild(el('li', { class: 'xp', 'data-reveal': '' }, [
        el('p', { class: 'xp__when', text: when }),
        el('div', { class: 'xp__main' }, [
          el('h3', { class: 'xp__role', text: loc(x.role) }),
          el('p', { class: 'xp__org', text: loc(x.org) })
        ]),
        el('ul', { class: 'xp__points' }, x.points.map(function (pt) { return el('li', { text: loc(pt) }); }))
      ]));
    });
  }

  /* ---------- expertise ---------- */
  function renderSkills() {
    var list = $('#skills-list');
    if (!list) return;
    list.textContent = '';
    SITE.skills.forEach(function (s, i) {
      list.appendChild(el('li', { class: 'skill', 'data-reveal': '' }, [
        el('span', { class: 'skill__num', text: pad(i + 1) }),
        el('h3', { class: 'skill__title', text: loc(s.title) }),
        el('p', { class: 'skill__desc', text: loc(s.desc) }),
        el('ul', { class: 'tags' }, s.items.map(function (x) { return el('li', { text: x }); }))
      ]));
    });
  }

  function renderAll() {
    renderProjects();
    renderExperience();
    renderSkills();
    observeReveals();
    initPreviews();
  }

  /* ---------- language ---------- */
  function setLang(next) {
    if (LANGS.indexOf(next) === -1 || next === lang) return;
    lang = next;
    safeStore('lang', next);
    applyStrings();
    renderAll();
  }
  function initLang() {
    $$('[data-lang]').forEach(function (b) {
      b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
    });
  }

  /* ---------- navigation ---------- */
  var menuBtn, menu;
  function syncMenuLabel() {
    if (!menuBtn) return;
    var open = menuBtn.getAttribute('aria-expanded') === 'true';
    menuBtn.setAttribute('aria-label', open ? t('nav.menuClose') : t('nav.menuOpen'));
  }
  function setMenu(open) {
    if (!menuBtn) return;
    menuBtn.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
    $('.menu-btn .icon-menu').style.display = open ? 'none' : '';
    $('.menu-btn .icon-close').style.display = open ? '' : 'none';
    syncMenuLabel();
  }
  function initNav() {
    menuBtn = $('.menu-btn');
    menu = $('#site-menu');
    var header = $('.site-header');
    if (menuBtn) {
      menuBtn.addEventListener('click', function () { setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'); });
      $$('.nav__link').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') { setMenu(false); menuBtn.focus(); }
      });
      window.matchMedia('(min-width: 961px)').addEventListener('change', function (mq) { if (mq.matches) setMenu(false); });
    }

    var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Active section
    var links = $$('.nav__link');
    var byId = {};
    links.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          links.forEach(function (a) { a.removeAttribute('aria-current'); });
          var link = byId[entry.target.id];
          if (link) link.setAttribute('aria-current', 'true');
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      Object.keys(byId).forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
    }
  }

  /* ---------- reveal ---------- */
  var revealObserver = null;
  function observeReveals() {
    var items = $$('[data-reveal]:not(.is-visible)');
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) { items.forEach(function (n) { n.classList.add('is-visible'); }); return; }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { entry.target.classList.add('is-visible'); revealObserver.unobserve(entry.target); }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    }
    items.forEach(function (n) { revealObserver.observe(n); });
  }

  /* ---------- inline video previews ---------- */
  var previewObserver = null;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  function saveData() { return !!(navigator.connection && navigator.connection.saveData); }
  function loadPreview(v) {
    if (v.getAttribute('src')) return;
    var small = window.innerWidth < 900 || saveData();
    v.setAttribute('src', v.getAttribute(small ? 'data-src-sd' : 'data-src-hd'));
  }
  function setPreviewState(v, playing) {
    var plate = v.closest('.plate');
    if (!plate) return;
    plate.classList.toggle('is-paused', !playing);
    var btn = $('[data-toggle-preview]', plate);
    if (btn) btn.setAttribute('aria-label', playing ? t('projects.pause') : t('projects.play'));
  }
  function playPreview(v) {
    loadPreview(v);
    v.muted = true;
    var pr = v.play();
    if (pr && pr.catch) pr.catch(function () { setPreviewState(v, false); });
  }
  function pauseAllPreviews() { $$('.plate__video').forEach(function (v) { v.pause(); }); }
  function initPreviews() {
    var videos = $$('.plate__video');
    videos.forEach(function (v) {
      v.addEventListener('play', function () { setPreviewState(v, true); });
      v.addEventListener('pause', function () { setPreviewState(v, false); });
      setPreviewState(v, false);
    });
    // Respect reduced motion and data saver: show the poster, play only on request.
    if (reduceMotion.matches || saveData() || !('IntersectionObserver' in window)) return;
    if (previewObserver) previewObserver.disconnect();
    previewObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var v = entry.target;
        v.setAttribute('data-in-view', entry.isIntersecting ? '1' : '0');
        if (entry.isIntersecting) { if (v.getAttribute('data-user-paused') !== '1' && !document.hidden) playPreview(v); }
        else if (!v.paused) v.pause();
      });
    }, { threshold: 0.35 });
    videos.forEach(function (v) { previewObserver.observe(v); });
  }
  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('[data-toggle-preview]');
    if (!btn) return;
    var v = $('.plate__video', btn.closest('.plate'));
    if (!v) return;
    if (v.paused) { v.setAttribute('data-user-paused', '0'); playPreview(v); }
    else { v.setAttribute('data-user-paused', '1'); v.pause(); }
  });
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { pauseAllPreviews(); return; }
    resumeVisiblePreviews();
  });
  function resumeVisiblePreviews() {
    if (reduceMotion.matches || saveData() || document.hidden || (modal && modal.open)) return;
    $$('.plate__video[data-in-view="1"]').forEach(function (v) {
      if (v.getAttribute('data-user-paused') !== '1') playPreview(v);
    });
  }

  /* ---------- video modal ---------- */
  var modal, frame, lastTrigger;
  function openVideo(projectId, trigger) {
    var p = SITE.projects.filter(function (x) { return x.id === projectId; })[0];
    var v = p && parseVideo(p.demoVideoUrl);
    if (!v || !modal) return;
    lastTrigger = trigger;
    frame.textContent = '';
    if (v.type === 'iframe') {
      frame.appendChild(el('iframe', {
        src: v.src, title: p.title + ' — ' + t('modal.label'),
        allow: 'autoplay; fullscreen; picture-in-picture; encrypted-media',
        allowfullscreen: '', referrerpolicy: 'strict-origin-when-cross-origin'
      }));
    } else {
      frame.appendChild(el('video', { src: v.src, controls: '', playsinline: '', preload: 'auto', autoplay: '' }));
      pauseAllPreviews();
    }
    $('#video-title').textContent = p.title;
    if (typeof modal.showModal === 'function') modal.showModal(); else modal.setAttribute('open', '');
    document.body.style.overflow = 'hidden';
  }
  function closeVideo() {
    if (!modal || !modal.open) return;
    if (typeof modal.close === 'function') modal.close(); else modal.removeAttribute('open');
  }
  function initModal() {
    modal = $('#video-modal');
    frame = $('#video-frame');
    if (!modal) return;
    modal.addEventListener('close', function () {
      frame.textContent = ''; // unload player so playback stops
      document.body.style.overflow = '';
      if (lastTrigger && document.contains(lastTrigger)) lastTrigger.focus();
      resumeVisiblePreviews();
    });
    modal.addEventListener('click', function (e) { if (e.target === modal) closeVideo(); });
    $('[data-close-modal]', modal).addEventListener('click', closeVideo);
    document.addEventListener('click', function (e) {
      var trigger = e.target.closest && e.target.closest('[data-video]');
      if (trigger) openVideo(trigger.getAttribute('data-video'), trigger);
    });
  }

  /* ---------- boot ---------- */
  function init() {
    var year = $('[data-year]');
    if (year) year.textContent = String(new Date().getFullYear());
    initTheme();
    initLang();
    initNav();
    initModal();
    compact.addEventListener('change', function (mq) {
      $$('.project__more').forEach(function (d) { d.open = !mq.matches; });
    });
    applyStrings();
    renderAll();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();

  window.__portfolio = { parseVideo: parseVideo }; // exposed for testing
})();

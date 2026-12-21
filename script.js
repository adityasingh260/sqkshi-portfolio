/* ==========================================================
   SQKSHI® — PREMIUM CREATIVE PORTFOLIO ENGINE
   Vanilla JS + Optional GSAP/ScrollTrigger + Three.js
   ========================================================== */

'use strict';

/* ----------------------------------------------------------
   1. PORTFOLIO CONFIGURATION (Easy to extend)
   Drop new media in assets/works/<category>/ and add entries
   below. Never use stock media pretending to be personal work.
   ---------------------------------------------------------- */

const PORTFOLIO_ITEMS = [
    {
        id: 'video-editing-intro',
        title: 'Video Editing — Intro',
        categories: ['video-editing'],
        categoryLabel: 'Video Editing',
        type: 'video',
        src: './assets/intro.mp4',
        isRealAsset: true,
        featured: true,
        specs: '1920×1080 · Featured Showreel',
        description: 'Featured creative video edit.',
        tags: ['Showreel', 'Video Editing', 'MP4']
    },

    {
        id: 'Travel project',
        title: 'Travel Video Edit',
        categories: ['video-editing'],
        categoryLabel: 'Video Editing',
        type: 'video',
        src: './assets/works/video-editing/travel.mp4',
        isRealAsset: true,
        specs: 'Travel Film · MP4',
        description: 'A cinematic travel video capturing beautiful destinations, scenic landscapes and memorable moments through immersive visuals, smooth transitions and engaging storytelling.',
        tags: ['Travel Film', 'Cinematic Editing', 'Scenic Views', 'Transitions', 'Visual Storytelling']
    },

    {
        id: 'reels-project',
        title: 'Reels — Short Form Edit',
        categories: ['reels'],
        categoryLabel: 'Reels',
        type: 'video',
        src: './assets/works/reels/reels.mp4',
        isRealAsset: true,
        specs: 'Vertical Video · MP4',
        description: 'Short-form video editing project created for engaging social media content.',
        tags: ['Reels', 'Short Form', 'MP4']
    },
    {
        id: 'cinematic-project',
        title: 'Cinematic Film',
        categories: ['cinematic'],
        categoryLabel: 'Cinematic Videos',
        type: 'video',
        src: './assets/works/cinematic/cinematic.mp4',
        isRealAsset: true,
        specs: 'Cinematic Video · MP4',
        description: 'Cinematic visual storytelling with creative framing and atmosphere.',
        tags: ['Cinematic', 'Color Grading', 'MP4']
    },
    {
        id: 'motion-graphics-project',
        title: 'Motion Graphics',
        categories: ['motion-graphics'],
        categoryLabel: 'Motion Graphics',
        type: 'video',
        src: './assets/works/motion-graphics/animation.mp4',
        isRealAsset: true,
        specs: 'Motion Graphics · MP4',
        description: 'Motion graphics and animation project showcasing movement and visual effects.',
        tags: ['Animation', 'Motion Graphics', 'MP4']
    },
    {
        id: 'graphic-design-project',
        title: 'Graphic Design',
        categories: ['graphic-design'],
        categoryLabel: 'Graphic Design',
        type: 'image',
        src: './assets/works/graphic-design/GD.png',
        isRealAsset: true,
        specs: 'Graphic Design · PNG',
        description: 'Original graphic design artwork.',
        tags: ['Graphic Design', 'Digital Artwork', 'PNG']
    },
   
{
    id: 'advertisement-video',
    title: 'Advertisement Video',
    categories: ['video-editing'],
    categoryLabel: 'Video Editing',
    type: 'video',
    src: './assets/works/Advertisement/advertisement.mp4',
    isRealAsset: true,
    specs: 'Advertisement · MP4',
    description: 'A creative promotional video designed to capture attention, showcase products and services, and deliver a compelling brand message through engaging visuals, smooth transitions and dynamic editing.',
    tags: ['Advertisement', 'Promotional Video', 'Brand Marketing', 'Video Editing', 'Visual Storytelling']
},

    {
        id: 'salon-video',
        title: 'Salon Video',
        categories: ['video-editing'],
        categoryLabel: 'Video Editing',
        type: 'video',
        src: './assets/works/salon/saloon.mp4',
        isRealAsset: true,
        containImage: true,
        specs: 'Salon Promotion · Visual Edit',
        description: 'A stylish salon visual highlighting beauty services, modern aesthetics and professional salon branding through an engaging visual presentation.',
        tags: ['Salon', 'Beauty & Styling', 'Visual Design', 'Brand Promotion', 'Creative Editing']
    }

];


const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE_POINTER = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ----------------------------------------------------------
   UTILITIES
   ---------------------------------------------------------- */
function showToast(message) {
    let toast = document.querySelector('.studio-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.className = 'studio-toast';
        toast.setAttribute('role', 'status');
        toast.setAttribute('aria-live', 'polite');
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('show'), 2800);
}

function formatTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return '00:00.0';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    const tenths = Math.floor((seconds % 1) * 10);
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${tenths}`;
}

function clamp(val, min, max) {
    return Math.min(max, Math.max(min, val));
}

/* ----------------------------------------------------------
   2. HERO CHARACTER SPLIT
   ---------------------------------------------------------- */
function splitHeroCharacters() {
    const targets = document.querySelectorAll('[data-split-chars]');
    targets.forEach((el) => {
        const text = el.textContent;
        el.textContent = '';
        const frag = document.createDocumentFragment();
        [...text].forEach((ch) => {
            const span = document.createElement('span');
            span.className = ch === ' ' ? 'split-char space' : 'split-char';
            span.textContent = ch === ' ' ? '\u00A0' : ch;
            frag.appendChild(span);
        });
        el.appendChild(frag);
    });
}

/* ----------------------------------------------------------
   3. PRELOADER & ENTRANCE ANIMATION
   ---------------------------------------------------------- */
function initPreloader(onComplete) {
    const preloader = document.getElementById('preloader');
    const fill = document.getElementById('preloaderFill');
    const percent = document.getElementById('preloaderPercent');

    if (!preloader) {
        onComplete?.();
        return;
    }

    if (REDUCED_MOTION) {
        preloader.classList.add('is-hidden');
        onComplete?.();
        return;
    }

    let progress = 0;
    const duration = 850;
    const start = performance.now();

    function tick(now) {
        const elapsed = now - start;
        progress = Math.min(100, Math.round((elapsed / duration) * 100));
        if (fill) fill.style.width = `${progress}%`;
        if (percent) percent.textContent = `${String(progress).padStart(2, '0')}%`;

        if (progress < 100) {
            requestAnimationFrame(tick);
        } else {
            setTimeout(() => {
                preloader.classList.add('is-hidden');
                onComplete?.();
            }, 140);
        }
    }

    requestAnimationFrame(tick);
}

function playHeroEntrance() {
    if (REDUCED_MOTION || typeof window.gsap === 'undefined') return;
    const gsap = window.gsap;

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('.availability-badge', { y: 18, opacity: 0, duration: 0.55 })
        .from('.hero-title .split-char', {
            y: 36,
            opacity: 0,
            rotateX: -40,
            stagger: 0.018,
            duration: 0.65,
            transformOrigin: '50% 100%'
        }, '-=0.3')
        .from('.hero-description', { y: 18, opacity: 0, duration: 0.5 }, '-=0.35')
        .from('.hero-buttons > *', { y: 16, opacity: 0, stagger: 0.08, duration: 0.45 }, '-=0.3')
        .from('.portrait-stage', { y: 34, opacity: 0, scale: 0.96, duration: 0.75 }, '-=0.45')
        .from('.floater', { scale: 0.75, opacity: 0, stagger: 0.07, duration: 0.55 }, '-=0.55');
}

function initScrollAnimations() {
    if (REDUCED_MOTION || typeof window.gsap === 'undefined' || typeof window.ScrollTrigger === 'undefined') {
        return;
    }

    const gsap = window.gsap;
    gsap.registerPlugin(window.ScrollTrigger);

    gsap.utils.toArray('.reveal-up').forEach((el) => {
        gsap.from(el, {
            y: 32,
            opacity: 0,
            duration: 0.75,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
                trigger: el,
                start: 'top 86%',
                once: true
            }
        });
    });

    gsap.utils.toArray('.reveal-left').forEach((el) => {
        gsap.from(el, {
            x: -32,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
                trigger: el,
                start: 'top 84%',
                once: true
            }
        });
    });

    gsap.utils.toArray('.reveal-right').forEach((el) => {
        gsap.from(el, {
            x: 32,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
                trigger: el,
                start: 'top 84%',
                once: true
            }
        });
    });

    gsap.from('.reveal-card', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.07,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
            trigger: '.skills-grid',
            start: 'top 82%',
            once: true
        }
    });
}

/* ----------------------------------------------------------
   4. STICKY NAVBAR, SCROLLSPY & MOBILE DRAWER
   ---------------------------------------------------------- */
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navLinks = Array.from(document.querySelectorAll('.nav-link'));
    const mobileLinks = Array.from(document.querySelectorAll('.mobile-link'));
    const menuToggle = document.getElementById('menuToggle');
    const mobileDrawer = document.getElementById('mobileDrawer');

    const handleScroll = () => {
        if (!navbar) return;
        navbar.classList.toggle('scrolled', window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Active section scrollspy
    const sections = Array.from(document.querySelectorAll('main section[id]'));
    if ('IntersectionObserver' in window && sections.length) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                const id = entry.target.id;
                navLinks.forEach((link) => {
                    link.classList.toggle('active', link.dataset.section === id);
                });
                mobileLinks.forEach((link) => {
                    link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                });
            });
        }, {
            rootMargin: '-38% 0px -52% 0px',
            threshold: 0
        });
        sections.forEach((sec) => observer.observe(sec));
    }

    // Mobile drawer
    function setDrawer(open) {
        if (!menuToggle || !mobileDrawer) return;
        menuToggle.classList.toggle('is-open', open);
        menuToggle.setAttribute('aria-expanded', String(open));
        mobileDrawer.classList.toggle('is-open', open);
        mobileDrawer.setAttribute('aria-hidden', String(!open));
        document.body.classList.toggle('drawer-open', open);
    }

    menuToggle?.addEventListener('click', () => {
        const next = !mobileDrawer.classList.contains('is-open');
        setDrawer(next);
    });

    mobileDrawer?.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => setDrawer(false));
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileDrawer?.classList.contains('is-open')) {
            setDrawer(false);
        }
    });

    // Back to top
    document.getElementById('backToTop')?.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: REDUCED_MOTION ? 'auto' : 'smooth' });
    });
}

/* ----------------------------------------------------------
   5. CURSOR, MAGNETIC BUTTONS, 3D TILT & FLOATER PARALLAX
   ---------------------------------------------------------- */
function initPointerEffects() {
    if (!FINE_POINTER || REDUCED_MOTION) return;

    // Custom cursor
    const dot = document.getElementById('cursorDot');
    const ring = document.getElementById('cursorRing');
    if (dot && ring) {
        let mx = -100, my = -100, rx = -100, ry = -100;
        let active = false;

        document.addEventListener('pointermove', (e) => {
            mx = e.clientX;
            my = e.clientY;
            dot.style.left = `${mx}px`;
            dot.style.top = `${my}px`;
            if (!active) {
                active = true;
                document.body.classList.add('cursor-active');
            }
        }, { passive: true });

        document.addEventListener('pointerleave', () => {
            active = false;
            document.body.classList.remove('cursor-active');
        });

        function animateRing() {
            rx += (mx - rx) * 0.16;
            ry += (my - ry) * 0.16;
            ring.style.left = `${rx}px`;
            ring.style.top = `${ry}px`;
            requestAnimationFrame(animateRing);
        }
        requestAnimationFrame(animateRing);

        document.addEventListener('mouseover', (e) => {
            const interactive = e.target.closest('a, button, .project-media, .skill-card, input, select, textarea');
            document.body.classList.toggle('cursor-hover', Boolean(interactive));
        });
    }

    // Magnetic buttons
    document.querySelectorAll('.magnetic').forEach((btn) => {
        const strength = parseFloat(btn.dataset.strength || '0.2');
        btn.addEventListener('pointermove', (e) => {
            const rect = btn.getBoundingClientRect();
            const dx = e.clientX - (rect.left + rect.width / 2);
            const dy = e.clientY - (rect.top + rect.height / 2);
            btn.style.transform = `translate3d(${dx * strength}px, ${dy * strength}px, 0)`;
        });
        btn.addEventListener('pointerleave', () => {
            btn.style.transform = '';
        });
    });

    // 3D Tilt + Radial Spotlight Glare
    document.querySelectorAll('.tilt-card').forEach((card) => {
        const maxTilt = parseFloat(card.dataset.tiltMax || '8');
        card.addEventListener('pointermove', (e) => {
            const rect = card.getBoundingClientRect();
            const px = (e.clientX - rect.left) / rect.width;
            const py = (e.clientY - rect.top) / rect.height;
            const rotY = (px - 0.5) * maxTilt * 2;
            const rotX = (0.5 - py) * maxTilt * 2;
            card.style.transform = `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateZ(0)`;
            card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
            card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
        });
        card.addEventListener('pointerleave', () => {
            card.style.transform = '';
        });
    });

    // Hero floating software elements parallax
    const hero = document.getElementById('home');
    const floaters = Array.from(document.querySelectorAll('.floater'));
    if (hero && floaters.length) {
        hero.addEventListener('pointermove', (e) => {
            const rect = hero.getBoundingClientRect();
            const nx = (e.clientX - rect.left) / rect.width - 0.5;
            const ny = (e.clientY - rect.top) / rect.height - 0.5;
            floaters.forEach((f) => {
                const depth = parseFloat(f.dataset.depth || '20');
                f.style.marginLeft = `${(nx * depth).toFixed(1)}px`;
                f.style.marginTop = `${(ny * depth).toFixed(1)}px`;
            });
        }, { passive: true });
    }
}

/* ----------------------------------------------------------
   6. HERO BACKGROUND VIDEO (Synchronized 2-layer, optimized)
   ---------------------------------------------------------- */
function initHeroVideo() {
    const bgVid = document.getElementById('heroVideoBg');
    const mainVid = document.getElementById('heroVideoMain');
    const toggleBtn = document.getElementById('bgVideoToggle');
    const toggleLabel = document.getElementById('bgVideoLabel');
    const heroSection = document.getElementById('home');

    if (!bgVid || !mainVid) return;

    let userPaused = REDUCED_MOTION;

    function playBoth() {
        mainVid.muted = true;
        bgVid.muted = true;
        const p1 = mainVid.play();
        const p2 = bgVid.play();
        if (p1 && typeof p1.catch === 'function') p1.catch(() => { });
        if (p2 && typeof p2.catch === 'function') p2.catch(() => { });
        updateToggleUI(false);
    }

    function pauseBoth() {
        mainVid.pause();
        bgVid.pause();
        updateToggleUI(true);
    }

    function updateToggleUI(paused) {
        if (!toggleBtn || !toggleLabel) return;
        toggleBtn.classList.toggle('is-paused', paused);
        toggleBtn.setAttribute('aria-pressed', String(paused));
        toggleLabel.textContent = paused ? 'BG Reel: Paused' : 'BG Reel: Playing';
    }

    // Keep blurred fill layer locked to main video time
    let lastSync = 0;
    mainVid.addEventListener('timeupdate', () => {
        const now = performance.now();
        if (now - lastSync < 900) return;
        lastSync = now;
        if (Math.abs(bgVid.currentTime - mainVid.currentTime) > 0.25) {
            try { bgVid.currentTime = mainVid.currentTime; } catch (_) { }
        }
    });

    if (userPaused) {
        pauseBoth();
    } else {
        playBoth();
    }

    toggleBtn?.addEventListener('click', () => {
        userPaused = !userPaused;
        if (userPaused) pauseBoth();
        else playBoth();
    });

    // Pause automatically when scrolled past hero to save GPU/battery
    if ('IntersectionObserver' in window && heroSection) {
        const obs = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (userPaused) return;
                if (entry.isIntersecting) playBoth();
                else pauseBoth();
            });
        }, { threshold: 0.05 });
        obs.observe(heroSection);
    }
}

/* ----------------------------------------------------------
   7. PORTFOLIO GALLERY, FILTER & MODAL LIGHTBOX
   ---------------------------------------------------------- */
function initPortfolio(loadEditorFromUrl) {
    const grid = document.getElementById('workGrid');
    const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
    const modal = document.getElementById('projectModal');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const modalMediaStage = document.getElementById('modalMediaStage');
    const modalCategory = document.getElementById('modalCategory');
    const modalSpecs = document.getElementById('modalSpecs');
    const modalTitle = document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDesc');
    const modalTags = document.getElementById('modalTags');
    const modalFullscreenBtn = document.getElementById('modalFullscreenBtn');
    const modalOpenEditorBtn = document.getElementById('modalOpenEditorBtn');

    if (!grid) return;

    let activeModalItem = null;

    function createCardHTML(item) {
        const cats = item.categories.join(' ');
        const featuredClass = item.featured ? ' is-featured' : '';
        const containClass = item.containImage ? ' is-contain' : '';

        let mediaContent = '';
        if (item.type === 'video') {
            mediaContent = `
                <video muted loop playsinline preload="metadata" tabindex="-1">
                    <source src="${item.src}" type="video/mp4">
                </video>
                <div class="project-play-circle" aria-hidden="true">
                    <svg viewBox="0 0 16 16" width="18" height="18" fill="currentColor"><path d="M4 2.8L13 8L4 13.2V2.8Z"/></svg>
                </div>
            `;
        } else if (item.type === 'image') {
            mediaContent = `<img src="${item.src}" alt="${item.title}" loading="lazy">`;
        } else {
            mediaContent = `
                <div class="project-placeholder-art">
                    <span class="project-placeholder-badge">ARCHIVE SLOT</span>
                    <span class="project-placeholder-path">${item.folderHint}</span>
                </div>
            `;
        }

        const realBadge = item.isRealAsset ? `<span class="project-real-pill">REAL ASSET</span>` : '';
        const hint = item.type === 'video'
            ? 'HOVER TO PREVIEW · CLICK TO WATCH'
            : item.type === 'image'
                ? 'CLICK TO INSPECT FULL RESOLUTION'
                : 'READY FOR FUTURE UPLOAD';

        const actionLabel = item.type === 'placeholder' ? 'DETAILS →' : 'OPEN PREVIEW ↗';

        return `
            <article class="project-card${featuredClass}${containClass}" data-id="${item.id}" data-cats="${cats}">
                <div class="project-media" role="button" tabindex="0" aria-label="Preview ${item.title}">
                    ${mediaContent}
                    <div class="project-overlay">
                        <div class="project-overlay-top">
                            <span class="project-cat-pill">${item.categoryLabel}</span>
                            ${realBadge}
                        </div>
                        <span class="project-hover-hint">${hint}</span>
                    </div>
                </div>
                <div class="project-body">
                    <h3>${item.title}</h3>
                    <p>${item.description}</p>
                    <div class="project-footer">
                        <span>${item.specs}</span>
                        <button type="button" class="project-open-btn" data-open-id="${item.id}">${actionLabel}</button>
                    </div>
                </div>
            </article>
        `;
    }

    function renderGrid(filter = 'all') {
        const items = filter === 'all'
            ? PORTFOLIO_ITEMS
            : PORTFOLIO_ITEMS.filter((item) => item.categories.includes(filter));

        grid.innerHTML = items.map(createCardHTML).join('');

        // Bind hover preview for video cards
        grid.querySelectorAll('.project-card').forEach((card) => {
            const vid = card.querySelector('video');
            if (vid && FINE_POINTER && !REDUCED_MOTION) {
                card.addEventListener('pointerenter', () => {
                    const p = vid.play();
                    if (p && typeof p.catch === 'function') p.catch(() => { });
                });
                card.addEventListener('pointerleave', () => {
                    vid.pause();
                });
            }

            const id = card.dataset.id;
            const media = card.querySelector('.project-media');
            const openBtn = card.querySelector('.project-open-btn');

            const openHandler = () => {
                const item = PORTFOLIO_ITEMS.find((i) => i.id === id);
                if (item) openModal(item);
            };

            media?.addEventListener('click', openHandler);
            media?.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openHandler();
                }
            });
            openBtn?.addEventListener('click', openHandler);
        });
    }

    function openModal(item) {
        if (!modal) return;
        activeModalItem = item;
        modalCategory.textContent = item.categoryLabel;
        modalSpecs.textContent = item.specs;
        modalTitle.textContent = item.title;
        modalDesc.textContent = item.description;
        modalTags.innerHTML = (item.tags || []).map((t) => `<span>${t}</span>`).join('');

        modalMediaStage.innerHTML = '';
        modalFullscreenBtn.hidden = true;
        modalOpenEditorBtn.hidden = true;

        if (item.type === 'video') {
            const video = document.createElement('video');
            video.src = item.src;
            video.controls = true;
            video.autoplay = true;
            video.playsInline = true;
            video.setAttribute('aria-label', item.title);
            modalMediaStage.appendChild(video);
            modalFullscreenBtn.hidden = false;
            modalOpenEditorBtn.hidden = false;
        } else if (item.type === 'image') {
            const img = document.createElement('img');
            img.src = item.src;
            img.alt = item.title;
            modalMediaStage.appendChild(img);
            modalFullscreenBtn.hidden = false;
        } else {
            modalMediaStage.innerHTML = `
                <div class="project-placeholder-art" style="min-height: 260px; width: 100%;">
                    <span class="project-placeholder-badge">EMPTY ARCHIVE SLOT</span>
                    <span class="project-placeholder-path">Add files to ${item.folderHint}</span>
                    <p style="font-size:13px; color:#B6BCD6; max-width:420px; margin-top:6px;">
                        Then register a new entry inside <code>PORTFOLIO_ITEMS</code> in <code>script.js</code>.
                    </p>
                </div>
            `;
        }

        modal.hidden = false;
        document.body.classList.add('modal-open');
        modalCloseBtn?.focus();
    }

    function closeModal() {
        if (!modal || modal.hidden) return;
        const vid = modalMediaStage.querySelector('video');
        if (vid) {
            vid.pause();
            vid.src = '';
        }
        modal.hidden = true;
        document.body.classList.remove('modal-open');
        activeModalItem = null;
    }

    filterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            filterBtns.forEach((b) => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');
            renderGrid(btn.dataset.filter || 'all');
        });
    });

    modalCloseBtn?.addEventListener('click', closeModal);
    modal?.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    modalFullscreenBtn?.addEventListener('click', () => {
        const el = modalMediaStage.querySelector('video, img');
        if (!el) return;
        if (el.requestFullscreen) el.requestFullscreen();
        else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
    });

    modalOpenEditorBtn?.addEventListener('click', () => {
        if (activeModalItem?.type === 'video' && loadEditorFromUrl) {
            const url = activeModalItem.src;
            const title = activeModalItem.title;
            closeModal();
            loadEditorFromUrl(url, title);
            document.getElementById('editor')?.scrollIntoView({ behavior: REDUCED_MOTION ? 'auto' : 'smooth' });
        }
    });

    // Hero portrait Watch Reel button opens featured video modal
    document.getElementById('openHeroReelBtn')?.addEventListener('click', () => {
        const reel = PORTFOLIO_ITEMS.find((i) => i.id === 'featured-showreel');
        if (reel) openModal(reel);
    });

    renderGrid('all');
}

/* ----------------------------------------------------------
   8. INTERACTIVE BROWSER VIDEO EDITOR (Cut Studio)
   HTML5 Video + Canvas Crop/Pan/Zoom + Trim Handles + MediaRecorder WebM
   ---------------------------------------------------------- */
function initVideoEditor() {
    const fileInput = document.getElementById('editorFileInput');
    const uploadBtn = document.getElementById('editorUploadBtn');
    const emptyUploadBtn = document.getElementById('editorEmptyUploadBtn');
    const loadSampleBtn = document.getElementById('editorLoadSampleBtn');
    const emptySampleBtn = document.getElementById('editorEmptySampleBtn');
    const fileNameEl = document.getElementById('editorFileName');
    const stage = document.getElementById('editorStage');
    const emptyState = document.getElementById('editorEmpty');
    const video = document.getElementById('editorVideo');
    const canvas = document.getElementById('editorCanvas');
    const ctx = canvas ? canvas.getContext('2d') : null;

    const back5Btn = document.getElementById('editorBack5Btn');
    const playBtn = document.getElementById('editorPlayBtn');
    const playIcon = document.getElementById('editorPlayIcon');
    const fwd5Btn = document.getElementById('editorFwd5Btn');
    const muteBtn = document.getElementById('editorMuteBtn');
    const volSlider = document.getElementById('editorVolume');
    const curTimeEl = document.getElementById('editorCurrentTime');
    const durTimeEl = document.getElementById('editorDuration');
    const trimSummaryEl = document.getElementById('editorTrimSummary');

    const timelineTrack = document.getElementById('timelineTrack');
    const activeRange = document.getElementById('timelineActiveRange');
    const handleStart = document.getElementById('trimHandleStart');
    const handleEnd = document.getElementById('trimHandleEnd');
    const playhead = document.getElementById('timelinePlayhead');
    const trimStartLabel = document.getElementById('trimStartLabel');
    const trimEndLabel = document.getElementById('trimEndLabel');
    const trimDurLabel = document.getElementById('trimDurationLabel');
    const setTrimStartBtn = document.getElementById('setTrimStartBtn');
    const setTrimEndBtn = document.getElementById('setTrimEndBtn');
    const resetTrimBtn = document.getElementById('resetTrimBtn');

    const speedPills = Array.from(document.querySelectorAll('#speedPills .pill-btn'));
    const speedSelect = document.getElementById('editorSpeed');
    const cropPills = Array.from(document.querySelectorAll('#cropPresets .pill-btn'));
    const zoomSlider = document.getElementById('cropZoom');
    const panXSlider = document.getElementById('cropPanX');
    const panYSlider = document.getElementById('cropPanY');
    const zoomVal = document.getElementById('cropZoomVal');
    const panXVal = document.getElementById('cropPanXVal');
    const panYVal = document.getElementById('cropPanYVal');
    const loopTrimCheck = document.getElementById('editorLoopTrim');
    const exportBtn = document.getElementById('editorExportBtn');
    const statusMsg = document.getElementById('editorStatusMsg');

    const exportOverlay = document.getElementById('editorExportOverlay');
    const exportStatusText = document.getElementById('exportStatusText');
    const exportProgressFill = document.getElementById('exportProgressFill');
    const cancelExportBtn = document.getElementById('editorCancelExportBtn');

    if (!video || !canvas || !ctx) return null;

    let objectUrl = null;
    let duration = 0;
    let trimStart = 0;
    let trimEnd = 0;
    let cropMode = 'original';
    let cropZoom = 1;
    let panX = 0.5;
    let panY = 0.5;
    let playbackRate = 1;
    let isLoaded = false;
    let isExporting = false;
    let exportRecorder = null;
    let exportCancelFlag = false;
    let rafId = null;

    const controlEls = [
        back5Btn, playBtn, fwd5Btn, muteBtn, volSlider,
        setTrimStartBtn, setTrimEndBtn, resetTrimBtn,
        zoomSlider, panXSlider, panYSlider, loopTrimCheck, exportBtn,
        ...speedPills, ...cropPills
    ];

    function setControlsEnabled(enabled) {
        controlEls.forEach((el) => { if (el) el.disabled = !enabled; });
    }

    function setStatus(msg) {
        if (statusMsg) statusMsg.textContent = msg;
    }

    function updatePlayIcon() {
        if (!playIcon) return;
        playIcon.innerHTML = video.paused
            ? '<path d="M4 2.5L13 8L4 13.5V2.5Z"/>'
            : '<rect x="3.5" y="2.5" width="3.5" height="11" rx="1"/><rect x="9" y="2.5" width="3.5" height="11" rx="1"/>';
    }

    function computeCropRect() {
        const vw = video.videoWidth || 1280;
        const vh = video.videoHeight || 720;
        const sourceAspect = vw / vh;

        let targetAspect = sourceAspect;
        if (cropMode === '16:9') targetAspect = 16 / 9;
        else if (cropMode === '9:16') targetAspect = 9 / 16;
        else if (cropMode === '1:1') targetAspect = 1;
        else if (cropMode === '4:5') targetAspect = 4 / 5;

        let baseW, baseH;
        if (sourceAspect > targetAspect) {
            baseH = vh;
            baseW = vh * targetAspect;
        } else {
            baseW = vw;
            baseH = vw / targetAspect;
        }

        const sw = baseW / cropZoom;
        const sh = baseH / cropZoom;
        const maxX = Math.max(0, vw - sw);
        const maxY = Math.max(0, vh - sh);
        const sx = maxX * panX;
        const sy = maxY * panY;

        // Output canvas capped cleanly at 1280px max dimension for smooth browser performance
        const maxDim = 1280;
        let dw, dh;
        if (targetAspect >= 1) {
            dw = Math.min(maxDim, Math.round(baseW));
            dh = Math.round(dw / targetAspect);
        } else {
            dh = Math.min(maxDim, Math.round(baseH));
            dw = Math.round(dh * targetAspect);
        }

        return { sx, sy, sw, sh, dw: Math.max(2, dw), dh: Math.max(2, dh) };
    }

    function renderFrame() {
        if (!isLoaded || !video.videoWidth) return;
        const { sx, sy, sw, sh, dw, dh } = computeCropRect();
        if (canvas.width !== dw || canvas.height !== dh) {
            canvas.width = dw;
            canvas.height = dh;
        }
        try {
            ctx.drawImage(video, sx, sy, sw, sh, 0, 0, dw, dh);
        } catch (_) { }
    }

    function updateTimelineUI() {
        if (!duration) return;
        const startPct = (trimStart / duration) * 100;
        const endPct = (trimEnd / duration) * 100;
        const curPct = clamp((video.currentTime / duration) * 100, 0, 100);

        if (activeRange) {
            activeRange.style.left = `${startPct}%`;
            activeRange.style.right = `${100 - endPct}%`;
        }
        if (handleStart) handleStart.style.left = `${startPct}%`;
        if (handleEnd) handleEnd.style.left = `${endPct}%`;
        if (playhead) playhead.style.left = `${curPct}%`;

        curTimeEl.textContent = formatTime(video.currentTime);
        durTimeEl.textContent = formatTime(duration);
        trimStartLabel.textContent = formatTime(trimStart);
        trimEndLabel.textContent = formatTime(trimEnd);
        const len = Math.max(0, trimEnd - trimStart);
        trimDurLabel.textContent = formatTime(len);
        trimSummaryEl.textContent = `Trim: ${formatTime(len)}`;
    }

    function loopRender() {
        if (isLoaded) {
            renderFrame();
            updateTimelineUI();

            if (!video.paused && !isExporting) {
                if (loopTrimCheck.checked && video.currentTime >= trimEnd) {
                    video.currentTime = trimStart;
                } else if (!loopTrimCheck.checked && video.currentTime >= trimEnd) {
                    video.pause();
                    video.currentTime = trimEnd;
                    updatePlayIcon();
                }
            }
        }
        rafId = requestAnimationFrame(loopRender);
    }

    function loadSource(src, label, isBlob = false) {
        if (isExporting) return;
        if (objectUrl && isBlob) {
            URL.revokeObjectURL(objectUrl);
            objectUrl = null;
        }
        if (isBlob) objectUrl = src;

        video.pause();
        video.src = src;
        video.load();
        if (fileNameEl) fileNameEl.textContent = label;
        setStatus('Loading video metadata…');
    }

    video.addEventListener('loadedmetadata', () => {
        duration = video.duration || 0;
        trimStart = 0;
        trimEnd = duration;
        isLoaded = true;
        emptyState.hidden = true;
        canvas.classList.add('is-active');
        setControlsEnabled(true);
        video.playbackRate = playbackRate;
        video.volume = parseFloat(volSlider.value);
        video.currentTime = 0;
        renderFrame();
        updateTimelineUI();
        updatePlayIcon();
        setStatus(`Loaded ${video.videoWidth}×${video.videoHeight} · ${formatTime(duration)}`);
        if (!rafId) loopRender();
    });

    video.addEventListener('seeked', () => {
        renderFrame();
        updateTimelineUI();
    });

    video.addEventListener('play', updatePlayIcon);
    video.addEventListener('pause', updatePlayIcon);
    video.addEventListener('error', () => {
        setStatus('Could not decode this video format in your browser.');
        showToast('Video codec not supported by browser.');
    });

    // File Upload & Drag-Drop
    const openPicker = () => fileInput?.click();
    uploadBtn?.addEventListener('click', openPicker);
    emptyUploadBtn?.addEventListener('click', openPicker);

    fileInput?.addEventListener('change', (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const url = URL.createObjectURL(file);
        loadSource(url, file.name, true);
        fileInput.value = '';
    });

    const loadSample = () => loadSource('./assets/edit.mp4', 'edit.mp4 (featured reel)', false);
    loadSampleBtn?.addEventListener('click', loadSample);
    emptySampleBtn?.addEventListener('click', loadSample);

    ['dragenter', 'dragover'].forEach((ev) => {
        stage?.addEventListener(ev, (e) => {
            e.preventDefault();
            stage.classList.add('drag-over');
        });
    });
    ['dragleave', 'drop'].forEach((ev) => {
        stage?.addEventListener(ev, (e) => {
            e.preventDefault();
            stage.classList.remove('drag-over');
        });
    });
    stage?.addEventListener('drop', (e) => {
        const file = e.dataTransfer?.files?.[0];
        if (file && file.type.startsWith('video/')) {
            loadSource(URL.createObjectURL(file), file.name, true);
        } else {
            showToast('Please drop a valid video file.');
        }
    });

    // Transport Controls
    playBtn?.addEventListener('click', () => {
        if (!isLoaded) return;
        if (video.paused) {
            if (video.currentTime < trimStart || video.currentTime >= trimEnd - 0.05) {
                video.currentTime = trimStart;
            }
            video.play().catch(() => { });
        } else {
            video.pause();
        }
    });

    back5Btn?.addEventListener('click', () => {
        video.currentTime = clamp(video.currentTime - 5, 0, duration);
    });
    fwd5Btn?.addEventListener('click', () => {
        video.currentTime = clamp(video.currentTime + 5, 0, duration);
    });

    muteBtn?.addEventListener('click', () => {
        video.muted = !video.muted;
        muteBtn.style.opacity = video.muted ? '0.5' : '1';
    });

    volSlider?.addEventListener('input', () => {
        video.volume = parseFloat(volSlider.value);
        if (video.volume > 0 && video.muted) {
            video.muted = false;
            muteBtn.style.opacity = '1';
        }
    });

    // Playback Speed
    function setSpeed(val) {
        playbackRate = val;
        video.playbackRate = val;
        if (speedSelect) speedSelect.value = String(val);
        speedPills.forEach((p) => p.classList.toggle('active', parseFloat(p.dataset.speed) === val));
    }
    speedPills.forEach((p) => p.addEventListener('click', () => setSpeed(parseFloat(p.dataset.speed))));

    // Crop & Pan/Zoom
    cropPills.forEach((p) => {
        p.addEventListener('click', () => {
            cropMode = p.dataset.crop || 'original';
            cropPills.forEach((btn) => btn.classList.toggle('active', btn === p));
            renderFrame();
        });
    });

    zoomSlider?.addEventListener('input', () => {
        cropZoom = parseFloat(zoomSlider.value);
        zoomVal.textContent = `${cropZoom.toFixed(2)}×`;
        renderFrame();
    });

    panXSlider?.addEventListener('input', () => {
        panX = parseFloat(panXSlider.value) / 100;
        panXVal.textContent = `${panXSlider.value}%`;
        renderFrame();
    });

    panYSlider?.addEventListener('input', () => {
        panY = parseFloat(panYSlider.value) / 100;
        panYVal.textContent = `${panYSlider.value}%`;
        renderFrame();
    });

    // Trim quick buttons
    setTrimStartBtn?.addEventListener('click', () => {
        trimStart = clamp(video.currentTime, 0, Math.max(0, trimEnd - 0.25));
        updateTimelineUI();
    });
    setTrimEndBtn?.addEventListener('click', () => {
        trimEnd = clamp(video.currentTime, Math.min(duration, trimStart + 0.25), duration);
        updateTimelineUI();
    });
    resetTrimBtn?.addEventListener('click', () => {
        trimStart = 0;
        trimEnd = duration;
        updateTimelineUI();
    });

    // Interactive Timeline Dragging (Scrub + Trim Handles)
    let dragMode = null;
    function getTrackTime(clientX) {
        const rect = timelineTrack.getBoundingClientRect();
        const ratio = clamp((clientX - rect.left) / rect.width, 0, 1);
        return ratio * duration;
    }

    timelineTrack?.addEventListener('pointerdown', (e) => {
        if (!isLoaded || isExporting) return;
        if (e.target === handleStart) dragMode = 'start';
        else if (e.target === handleEnd) dragMode = 'end';
        else dragMode = 'scrub';

        timelineTrack.setPointerCapture(e.pointerId);
        const t = getTrackTime(e.clientX);
        if (dragMode === 'start') {
            trimStart = clamp(t, 0, Math.max(0, trimEnd - 0.25));
            video.currentTime = trimStart;
        } else if (dragMode === 'end') {
            trimEnd = clamp(t, Math.min(duration, trimStart + 0.25), duration);
            video.currentTime = trimEnd;
        } else {
            video.currentTime = t;
        }
        updateTimelineUI();
    });

    timelineTrack?.addEventListener('pointermove', (e) => {
        if (!dragMode || !isLoaded) return;
        const t = getTrackTime(e.clientX);
        if (dragMode === 'start') {
            trimStart = clamp(t, 0, Math.max(0, trimEnd - 0.25));
            video.currentTime = trimStart;
        } else if (dragMode === 'end') {
            trimEnd = clamp(t, Math.min(duration, trimStart + 0.25), duration);
            video.currentTime = trimEnd;
        } else {
            video.currentTime = t;
        }
        updateTimelineUI();
    });

    timelineTrack?.addEventListener('pointerup', () => { dragMode = null; });
    timelineTrack?.addEventListener('pointercancel', () => { dragMode = null; });

    // Real Browser Export (Canvas captureStream + MediaRecorder -> .webm)
    function pickSupportedMime() {
        const candidates = [
            'video/webm;codecs=vp9,opus',
            'video/webm;codecs=vp8,opus',
            'video/webm;codecs=vp9',
            'video/webm;codecs=vp8',
            'video/webm'
        ];
        if (typeof MediaRecorder === 'undefined') return '';
        return candidates.find((m) => MediaRecorder.isTypeSupported(m)) || '';
    }

    cancelExportBtn?.addEventListener('click', () => {
        exportCancelFlag = true;
        if (exportRecorder && exportRecorder.state !== 'inactive') {
            exportRecorder.stop();
        }
    });

    exportBtn?.addEventListener('click', async () => {
        if (!isLoaded || isExporting) return;

        if (typeof canvas.captureStream !== 'function' || typeof MediaRecorder === 'undefined') {
            setStatus('WebM export requires MediaRecorder + canvas.captureStream (Chrome/Edge/Firefox).');
            showToast('Browser does not support local WebM export.');
            return;
        }

        const mimeType = pickSupportedMime();
        if (!mimeType) {
            setStatus('No supported WebM recording codec found in this browser.');
            return;
        }

        const clipLen = trimEnd - trimStart;
        if (clipLen < 0.2) {
            setStatus('Select a trim range longer than 0.2 seconds.');
            return;
        }

        isExporting = true;
        exportCancelFlag = false;
        video.pause();
        video.currentTime = trimStart;

        await new Promise((res) => {
            const onSeek = () => { video.removeEventListener('seeked', onSeek); res(); };
            video.addEventListener('seeked', onSeek);
            setTimeout(res, 250);
        });

        renderFrame();

        let stream;
        try {
            stream = canvas.captureStream(30);
        } catch (err) {
            isExporting = false;
            setStatus('Canvas export blocked by browser security (try uploading via file picker or running localhost).');
            return;
        }

        // Attempt audio capture if supported and unmuted
        try {
            const vStream = video.captureStream ? video.captureStream() : (video.mozCaptureStream ? video.mozCaptureStream() : null);
            if (vStream && !video.muted) {
                vStream.getAudioTracks().forEach((track) => stream.addTrack(track));
            }
        } catch (_) { }

        const chunks = [];
        try {
            exportRecorder = new MediaRecorder(stream, { mimeType, videoBitsPerSecond: 4_000_000 });
        } catch (_) {
            exportRecorder = new MediaRecorder(stream);
        }

        exportOverlay.hidden = false;
        exportProgressFill.style.width = '0%';
        exportStatusText.textContent = `Exporting ${formatTime(clipLen)} clip (${cropMode})…`;

        exportRecorder.ondataavailable = (ev) => {
            if (ev.data && ev.data.size > 0) chunks.push(ev.data);
        };

        exportRecorder.onstop = () => {
            exportOverlay.hidden = true;
            isExporting = false;
            video.pause();
            updatePlayIcon();
            stream.getTracks().forEach((t) => t.stop());

            if (exportCancelFlag || !chunks.length) {
                setStatus('Export cancelled.');
                return;
            }

            const blob = new Blob(chunks, { type: mimeType || 'video/webm' });
            const dlUrl = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = dlUrl;
            a.download = `sqkshi-edit-${Date.now()}.webm`;
            document.body.appendChild(a);
            a.click();
            a.remove();
            setTimeout(() => URL.revokeObjectURL(dlUrl), 4000);
            setStatus(`Export complete! Downloaded ${(blob.size / (1024 * 1024)).toFixed(2)} MB WebM.`);
            showToast('WebM clip downloaded!');
        };

        exportRecorder.start(150);
        try {
            await video.play();
        } catch (_) {
            exportCancelFlag = true;
            exportRecorder.stop();
            setStatus('Playback blocked while exporting. Click play once and try again.');
            return;
        }

        const monitor = setInterval(() => {
            if (!isExporting || exportCancelFlag) {
                clearInterval(monitor);
                return;
            }
            const pct = clamp(((video.currentTime - trimStart) / clipLen) * 100, 0, 100);
            exportProgressFill.style.width = `${pct.toFixed(1)}%`;
            exportStatusText.textContent = `Exporting trimmed WebM… ${Math.round(pct)}%`;

            if (video.currentTime >= trimEnd || video.ended) {
                clearInterval(monitor);
                video.pause();
                if (exportRecorder && exportRecorder.state !== 'inactive') {
                    exportRecorder.stop();
                }
            }
        }, 80);
    });

    return { loadSource };
}

/* ----------------------------------------------------------
   9. SWARM REBUILD / INTERACTIVE 3D EXPERIENCE (Three.js)
   ---------------------------------------------------------- */
function initSwarm3D() {
    const canvas = document.getElementById('swarmCanvas');
    const fallback = document.getElementById('swarmFallback');
    const statusLabel = document.getElementById('swarmStatusLabel');
    const modeReadout = document.getElementById('swarmModeReadout');
    const shapeBtns = Array.from(document.querySelectorAll('.swarm-shape-group .swarm-btn'));
    const forceBtn = document.getElementById('swarmForceToggle');
    const rebuildBtn = document.getElementById('swarmRebuildBtn');

    if (!canvas) return;

    if (typeof window.THREE === 'undefined' || REDUCED_MOTION) {
        if (fallback) fallback.hidden = false;
        if (statusLabel) statusLabel.textContent = REDUCED_MOTION ? 'REDUCED MOTION ACTIVE' : 'WEBGL UNAVAILABLE';
        return;
    }

    const THREE = window.THREE;
    const isMobile = window.innerWidth < 768;
    const COUNT = isMobile ? 1200 : 2500;

    let renderer;
    try {
        renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch (_) {
        if (fallback) fallback.hidden = false;
        return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(52, 1, 0.1, 100);
    camera.position.set(0, 0, 14.5);

    // Subtle rotating 3D geometric frames for cinematic depth
    const accentGroup = new THREE.Group();
    const icoGeo = new THREE.IcosahedronGeometry(3.8, 1);
    const icoMat = new THREE.MeshBasicMaterial({
        color: 0x8DB9F0,
        wireframe: true,
        transparent: true,
        opacity: 0.14
    });
    accentGroup.add(new THREE.Mesh(icoGeo, icoMat));

    const ringGeo = new THREE.TorusGeometry(5.6, 0.02, 8, 96);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xF5B69E, transparent: true, opacity: 0.24 });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI * 0.35;
    accentGroup.add(ringMesh);
    scene.add(accentGroup);

    // Generate soft glowing circle sprite texture
    function makeSpriteTexture() {
        const c = document.createElement('canvas');
        c.width = 64;
        c.height = 64;
        const g = c.getContext('2d');
        const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
        grad.addColorStop(0, 'rgba(233,232,248,1)');
        grad.addColorStop(0.32, 'rgba(141,185,240,0.82)');
        grad.addColorStop(0.68, 'rgba(245,182,158,0.22)');
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        g.fillStyle = grad;
        g.fillRect(0, 0, 64, 64);
        const tex = new THREE.CanvasTexture(c);
        return tex;
    }

    const positions = new Float32Array(COUNT * 3);
    const velocities = new Float32Array(COUNT * 3);
    const targets = new Float32Array(COUNT * 3);
    const colors = new Float32Array(COUNT * 3);

    const colorPurple = new THREE.Color('#F5B69E');
    const colorRoyal = new THREE.Color('#7d75ecea');
    const colorCyan = new THREE.Color('#8DB9F0');
    const tempColor = new THREE.Color();

    for (let i = 0; i < COUNT; i++) {
        const i3 = i * 3;
        positions[i3] = (Math.random() - 0.5) * 20;
        positions[i3 + 1] = (Math.random() - 0.5) * 12;
        positions[i3 + 2] = (Math.random() - 0.5) * 10;

        const r = Math.random();
        if (r < 0.35) tempColor.copy(colorCyan);
        else if (r < 0.72) tempColor.copy(colorPurple);
        else tempColor.copy(colorRoyal);

        colors[i3] = tempColor.r;
        colors[i3 + 1] = tempColor.g;
        colors[i3 + 2] = tempColor.b;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));


    const material = new THREE.PointsMaterial({
        size: isMobile ? 0.30 : 0.27,
        map: makeSpriteTexture(),
        vertexColors: true,
        transparent: true,
        opacity: 1.0,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        sizeAttenuation: true
    });


    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // Shape generators
    function sampleTextTargets(word) {
        const oc = document.createElement('canvas');
        oc.width = 760;
        oc.height = 200;
        const g = oc.getContext('2d');
        g.fillStyle = '#000';
        g.fillRect(0, 0, oc.width, oc.height);
        g.fillStyle = '#fff';
        g.font = '800 132px "Space Grotesk", "Manrope", sans-serif';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText(word, oc.width / 2, oc.height / 2);

        const data = g.getImageData(0, 0, oc.width, oc.height).data;
        const pts = [];
        const step = isMobile ? 4 : 3;
        for (let y = 0; y < oc.height; y += step) {
            for (let x = 0; x < oc.width; x += step) {
                const alpha = data[(y * oc.width + x) * 4];
                if (alpha > 128) {
                    pts.push([
                        (x / oc.width - 0.5) * 14.5,
                        -(y / oc.height - 0.5) * 3.9
                    ]);
                }
            }
        }
        return pts;
    }

    let cachedTextPts = sampleTextTargets('SQKSHI');
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
            const refreshed = sampleTextTargets('SQKSHI');
            if (refreshed.length) {
                cachedTextPts = refreshed;
                if (currentShape === 'text') assignShape('text');
            }
        }).catch(() => { });
    }

    const SHAPE_LABELS = {
        text: 'BYSQKSHI',
        aperture: 'APERTURE',
        sphere: 'SPHERE',
        wave: 'WAVE',
        free: 'FREE SWARM'
    };

    function assignShape(shape) {
        currentShape = shape;
        if (modeReadout) modeReadout.textContent = `SHAPE: ${SHAPE_LABELS[shape] || shape.toUpperCase()}`;

        for (let i = 0; i < COUNT; i++) {
            const i3 = i * 3;
            let tx = 0, ty = 0, tz = 0;

            if (shape === 'text' && cachedTextPts.length) {
                const p = cachedTextPts[i % cachedTextPts.length];
                tx = p[0] + (Math.random() - 0.5) * 0.08;
                ty = p[1] + (Math.random() - 0.5) * 0.08;
                tz = (Math.random() - 0.5) * 0.7;
            } else if (shape === 'aperture') {
                const a = (i / COUNT) * Math.PI * 2;
                const band = i % 3;
                const r = band === 0 ? 4.4 : (band === 1 ? 2.5 : 3.45 + Math.sin(a * 6) * 0.35);
                tx = Math.cos(a) * r + (Math.random() - 0.5) * 0.16;
                ty = Math.sin(a) * r + (Math.random() - 0.5) * 0.16;
                tz = Math.sin(a * 6) * 0.8 + (Math.random() - 0.5) * 0.25;
            } else if (shape === 'sphere') {
                const phi = Math.acos(1 - (2 * (i + 0.5)) / COUNT);
                const theta = Math.PI * (1 + Math.sqrt(5)) * i;
                const r = 4.3;
                tx = r * Math.sin(phi) * Math.cos(theta);
                ty = r * Math.cos(phi);
                tz = r * Math.sin(phi) * Math.sin(theta);
            } else if (shape === 'wave') {
                const x = ((i / COUNT) - 0.5) * 16.5;
                const lane = (i % 9) - 4;
                tx = x;
                ty = Math.sin(x * 0.75 + lane * 0.35) * 2.2 + lane * 0.18;
                tz = lane * 0.65 + Math.cos(x * 0.5) * 1.1;
            } else {
                const r = 3 + Math.random() * 5.2;
                const theta = Math.random() * Math.PI * 2;
                const phi = Math.acos(2 * Math.random() - 1);
                tx = r * Math.sin(phi) * Math.cos(theta);
                ty = r * Math.sin(phi) * Math.sin(theta) * 0.65;
                tz = r * Math.cos(phi) * 0.8;
            }

            targets[i3] = tx;
            targets[i3 + 1] = ty;
            targets[i3 + 2] = tz;
        }
    }

    let currentShape = 'text';
    let repelMode = false;
    let pointerActive = false;
    const pointerWorld = new THREE.Vector3(0, 0, 0);
    let inView = true;

    assignShape('text');

    function resize() {
        const rect = canvas.parentElement.getBoundingClientRect();
        const w = Math.max(1, rect.width);
        const h = Math.max(1, rect.height);
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.position.z = w < 640 ? 19.5 : 14.2;
        camera.updateProjectionMatrix();
    }
    resize();
    window.addEventListener('resize', resize);

    // Pointer interaction
    canvas.addEventListener('pointermove', (e) => {
        const rect = canvas.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        const vec = new THREE.Vector3(nx, ny, 0.5).unproject(camera);
        const dir = vec.sub(camera.position).normalize();
        const dist = -camera.position.z / dir.z;
        pointerWorld.copy(camera.position).add(dir.multiplyScalar(dist));
        pointerActive = true;
    }, { passive: true });


    // CLICK / TOUCH PARTICLE EXPLOSION
    canvas.addEventListener('pointerdown', (e) => {
        const rect = canvas.getBoundingClientRect();

        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;

        const vec = new THREE.Vector3(nx, ny, 0.5).unproject(camera);
        const dir = vec.sub(camera.position).normalize();
        const dist = -camera.position.z / dir.z;

        pointerWorld.copy(camera.position).add(dir.multiplyScalar(dist));
        pointerActive = true;

        const radius = 5.5;

        for (let i = 0; i < COUNT; i++) {
            const i3 = i * 3;

            const dx = positions[i3] - pointerWorld.x;
            const dy = positions[i3 + 1] - pointerWorld.y;
            const dz = positions[i3 + 2];

            const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);

            if (distance < radius && distance > 0.01) {
                const strength = (1 - distance / radius) * 2.2;

                velocities[i3] += (dx / distance) * strength;
                velocities[i3 + 1] += (dy / distance) * strength;
                velocities[i3 + 2] += (dz / distance) * strength;
            }
        }
    }, { passive: true });


    canvas.addEventListener('pointerleave', () => { pointerActive = false; });

    // Controls
    shapeBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            shapeBtns.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            assignShape(btn.dataset.shape);
        });
    });

    forceBtn?.addEventListener('click', () => {
        repelMode = !repelMode;
        forceBtn.classList.toggle('is-repel', repelMode);
        forceBtn.setAttribute('aria-pressed', String(repelMode));
        forceBtn.textContent = repelMode ? 'Mode: Repel' : 'Mode: Attract';
    });

    rebuildBtn?.addEventListener('click', () => {
        for (let i = 0; i < COUNT; i++) {
            const i3 = i * 3;
            velocities[i3] += (Math.random() - 0.5) * 0.9;
            velocities[i3 + 1] += (Math.random() - 0.5) * 0.9;
            velocities[i3 + 2] += (Math.random() - 0.5) * 0.9;
        }
    });

    // Pause WebGL render when scrolled out of viewport
    if ('IntersectionObserver' in window) {
        const obs = new IntersectionObserver((entries) => {
            inView = entries.some((e) => e.isIntersecting);
        }, { threshold: 0.05 });
        obs.observe(canvas);
    }

    const clock = new THREE.Clock();

    function animate() {
        requestAnimationFrame(animate);
        if (!inView) return;

        const t = clock.getElapsedTime();
        const posAttr = geometry.attributes.position;
        const arr = posAttr.array;

        const isFree = currentShape === 'free';
        const stiffness = isFree ? 0.012 : 0.055;
        const damping = isFree ? 0.94 : 0.88;
        for (let i = 0; i < COUNT; i++) {
            const i3 = i * 3;
            let px = arr[i3];
            let py = arr[i3 + 1];
            let pz = arr[i3 + 2];

            let vx = velocities[i3];
            let vy = velocities[i3 + 1];
            let vz = velocities[i3 + 2];

            const tx = targets[i3] + (isFree ? Math.sin(t * 0.6 + i * 0.13) * 1.1 : 0);
            const ty = targets[i3 + 1] + (currentShape === 'wave' ? Math.sin(t * 1.8 + px * 0.55) * 0.45 : Math.cos(t * 0.5 + i * 0.11) * (isFree ? 0.9 : 0.08));
            const tz = targets[i3 + 2] + Math.sin(t * 0.4 + i * 0.07) * 0.12;

            vx += (tx - px) * stiffness;
            vy += (ty - py) * stiffness;
            vz += (tz - pz) * stiffness;

            if (pointerActive) {
                const dx = pointerWorld.x - px;
                const dy = pointerWorld.y - py;
                const dz = -pz;
                const distSq = dx * dx + dy * dy + dz * dz + 0.35;
                if (distSq < 18) {
                    const force = (repelMode ? -1 : 1) * (0.28 / distSq);
                    vx += dx * force;
                    vy += dy * force;
                    vz += dz * force * 0.4;
                }
            }

            vx *= damping;
            vy *= damping;
            vz *= damping;

            arr[i3] = px + vx;
            arr[i3 + 1] = py + vy;
            arr[i3 + 2] = pz + vz;

            velocities[i3] = vx;
            velocities[i3 + 1] = vy;
            velocities[i3 + 2] = vz;
        }

        posAttr.needsUpdate = true;

        // Gentle cinematic motion on accent 3D shapes
        accentGroup.rotation.y = t * 0.12;
        accentGroup.rotation.x = Math.sin(t * 0.18) * 0.18;
        ringMesh.rotation.z = t * 0.16;

        if (currentShape === 'sphere' || currentShape === 'aperture' || currentShape === 'free') {
            points.rotation.y = t * 0.12;
        } else if (currentShape === 'text') {
            points.rotation.y += (Math.sin(t * 0.45) * 0.08 - points.rotation.y) * 0.08;
        } else {
            points.rotation.y += (Math.sin(t * 0.35) * 0.14 - points.rotation.y) * 0.05;
        }

        renderer.render(scene, camera);
    }

    animate();
}

/* ----------------------------------------------------------
   10. CONTACT FORM & PLACEHOLDER LINKS
   ---------------------------------------------------------- */

/* ----------------------------------------------------------
   10. CONTACT FORM
   ---------------------------------------------------------- */
function initContact() {
    const form = document.getElementById('contactForm');
    const feedback = document.getElementById('formFeedback');

    if (!form || !feedback) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('cfName').value.trim();
        const email = document.getElementById('cfEmail').value.trim();
        const service = document.getElementById('cfService').value;
        const message = document.getElementById('cfMessage').value.trim();

        if (
            !name ||
            !email ||
            !message ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
        ) {
            feedback.hidden = false;
            feedback.classList.add('is-error');
            feedback.textContent =
                'Please complete your name, a valid email address, and your project message.';
            return;
        }

        const recipient = 'sqkshi27@gmail.com';
        const subject = `Project Inquiry (${service}) — from ${name}`;

        const body =
            `Hello Sakshi,

I would like to discuss a creative project with you.

Name: ${name}
Email: ${email}
Project Type: ${service}

Project Details:
${message}

Regards,
${name}`;

        const mailtoHref =
            `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        feedback.hidden = false;
        feedback.classList.remove('is-error');

        feedback.innerHTML = `
            <div>
                <strong>Your project brief is ready!</strong>
                Review the details and open your email app to send the enquiry to Sakshi.
            </div>

            <div class="feedback-actions">
                <a class="editor-chip-btn editor-chip-accent"
                   href="${mailtoHref}">
                    Open in Email App ↗
                </a>

                <button type="button"
                        class="editor-chip-btn"
                        id="copyBriefBtn">
                    Copy Brief
                </button>
            </div>
        `;

        document.getElementById('copyBriefBtn')?.addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(
                    `To: ${recipient}\nSubject: ${subject}\n\n${body}`
                );
                showToast('Project brief copied to clipboard.');
            } catch (_) {
                showToast('Clipboard unavailable — please copy manually.');
            }
        });
    });
}


/* ----------------------------------------------------------
   BOOTSTRAP
   ---------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
    splitHeroCharacters();
    initNavigation();
    initHeroVideo();
    const editorApi = initVideoEditor();
    initPortfolio(editorApi ? editorApi.loadSource : null);
    initPointerEffects();
    initContact();
    initSwarm3D();

    initPreloader(() => {
        playHeroEntrance();
        initScrollAnimations();
    });
});

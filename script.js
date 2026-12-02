/* =====================================================================
   1. DATA PROYEK PORTOFOLIO (EDITING VIDEO & DESAIN)
   ===================================================================== */
const projectsData = [{
    id: 1,
    title: 'ODYSSEY: NEBULA DRIFT',
    category: 'video',
    categoryLabel: 'Editing Video',
    year: '2026',
    role: 'Lead Video Editor & Colorist',
    planetGradient: 'from-purple-600 via-indigo-900 to-space-950',
    planetGlow: 'rgba(157, 78, 221, 0.5)',
    icon: 'fa-film',
    tools: ['Premiere Pro', 'DaVinci Resolve', 'After Effects'],
    impact: '2.4M Penayangan Organik',
    description: 'Film pendek komersial berdurasi 3 menit dengan pemotongan ritmis berkecepatan tinggi, gradasi warna sinematik teal-magenta, dan desain suara spasial 3D.',
    mediaUrl: ''
}, {
    id: 2,
    title: 'SUPERNOVA BRAND SYSTEM',
    category: 'design',
    categoryLabel: 'Desain',
    year: '2026',
    role: 'Brand & Visual Designer',
    planetGradient: 'from-cyan-500 via-teal-800 to-space-950',
    planetGlow: 'rgba(0, 245, 212, 0.45)',
    icon: 'fa-pen-nib',
    tools: ['Illustrator', 'Figma', 'Blender 3D'],
    impact: 'Rebranding 18 Aset Global',
    description: 'Perancangan identitas visual menyeluruh untuk perusahaan teknologi antariksa, mencakup logo modular, tipografi kustom, dan sistem desain antarmuka.',
    mediaUrl: ''
}, {
    id: 3,
    title: 'ECLIPSE CYBERPUNK MV',
    category: 'video',
    categoryLabel: 'Editing Video',
    year: '2025',
    role: 'VFX Compositor & Editor',
    planetGradient: 'from-pink-600 via-purple-900 to-space-950',
    planetGlow: 'rgba(247, 37, 133, 0.5)',
    icon: 'fa-wand-magic-sparkles',
    tools: ['After Effects', 'Element 3D', 'Premiere Pro'],
    impact: 'Trending #4 Musik Elektronik',
    description: 'Video musik penuh efek visual dimensi paralel, pelacakan kamera 3D (3D Camera Tracking), rotoscoping neon, dan transisi warp mulus.',
    mediaUrl: ''
}, {
    id: 4,
    title: 'SOLARIS FESTIVAL KEY ART',
    category: 'design',
    categoryLabel: 'Desain',
    year: '2025',
    role: 'Key Visual & Poster Artist',
    planetGradient: 'from-amber-400 via-orange-700 to-space-950',
    planetGlow: 'rgba(255, 183, 3, 0.45)',
    icon: 'fa-palette',
    tools: ['Photoshop', 'Blender', 'Illustrator'],
    impact: 'Tiket Terjual Habis 15.000+',
    description: 'Rangkaian poster utama, panggung LED, dan merchandise resmi untuk festival musik bertema eksplorasi planet eksotis.',
    mediaUrl: ''
}, {
    id: 5,
    title: 'CHRONO TECH LAUNCH REEL',
    category: 'video',
    categoryLabel: 'Editing Video',
    year: '2025',
    role: 'Motion & Product Editor',
    planetGradient: 'from-blue-500 via-indigo-900 to-space-950',
    planetGlow: 'rgba(56, 189, 248, 0.45)',
    icon: 'fa-bolt',
    tools: ['After Effects', 'Premiere Pro', 'Audition'],
    impact: 'Konversi Iklan Naik 42%',
    description: 'Video peluncuran gadget futuristik dengan animasi tipografi kinetik, speed ramping presisi, dan sinkronisasi efek suara mekanis.',
    mediaUrl: ''
}, {
    id: 6,
    title: 'ASTRAL UI & HUD INTERFACE',
    category: 'design',
    categoryLabel: 'Desain',
    year: '2024',
    role: 'UI/UX & Sci-Fi HUD Designer',
    planetGradient: 'from-emerald-400 via-teal-900 to-space-950',
    planetGlow: 'rgba(52, 211, 153, 0.45)',
    icon: 'fa-layer-group',
    tools: ['Figma', 'Illustrator', 'After Effects'],
    impact: 'Digunakan di 3 Gim Indie',
    description: 'Desain antarmuka kokpit pesawat luar angkasa dan sistem menu interaktif dengan estetika holografik modern dan keterbacaan tinggi.',
    mediaUrl: ''
}];

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    })[character]);
}

/* =====================================================================
   2. ANIMASI MASUK KE DIMENSI LAIN (MENUNGGU KLIK PENGGUNA)
   ===================================================================== */
const warpIntro = document.getElementById('warp-intro');
const warpCanvas = document.getElementById('warp-canvas');
const warpCtx = warpCanvas.getContext('2d');
const enterBtn = document.getElementById('enter-dimension-btn');
const replayBtn = document.getElementById('replay-warp-btn');

let warpStars = [];
let warpSpeed = 10;
let warpAnimId = null;
const reducedMotionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

function resizeWarpCanvas() {
    warpCanvas.width = window.innerWidth;
    warpCanvas.height = window.innerHeight;
}

function initWarpStars() {
    warpStars = [];
    const numStars = 450;
    for (let i = 0; i < numStars; i++) {
        warpStars.push({
            x: (Math.random() - 0.5) * warpCanvas.width * 2,
            y: (Math.random() - 0.5) * warpCanvas.height * 2,
            z: Math.random() * warpCanvas.width,
            pz: 0,
            color: Math.random() > 0.35 ? '#00f5d4' : (Math.random() > 0.5 ? '#c77dff' : '#ffffff')
        });
    }
}

function animateWarp() {
    warpAnimId = null;
    warpCtx.fillStyle = 'rgba(4, 5, 13, 0.28)';
    warpCtx.fillRect(0, 0, warpCanvas.width, warpCanvas.height);

    const cx = warpCanvas.width / 2;
    const cy = warpCanvas.height / 2;

    for (let star of warpStars) {
        star.pz = star.z;
        star.z -= warpSpeed;

        if (star.z <= 1) {
            star.x = (Math.random() - 0.5) * warpCanvas.width * 2;
            star.y = (Math.random() - 0.5) * warpCanvas.height * 2;
            star.z = warpCanvas.width;
            star.pz = star.z;
        }

        const sx = (star.x / star.z) * cx + cx;
        const sy = (star.y / star.z) * cy + cy;
        const px = (star.x / star.pz) * cx + cx;
        const py = (star.y / star.pz) * cy + cy;

        const size = Math.max(0.5, (1 - star.z / warpCanvas.width) * 3.5);

        warpCtx.beginPath();
        warpCtx.strokeStyle = star.color;
        warpCtx.lineWidth = size;
        warpCtx.moveTo(px, py);
        warpCtx.lineTo(sx, sy);
        warpCtx.stroke();
    }

    if (!document.hidden && !reducedMotionPreference.matches) {
        warpAnimId = requestAnimationFrame(animateWarp);
    }
}

function triggerDimensionJump() {
    if (warpIntro.classList.contains('portal-opened')) return;
    if (reducedMotionPreference.matches) {
        cancelAnimationFrame(warpAnimId);
        warpAnimId = null;
        warpIntro.style.display = 'none';
        return;
    }
    warpSpeed = 48; // Akselerasi lompatan ruang waktu saat tombol diklik
    setTimeout(() => {
        warpIntro.classList.add('portal-opened');
        setTimeout(() => {
            cancelAnimationFrame(warpAnimId);
            warpIntro.style.display = 'none';
        }, 900);
    }, 350);
}

function startWarpSequence() {
    warpIntro.style.display = 'flex';
    warpIntro.classList.remove('portal-opened');
    warpSpeed = 10;
    resizeWarpCanvas();
    initWarpStars();
    cancelAnimationFrame(warpAnimId);
    warpAnimId = null;
    animateWarp();
}

enterBtn.addEventListener('click', triggerDimensionJump);
replayBtn.addEventListener('click', startWarpSequence);

function syncWarpMotion() {
    if (warpAnimId !== null) {
        cancelAnimationFrame(warpAnimId);
        warpAnimId = null;
    }
    if (warpIntro.style.display !== 'none' && !warpIntro.classList.contains('portal-opened')) {
        animateWarp();
    }
}

reducedMotionPreference.addEventListener?.('change', syncWarpMotion);

const mobileNavToggle = document.getElementById('mobile-nav-toggle');
const mobileNavPanel = document.getElementById('mobile-nav-panel');

function setMobileNavOpen(open) {
    mobileNavPanel.hidden = !open;
    mobileNavToggle.setAttribute('aria-expanded', String(open));
    mobileNavToggle.setAttribute('aria-label', open ? 'Tutup menu navigasi' : 'Buka menu navigasi');
    mobileNavToggle.querySelector('i').classList.toggle('fa-bars', !open);
    mobileNavToggle.querySelector('i').classList.toggle('fa-xmark', open);
}

mobileNavToggle.addEventListener('click', () => {
    setMobileNavOpen(mobileNavToggle.getAttribute('aria-expanded') !== 'true');
});

mobileNavPanel.addEventListener('click', event => {
    if (event.target instanceof Element && event.target.closest('a')) setMobileNavOpen(false);
});

document.addEventListener('click', event => {
    if (mobileNavPanel.hidden) return;
    if (event.target instanceof Element
        && !mobileNavPanel.contains(event.target)
        && !mobileNavToggle.contains(event.target)) {
        setMobileNavOpen(false);
    }
});

/* =====================================================================
   3. LATAR BELAKANG BINTANG & INTERAKSI PLANET
   ===================================================================== */
const bgCanvas = document.getElementById('space-bg-canvas');
const bgCtx = bgCanvas.getContext('2d');
let bgStars = [];
let bgAnimationFrame = null;

function resizeBgCanvas() {
    bgCanvas.width = window.innerWidth;
    bgCanvas.height = window.innerHeight;
}

function initBgStars() {
    bgStars = [];
    const count = Math.min(180, Math.floor((window.innerWidth * window.innerHeight) / 8500));
    for (let i = 0; i < count; i++) {
        bgStars.push({
            x: Math.random() * bgCanvas.width,
            y: Math.random() * bgCanvas.height,
            r: Math.random() * 1.6 + 0.3,
            alpha: Math.random() * 0.8 + 0.2,
            delta: (Math.random() * 0.015 + 0.005) * (Math.random() > 0.5 ? 1 : -1)
        });
    }
}

function animateBgStars() {
    bgAnimationFrame = null;
    bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
    for (let s of bgStars) {
        s.alpha += s.delta;
        if (s.alpha > 1 || s.alpha < 0.15) s.delta *= -1;
        bgCtx.beginPath();
        bgCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        bgCtx.fillStyle = `rgba(226, 232, 240, ${s.alpha})`;
        bgCtx.fill();
    }

    if (!document.hidden && !reducedMotionPreference.matches) {
        bgAnimationFrame = requestAnimationFrame(animateBgStars);
    }
}

function restartBgAnimation() {
    if (bgAnimationFrame !== null) {
        cancelAnimationFrame(bgAnimationFrame);
        bgAnimationFrame = null;
    }
    animateBgStars();
}

document.addEventListener('visibilitychange', restartBgAnimation);
reducedMotionPreference.addEventListener?.('change', restartBgAnimation);

const cursorGlow = document.getElementById('cursor-glow');
const planetWrapper = document.getElementById('interactive-planet-wrapper');

document.addEventListener('mousemove', (e) => {
    if (cursorGlow) {
        cursorGlow.style.transform = `translate(${e.clientX - 192}px, ${e.clientY - 192}px)`;
    }
    if (planetWrapper) {
        const rect = planetWrapper.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const rotateY = ((e.clientX - centerX) / window.innerWidth) * 20;
        const rotateX = -((e.clientY - centerY) / window.innerHeight) * 20;
        planetWrapper.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    }
});

/* =====================================================================
   4. PROJECT: EDITING VIDEO & DESAIN BERSAMPINGAN (3D ORBIT CAROUSEL)
   ===================================================================== */
const orbitIndices = {
    video: 0,
    design: 0
};

function getProjectsByCategory(cat) {
    return projectsData.filter(p => p.category === cat);
}

function buildAllOrbitCarousels() {
    buildSingleOrbitCarousel('video');
    buildSingleOrbitCarousel('design');
}

function buildSingleOrbitCarousel(cat) {
    const stageEl = document.getElementById(`projects-orbit-${cat}`);
    const dotsEl = document.getElementById(`slider-dots-${cat}`);
    if (!stageEl || !dotsEl) return;

    const items = getProjectsByCategory(cat);
    stageEl.innerHTML = '';

    if (items.length === 0) {
        stageEl.innerHTML = `<p class="text-slate-400 text-sm">Belum ada media pada kategori ini.</p>`;
        dotsEl.innerHTML = '';
        return;
    }

    if (orbitIndices[cat] >= items.length) {
        orbitIndices[cat] = 0;
    }

    items.forEach((project, idx) => {
        const card = document.createElement('article');
        card.className = 'orbit-card absolute w-[250px] sm:w-[295px] glass-panel rounded-3xl overflow-hidden flex flex-col justify-between border border-white/15 shadow-2xl cursor-pointer';
        card.dataset.index = idx;
        card.dataset.projectId = project.id;
        card.setAttribute('role', 'button');
        card.tabIndex = 0;
        card.setAttribute('aria-label', `Buka detail ${project.title}`);

        card.innerHTML = `
                    <div>
                        <!-- Thumbnail Visual Planet Abstrak atau Media Kustom -->
                        <div class="relative h-44 sm:h-48 w-full bg-space-950 overflow-hidden flex items-center justify-center p-5">
                            ${project.mediaUrl ? `
                                <img src="${escapeHtml(project.mediaUrl)}" alt="${escapeHtml(project.title)}" onerror="this.style.display='none'" class="absolute inset-0 w-full h-full object-cover opacity-85">
                                <div class="absolute inset-0 bg-gradient-to-t from-space-950 via-space-950/30 to-transparent"></div>
                            ` : `
                                <div class="absolute inset-0 bg-gradient-to-br ${project.planetGradient} opacity-40"></div>
                                <div class="absolute w-36 h-36 rounded-full border border-white/10"></div>
                                <div class="absolute w-52 h-14 rounded-full border border-white/20 -rotate-12"></div>

                                <!-- Bola Planet Mini -->
                                <div class="relative z-10 w-20 h-20 rounded-full bg-gradient-to-tr ${project.planetGradient} flex items-center justify-center shadow-2xl" style="box-shadow: 0 0 30px ${project.planetGlow}">
                                    <i class="fa-solid ${project.icon} text-white text-xl drop-shadow"></i>
                                </div>
                            `}

                            <!-- Badge Kategori -->
                            <span data-project-field="categoryLabel" class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-space-950/75 backdrop-blur-md border border-white/10 text-[10px] font-display font-semibold text-nebula-cyan">
                                ${escapeHtml(project.categoryLabel)}
                            </span>
                            <span data-project-field="year" class="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-space-950/75 text-[10px] text-slate-300">
                                ${escapeHtml(project.year)}
                            </span>
                        </div>

                        <!-- Info Proyek -->
                        <div class="p-4 sm:p-5">
                            <div data-project-field="role" class="text-[11px] text-purple-300 font-medium mb-1 line-clamp-1">${escapeHtml(project.role)}</div>
                            <h3 data-project-field="title" class="font-display text-base sm:text-lg font-bold text-white mb-1.5 line-clamp-1">
                                ${escapeHtml(project.title)}
                            </h3>
                            <p data-project-field="description" class="text-slate-400 text-xs leading-relaxed line-clamp-2 mb-3">
                                ${escapeHtml(project.description)}
                            </p>
                        </div>
                    </div>

                    <div class="px-4 sm:px-5 pb-4 pt-2 flex items-center justify-between border-t border-white/5">
                        <div class="flex flex-wrap gap-1">
                            ${project.tools.slice(0, 2).map((tool, toolIndex) => `<span data-project-tool-index="${toolIndex}" class="text-[10px] px-2 py-0.5 rounded-lg bg-white/5 text-slate-300">${escapeHtml(tool)}</span>`).join('')}
                        </div>
                        <span class="text-[11px] font-display font-bold text-nebula-cyan flex items-center gap-1">
                            Detail <i class="fa-solid fa-arrow-up-right-from-square text-[9px]"></i>
                        </span>
                    </div>
                `;

        card.addEventListener('click', (event) => {
            if (isInlineEditMode && event.target.closest('[contenteditable="plaintext-only"]')) return;
            if (orbitIndices[cat] === idx) {
                openProjectModal(project.id);
            } else {
                orbitIndices[cat] = idx;
                updateSingleOrbitPositions(cat);
            }
        });
        card.addEventListener('keydown', event => {
            if (event.target.closest('[contenteditable]')) return;
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                card.click();
            }
        });

        stageEl.appendChild(card);
    });

    updateSingleOrbitPositions(cat);
}

function updateSingleOrbitPositions(cat) {
    const stageEl = document.getElementById(`projects-orbit-${cat}`);
    const items = getProjectsByCategory(cat);
    const total = items.length;
    if (!stageEl || total === 0) return;

    const cards = stageEl.querySelectorAll('.orbit-card');
    const isMobile = window.innerWidth < 640;
    const spreadX = isMobile ? 120 : 155;

    cards.forEach((card, idx) => {
        let diff = idx - orbitIndices[cat];
        if (diff > total / 2) diff -= total;
        if (diff < -total / 2) diff += total;

        const absDiff = Math.abs(diff);

        if (absDiff === 0) {
            card.style.transform = `translate3d(0px, 0px, 75px) rotateY(0deg) scale(1)`;
            card.style.opacity = '1';
            card.style.zIndex = '30';
            card.style.filter = 'brightness(1)';
            card.style.pointerEvents = 'auto';
        } else if (absDiff === 1) {
            const dir = diff > 0 ? 1 : -1;
            card.style.transform = `translate3d(${dir * spreadX}px, 8px, -65px) rotateY(${-dir * 34}deg) scale(0.82)`;
            card.style.opacity = '0.72';
            card.style.zIndex = '20';
            card.style.filter = 'brightness(0.72)';
            card.style.pointerEvents = 'auto';
        } else {
            const dir = diff > 0 ? 1 : -1;
            card.style.transform = `translate3d(${dir * spreadX * 1.4}px, 16px, -190px) rotateY(${-dir * 52}deg) scale(0.65)`;
            card.style.opacity = '0';
            card.style.zIndex = '10';
            card.style.filter = 'brightness(0.45)';
            card.style.pointerEvents = 'none';
        }
    });

    renderSingleSliderDots(cat, total);
}

function rotateOrbit(cat, step) {
    const total = getProjectsByCategory(cat).length;
    if (total === 0) return;
    orbitIndices[cat] = (orbitIndices[cat] + step + total) % total;
    updateSingleOrbitPositions(cat);
}

function renderSingleSliderDots(cat, total) {
    const dotsEl = document.getElementById(`slider-dots-${cat}`);
    if (!dotsEl) return;
    dotsEl.innerHTML = '';
    const activeColor = cat === 'video' ?
        'bg-nebula-purple shadow-[0_0_12px_#9d4edd]' :
        'bg-nebula-cyan shadow-[0_0_12px_#00f5d4]';

    for (let i = 0; i < total; i++) {
        const dot = document.createElement('button');
        dot.ariaLabel = `Putar ${cat} ke Slide ${i + 1}`;
        dot.className = `h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    i === orbitIndices[cat] ? `w-7 ${activeColor}` : 'w-2 bg-white/20 hover:bg-white/40'
                }`;
        dot.addEventListener('click', () => {
            orbitIndices[cat] = i;
            updateSingleOrbitPositions(cat);
        });
        dotsEl.appendChild(dot);
    }
}

function setupOrbitGestures(cat) {
    const viewport = document.getElementById(`orbit-viewport-${cat}`);
    if (!viewport) return;
    let dragStartX = 0;
    let isDragging = false;

    viewport.addEventListener('mousedown', (e) => {
        isDragging = true;
        dragStartX = e.clientX;
    });

    window.addEventListener('mouseup', (e) => {
        if (!isDragging) return;
        isDragging = false;
        const deltaX = e.clientX - dragStartX;
        if (deltaX < -40) rotateOrbit(cat, 1);
        else if (deltaX > 40) rotateOrbit(cat, -1);
    });

    viewport.addEventListener('touchstart', (e) => {
        dragStartX = e.touches[0].clientX;
    }, {
        passive: true
    });

    viewport.addEventListener('touchend', (e) => {
        const deltaX = e.changedTouches[0].clientX - dragStartX;
        if (deltaX < -35) rotateOrbit(cat, 1);
        else if (deltaX > 35) rotateOrbit(cat, -1);
    }, {
        passive: true
    });
}

setupOrbitGestures('video');
setupOrbitGestures('design');

/* =====================================================================
   5. MODAL DETAIL PROYEK & UTILITAS NOTIFIKASI
   ===================================================================== */
const modal = document.getElementById('project-modal');
let timelineInterval = null;
let modalCloseTimeout = null;
let isInlineEditMode = false;

function setProjectModalField(id, project, field, value) {
    const element = document.getElementById(id);
    element.textContent = value;
    element.dataset.projectId = project.id;
    element.dataset.projectField = field;
    setInlineEditableElement(element, isInlineEditMode);
}

function openProjectModal(id) {
    const project = projectsData.find(p => p.id === id);
    if (!project) return;

    setProjectModalField('modal-category', project, 'categoryLabel', project.categoryLabel);
    setProjectModalField('modal-year', project, 'year', `Rilis ${project.year}`);
    setProjectModalField('modal-title', project, 'title', project.title);
    setProjectModalField('modal-description', project, 'description', project.description);
    setProjectModalField('modal-tools', project, 'tools', project.tools.join(' • '));
    setProjectModalField('modal-impact', project, 'impact', project.impact);
    modal.dataset.projectId = project.id;

    const stage = document.getElementById('modal-visual-stage');
    stage.className = `relative h-56 sm:h-72 w-full flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br ${project.planetGradient} p-6`;
    if (project.mediaUrl) {
        stage.style.backgroundImage = `linear-gradient(to bottom, rgba(4,5,13,0.45), rgba(4,5,13,0.85)), url('${project.mediaUrl}')`;
        stage.style.backgroundSize = 'cover';
        stage.style.backgroundPosition = 'center';
    } else {
        stage.style.backgroundImage = '';
    }

    const iconBox = document.getElementById('modal-planet-icon');
    iconBox.className = `w-20 h-20 rounded-full bg-gradient-to-tr ${project.planetGradient} flex items-center justify-center text-3xl text-white shadow-2xl mb-4 animate-float border border-white/20`;
    iconBox.innerHTML = `<i class="fa-solid ${project.icon}"></i>`;

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    clearTimeout(modalCloseTimeout);
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => modal.classList.add('modal-visible'));

    let progress = 15;
    const bar = document.getElementById('modal-timeline-bar');
    bar.style.width = `${progress}%`;
    clearInterval(timelineInterval);
    timelineInterval = setInterval(() => {
        progress = progress >= 100 ? 10 : progress + 12;
        bar.style.width = `${progress}%`;
    }, 900);
}

function closeProjectModal() {
    if (!modal.classList.contains('flex')) return;

    modal.classList.remove('modal-visible');
    document.body.style.overflow = '';
    clearInterval(timelineInterval);
    const closeDelay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 360;
    clearTimeout(modalCloseTimeout);
    modalCloseTimeout = setTimeout(() => {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }, closeDelay);
}

modal.addEventListener('click', (e) => {
    if (e.target === modal) closeProjectModal();
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setMobileNavOpen(false);
    if (e.key === 'Escape' && modal.classList.contains('flex')) {
        closeProjectModal();
    }
});

/* Smooth reveal untuk setiap section dan scroll spy untuk navigasi */
const sectionsToReveal = document.querySelectorAll('main section');
const revealTargets = [...sectionsToReveal];

sectionsToReveal.forEach((section, index) => {
    section.classList.add('reveal');
    if (index % 3 === 1) section.classList.add('reveal-delay-1');
    if (index % 3 === 2) section.classList.add('reveal-delay-2');

    section.querySelectorAll('h2, .glass-panel').forEach((item, itemIndex) => {
        item.classList.add('reveal-item');
        item.style.transitionDelay = `${Math.min(itemIndex * 90, 270)}ms`;
        revealTargets.push(item);
    });
});

if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.08,
        rootMargin: '0px 0px -5% 0px'
    });

    revealTargets.forEach(target => revealObserver.observe(target));

    const navLinks = document.querySelectorAll('.site-nav-link');
    const sections = document.querySelectorAll('main section[id]');
    const navObserver = new IntersectionObserver((entries) => {
        const visible = entries
            .filter(entry => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (!visible) return;

        navLinks.forEach(link => {
            const isActive = link.getAttribute('href') === `#${visible.target.id}`;
            link.classList.toggle('text-nebula-cyan', isActive);
            link.classList.toggle('text-slate-300', !isActive);
        });
    }, {
        threshold: [0.25, 0.45, 0.65],
        rootMargin: '-120px 0px -45% 0px'
    });

    sections.forEach(section => navObserver.observe(section));
} else {
    revealTargets.forEach(target => target.classList.add('is-visible'));
}

let toastTimeout = null;

function showToast(message) {
    const toast = document.getElementById('toast-notification');
    document.getElementById('toast-message').textContent = message;
    toast.classList.remove('translate-y-24', 'opacity-0');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.add('translate-y-24', 'opacity-0');
    }, 3500);
}

async function copyEmailAddress() {
    const emailText = document.getElementById('email-text').textContent.trim();
    if (!emailText) {
        showToast('Alamat email belum diatur.');
        return;
    }

    try {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(emailText);
        } else {
            const temporaryInput = document.createElement('textarea');
            temporaryInput.value = emailText;
            temporaryInput.setAttribute('readonly', '');
            temporaryInput.style.position = 'fixed';
            temporaryInput.style.opacity = '0';
            document.body.appendChild(temporaryInput);
            let copied;
            try {
                temporaryInput.select();
                copied = document.execCommand('copy');
            } finally {
                temporaryInput.remove();
            }
            if (!copied) throw new Error('Clipboard tidak tersedia.');
        }
        showToast('Alamat email berhasil disalin ke papan klip.');
    } catch (error) {
        console.error('Alamat email gagal disalin:', error);
        showToast('Alamat email gagal disalin. Silakan salin secara manual.');
    }
}

document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const recipient = document.getElementById('email-text').textContent.trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recipient)) {
        showToast('Alamat email tujuan belum diatur dengan benar.');
        return;
    }

    const subject = `Pesan portofolio dari ${formData.get('name')}`;
    const category = form.querySelector('[name="category"]')
        .selectedOptions[0].textContent.trim();
    const body = [
        `Nama: ${formData.get('name')}`,
        `Email: ${formData.get('email')}`,
        `Kategori: ${category}`,
        '',
        formData.get('message')
    ].join('\n');

    const [localPart, domain] = recipient.split('@');
    const mailtoRecipient = `${encodeURIComponent(localPart)}@${domain}`;
    window.location.href = `mailto:${mailtoRecipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    showToast('Draf email disiapkan. Kirim pesan melalui aplikasi email Anda.');
});

function getElementPath(element) {
    const parts = [];
    let current = element;

    while (current && current !== document.body) {
        if (current.id) {
            parts.unshift(`#${current.id}`);
            break;
        }

        let position = 1;
        let sibling = current.previousElementSibling;
        while (sibling) {
            if (sibling.tagName === current.tagName) position += 1;
            sibling = sibling.previousElementSibling;
        }

        parts.unshift(`${current.tagName.toLowerCase()}:nth-of-type(${position})`);
        current = current.parentElement;
    }

    return parts.join('/');
}

function collectEditableContent() {
    const entries = new Map();
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;

    while ((node = walker.nextNode())) {
        const element = node.parentElement;
        if (!element || !node.nodeValue.trim()
            || element.closest('.orbit-card, [data-project-field], #edit-mode-toggle, #mobile-nav-toggle, #mobile-nav-panel, #edit-pin-dialog, #edit-toolbar, script, style, svg, i, canvas')) continue;

        const childIndex = Array.prototype.indexOf.call(element.childNodes, node);
        const key = `dom:text:${getElementPath(element)}:node-${childIndex}`;
        entries.set(key, {
            key,
            type: 'text',
            node,
            element,
            value: node.nodeValue.trim()
        });
    }

    document.body.querySelectorAll('*').forEach(element => {
        if (element.closest('.orbit-card, [data-project-field], #edit-mode-toggle, #mobile-nav-toggle, #mobile-nav-panel, #edit-pin-dialog, #edit-toolbar, script, style, svg, i, canvas')) return;

        ['placeholder', 'title', 'aria-label', 'alt'].forEach(attribute => {
            if (!element.hasAttribute(attribute)) return;
            const key = `dom:attr:${attribute}:${getElementPath(element)}`;
            entries.set(key, {
                key,
                type: 'attribute',
                element,
                attribute,
                value: element.getAttribute(attribute)
            });
        });
    });

    return entries;
}

function getProjectFieldValue(project, field) {
    const activeModal = modal.dataset.projectId === String(project.id)
        && !modal.classList.contains('hidden');
    const modalField = activeModal
        ? modal.querySelector(`[data-project-field="${field}"]`)
        : null;
    if (modalField) {
        const value = modalField.textContent.trim();
        return field === 'year' ? value.replace(/^Rilis\s+/i, '') : value.replace(/\s*•\s*/g, ', ');
    }

    const card = [...document.querySelectorAll('.orbit-card')]
        .find(item => item.dataset.projectId === String(project.id));
    const cardField = card?.querySelector(`[data-project-field="${field}"]`);
    if (cardField) return cardField.textContent.trim();

    if (field === 'tools' && card) {
        const visibleTools = [...card.querySelectorAll('[data-project-tool-index]')]
            .map(tool => tool.textContent.trim());
        return [...visibleTools, ...project.tools.slice(visibleTools.length)].join(', ');
    }

    return field === 'tools' ? project.tools.join(', ') : project[field];
}

function getSavedContentValues() {
    const values = {};
    collectEditableContent().values().forEach(entry => {
        values[entry.key] = entry.value;
    });
    values['meta:document-title'] = document.title;

    projectsData.forEach(project => {
        ['title', 'categoryLabel', 'year', 'role', 'description', 'tools', 'impact'].forEach(field => {
            values[`project:${project.id}:${field}`] = getProjectFieldValue(project, field);
        });
    });

    return values;
}

function setInlineEditableElement(element, enabled) {
    if (!element) return;
    if (enabled) {
        element.setAttribute('contenteditable', 'plaintext-only');
        element.setAttribute('spellcheck', 'false');
    } else {
        element.removeAttribute('contenteditable');
        element.removeAttribute('spellcheck');
    }
}

function setInlineEditMode(enabled) {
    isInlineEditMode = enabled;
    document.body.classList.toggle('editing-mode', enabled);

    collectEditableContent().values().forEach(entry => {
        if (entry.type !== 'text' || entry.element.children.length > 0) return;
        if (entry.element.matches('option, button#edit-mode-toggle')) return;
        setInlineEditableElement(entry.element, enabled);
    });

    document.querySelectorAll('.orbit-card [data-project-field]:not([data-project-field="tools"]), .orbit-card [data-project-tool-index]')
        .forEach(element => setInlineEditableElement(element, enabled));

    modal.querySelectorAll('[data-project-field]')
        .forEach(element => setInlineEditableElement(element, enabled));
}

function applySavedContent(values) {
    if (!values || typeof values !== 'object' || Array.isArray(values)) return;

    projectsData.forEach(project => {
        ['title', 'categoryLabel', 'year', 'role', 'description', 'impact', 'tools'].forEach(field => {
            const value = values[`project:${project.id}:${field}`];
            if (typeof value !== 'string') return;

            if (field === 'tools') {
                project.tools = value.split(',').map(tool => tool.trim()).filter(Boolean);
            } else {
                project[field] = value;
            }
        });
    });

    buildAllOrbitCarousels();
    const activeModalProject = projectsData.find(project =>
        project.id === Number(modal.dataset.projectId)
    );
    if (activeModalProject && !modal.classList.contains('hidden')) {
        setProjectModalField('modal-category', activeModalProject, 'categoryLabel', activeModalProject.categoryLabel);
        setProjectModalField('modal-year', activeModalProject, 'year', `Rilis ${activeModalProject.year}`);
        setProjectModalField('modal-title', activeModalProject, 'title', activeModalProject.title);
        setProjectModalField('modal-description', activeModalProject, 'description', activeModalProject.description);
        setProjectModalField('modal-tools', activeModalProject, 'tools', activeModalProject.tools.join(' • '));
        setProjectModalField('modal-impact', activeModalProject, 'impact', activeModalProject.impact);
    }
    const editableContent = collectEditableContent();

    Object.entries(values).forEach(([key, value]) => {
        if (typeof value !== 'string') return;

        if (key === 'meta:document-title') {
            document.title = value;
            return;
        }

        const entry = editableContent.get(key);
        if (!entry || key.startsWith('project:')) return;

        if (entry.type === 'text') {
            const original = entry.node.nodeValue;
            const leadingWhitespace = original.match(/^\s*/)[0];
            const trailingWhitespace = original.match(/\s*$/)[0];
            entry.node.nodeValue = `${leadingWhitespace}${value}${trailingWhitespace}`;
        } else {
            entry.element.setAttribute(entry.attribute, value);
        }
    });
}

let resolveCmsReady;
const cmsReady = new Promise(resolve => {
    resolveCmsReady = resolve;
});

window.portfolioCMS = {
    ready: cmsReady,
    getValues: getSavedContentValues,
    apply: applySavedContent,
    setEditMode: setInlineEditMode
};

async function loadPublicContent() {
    const apiUrl = window.PORTFOLIO_EDITOR_API_URL;
    if (!apiUrl || apiUrl.includes('YOUR_PROJECT_REF')) return;

    const response = await fetch(`${apiUrl}/content`, {
        headers: { Accept: 'application/json' }
    });
    if (!response.ok) {
        throw new Error(`Konten tersimpan gagal dimuat (${response.status}).`);
    }

    const result = await response.json();
    applySavedContent(result.content?.values);
}

/* =====================================================================
   6. INISIALISASI SAAT HALAMAN DIMUAT
   ===================================================================== */
window.addEventListener('resize', () => {
    resizeBgCanvas();
    initBgStars();
    restartBgAnimation();
    updateSingleOrbitPositions('video');
    updateSingleOrbitPositions('design');
    if (warpIntro.style.display !== 'none') {
        resizeWarpCanvas();
    }
    if (window.innerWidth >= 768) setMobileNavOpen(false);
});

window.onload = async function() {
    resizeBgCanvas();
    initBgStars();
    restartBgAnimation();
    buildAllOrbitCarousels();

    startWarpSequence();

    try {
        await loadPublicContent();
    } catch (error) {
        console.error('Gagal memuat konten tersimpan:', error);
    } finally {
        resolveCmsReady();
    }
};
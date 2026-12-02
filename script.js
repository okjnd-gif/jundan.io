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

    warpAnimId = requestAnimationFrame(animateWarp);
}

function triggerDimensionJump() {
    if (warpIntro.classList.contains('portal-opened')) return;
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
    animateWarp();
}

enterBtn.addEventListener('click', triggerDimensionJump);
replayBtn.addEventListener('click', startWarpSequence);

/* =====================================================================
   3. LATAR BELAKANG BINTANG & INTERAKSI PLANET
   ===================================================================== */
const bgCanvas = document.getElementById('space-bg-canvas');
const bgCtx = bgCanvas.getContext('2d');
let bgStars = [];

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
    bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
    for (let s of bgStars) {
        s.alpha += s.delta;
        if (s.alpha > 1 || s.alpha < 0.15) s.delta *= -1;
        bgCtx.beginPath();
        bgCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        bgCtx.fillStyle = `rgba(226, 232, 240, ${s.alpha})`;
        bgCtx.fill();
    }
    requestAnimationFrame(animateBgStars);
}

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

        card.innerHTML = `
                    <div>
                        <!-- Thumbnail Visual Planet Abstrak atau Media Kustom -->
                        <div class="relative h-44 sm:h-48 w-full bg-space-950 overflow-hidden flex items-center justify-center p-5">
                            ${project.mediaUrl ? `
                                <img src="${project.mediaUrl}" alt="${project.title}" onerror="this.style.display='none'" class="absolute inset-0 w-full h-full object-cover opacity-85">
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
                            <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-space-950/75 backdrop-blur-md border border-white/10 text-[10px] font-display font-semibold text-nebula-cyan">
                                ${project.categoryLabel}
                            </span>
                            <span class="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-space-950/75 text-[10px] text-slate-300">
                                ${project.year}
                            </span>
                        </div>

                        <!-- Info Proyek -->
                        <div class="p-4 sm:p-5">
                            <div class="text-[11px] text-purple-300 font-medium mb-1 line-clamp-1">${project.role}</div>
                            <h3 class="font-display text-base sm:text-lg font-bold text-white mb-1.5 line-clamp-1">
                                ${project.title}
                            </h3>
                            <p class="text-slate-400 text-xs leading-relaxed line-clamp-2 mb-3">
                                ${project.description}
                            </p>
                        </div>
                    </div>

                    <div class="px-4 sm:px-5 pb-4 pt-2 flex items-center justify-between border-t border-white/5">
                        <div class="flex flex-wrap gap-1">
                            ${project.tools.slice(0, 2).map(t => `<span class="text-[10px] px-2 py-0.5 rounded-lg bg-white/5 text-slate-300">${t}</span>`).join('')}
                        </div>
                        <span class="text-[11px] font-display font-bold text-nebula-cyan flex items-center gap-1">
                            Detail <i class="fa-solid fa-arrow-up-right-from-square text-[9px]"></i>
                        </span>
                    </div>
                `;

        card.addEventListener('click', () => {
            if (orbitIndices[cat] === idx) {
                openProjectModal(project.id);
            } else {
                orbitIndices[cat] = idx;
                updateSingleOrbitPositions(cat);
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

function openProjectModal(id) {
    const project = projectsData.find(p => p.id === id);
    if (!project) return;

    document.getElementById('modal-category').textContent = project.categoryLabel;
    document.getElementById('modal-year').textContent = `Rilis ${project.year}`;
    document.getElementById('modal-title').textContent = project.title;
    document.getElementById('modal-description').textContent = project.description;
    document.getElementById('modal-tools').textContent = project.tools.join(' • ');
    document.getElementById('modal-impact').textContent = project.impact;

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

    const navLinks = document.querySelectorAll('nav a[href^="#"]');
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

function showToast(message) {
    const toast = document.getElementById('toast-notification');
    document.getElementById('toast-message').textContent = message;
    toast.classList.remove('translate-y-24', 'opacity-0');
    setTimeout(() => {
        toast.classList.add('translate-y-24', 'opacity-0');
    }, 3500);
}

function copyEmailAddress() {
    const emailText = document.getElementById('email-text').textContent;
    const tempInput = document.createElement('input');
    tempInput.value = emailText;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand('copy');
    document.body.removeChild(tempInput);
    showToast('Alamat email berhasil disalin ke papan klip!');
}

document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Transmisi berhasil dikirim! Arya akan segera membalas.');
    e.target.reset();
});

/* =====================================================================
   6. INISIALISASI SAAT HALAMAN DIMUAT
   ===================================================================== */
window.addEventListener('resize', () => {
    resizeBgCanvas();
    initBgStars();
    updateSingleOrbitPositions('video');
    updateSingleOrbitPositions('design');
    if (warpIntro.style.display !== 'none') {
        resizeWarpCanvas();
    }
});

window.onload = function() {
    resizeBgCanvas();
    initBgStars();
    animateBgStars();
    buildAllOrbitCarousels();
    startWarpSequence();
};
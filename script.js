// ── MOBILE MENU ───────────────────────────────────────────────────
function toggleMenu() {
    const hamburger = $('nav-hamburger');
    const navLinks = $('nav-links');
    const overlay = $('mobile-overlay');
    const isOpen = navLinks.classList.contains('open');
    if (isOpen) {
        closeMenu();
    } else {
        hamburger.classList.add('open');
        navLinks.classList.add('open');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeMenu() {
    const hamburger = $('nav-hamburger');
    const navLinks = $('nav-links');
    const overlay = $('mobile-overlay');
    hamburger && hamburger.classList.remove('open');
    navLinks && navLinks.classList.remove('open');
    overlay && overlay.classList.remove('active');
    document.body.style.overflow = '';
}


const SKILLS = [
    { icon: '🌐', name: 'HTML5' }, { icon: '🎨', name: 'CSS3' }, { icon: '⚡', name: 'JavaScript' },
    { icon: '📐', name: 'Responsive Design' }, { icon: '✨', name: 'CSS Animations' }, { icon: '🖱️', name: 'DOM' },
    { icon: '🔧', name: 'Dev Tools' }, { icon: '🗂️', name: 'Git & GitHub' }, { icon: '📦', name: 'Bootstrap' },
    { icon: '🎭', name: 'Flexbox' }, { icon: '🔲', name: 'CSS Grid' }, { icon: '🖼️', name: 'UI Design' }
];
const SOFT = ['Communication', 'Teamwork', 'Problem Solving', 'Creativity'];
const PROJECTS = [
    { num: '01', title: 'Personal Portfolio Website', desc: 'A fully responsive personal portfolio built with HTML, CSS, and JavaScript featuring smooth animations, dark/light mode, and interactive UI components.', tech: ['HTML5', 'CSS3', 'JavaScript'], github: '#' },
    { num: '02', title: 'Responsive Landing Page', desc: 'Modern product landing page with CSS Grid, Flexbox layouts, scroll animations, and a mobile-first approach for seamless cross-device experience.', tech: ['HTML5', 'CSS3', 'JavaScript'], github: '#' },
    { num: '03', title: 'JavaScript Quiz App', desc: 'Interactive quiz application with dynamic question rendering, score tracking, timer functionality, and animated results screen.', tech: ['HTML', 'CSS', 'JavaScript'], github: '#' },
    { num: '04', title: 'CSS Animation Showcase', desc: 'A collection of pure CSS animations and transitions including loaders, hover effects, keyframe animations, and 3D transforms.', tech: ['HTML5', 'Pure CSS'], github: '#' },
    { num: '05', title: 'To-Do List App', desc: 'Feature-rich task manager with local storage persistence, priority filters, drag-and-drop reordering, and clean minimal UI.', tech: ['HTML', 'CSS', 'JavaScript', 'LocalStorage'], github: '#' }
];
const CERTS = [
    { icon: 'fa-brands fa-html5', name: 'HTML5 Certification' }, { icon: 'fa-brands fa-css3-alt', name: 'CSS3 Certification' },
    { icon: 'fa-brands fa-js', name: 'JavaScript' }, { icon: 'fa-solid fa-mobile-screen', name: 'Responsive Design' },
    { icon: 'fa-solid fa-wand-magic-sparkles', name: 'UI/UX Basics' }, { icon: 'fa-solid fa-certificate', name: 'NPTEL Certifications' }
];
const LANGS = ['English', 'Tamil', 'Telugu'];

// ── RENDER ────────────────────────────────────────────────────────
function $(id) { return document.getElementById(id) }

function renderSkills() {
    $('skills-grid').innerHTML = SKILLS.map((s, i) =>
        `<div class="skill-card glass" style="--d:${3 + i % 3}s;--delay:${i * 0.1}s">
      <div class="skill-icon">${s.icon}</div>
      <div class="skill-name">${s.name}</div>
    </div>`).join('');
    $('soft-skills').innerHTML = SOFT.map((s, i) =>
        `<div class="soft-chip" style="animation-delay:${i * 0.2}s">${s}</div>`).join('');
}

function renderProjects() {
    $('projects-grid').innerHTML = PROJECTS.map((p, i) =>
        `<div class="project-card glass reveal" style="--d:${3.5 + i * 0.3}s;--delay:${i * 0.15}s">
      <div class="project-num">Project ${p.num}</div>
      <div class="project-title">${p.title}</div>
      <div class="project-desc">${p.desc}</div>
      <div class="tech-stack">${p.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}</div>
      <a href="${p.github}" target="_blank" class="btn-sm"><i class="fab fa-github"></i> View on GitHub</a>
    </div>`).join('');
}

function renderCerts() {
    $('certs-grid').innerHTML = CERTS.map((c, i) =>
        `<div class="cert-badge" style="--d:${3 + i * 0.4}s;--delay:${i * 0.12}s">
      <i class="${c.icon}"></i>${c.name}
    </div>`).join('');
}

function renderLangs() {
    $('lang-chips').innerHTML = LANGS.map((l, i) =>
        `<div class="lang-chip" style="animation-delay:${i * 0.3}s">
      <i class="fas fa-globe" style="margin-right:8px;font-size:.85rem"></i>${l}
    </div>`).join('');
}

renderSkills(); renderProjects(); renderCerts(); renderLangs();

// ── STARFIELD ─────────────────────────────────────────────────────
const canvas = $('stars-canvas'); const ctx = canvas.getContext('2d');
let W, H, stars = [];
function initStars() {
    W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight;
    stars = Array.from({ length: 120 }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        r: Math.random() * 1.5 + .3,
        o: Math.random(), speed: Math.random() * .3 + .1, dir: Math.random() * Math.PI * 2,
        twinkle: Math.random() * 2 + 1
    }));
}
function drawStars(t) {
    ctx.clearRect(0, 0, W, H);
    stars.forEach(s => {
        s.o = .15 + .35 * (.5 + .5 * Math.sin(t * .001 * s.twinkle));
        s.x += Math.cos(s.dir) * s.speed * .2; s.y += Math.sin(s.dir) * s.speed * .2;
        if (s.x < 0) s.x = W; if (s.x > W) s.x = 0; if (s.y < 0) s.y = H; if (s.y > H) s.y = 0;
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${Math.random() > 0.6 ? '99,102,241' : '59,130,246'},${s.o})`;
        ctx.fill();
    });
    requestAnimationFrame(drawStars);
}
initStars(); requestAnimationFrame(drawStars);
window.addEventListener('resize', initStars);

// ── CURSOR ────────────────────────────────────────────────────────
const glow = $('cursor-glow'), dot = $('cursor-dot');
let mx = 0, my = 0, cx = 0, cy = 0;
document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; dot.style.left = mx + 'px'; dot.style.top = my + 'px'; });
(function animCursor() { cx += (mx - cx) * .1; cy += (my - cy) * .1; glow.style.left = cx + 'px'; glow.style.top = cy + 'px'; requestAnimationFrame(animCursor); })();

// ── TYPEWRITER ────────────────────────────────────────────────────
const titles = ['HTML Developer', 'CSS Designer', 'JavaScript Developer', 'Frontend Developer', 'UI Craftsman'];
let ti = 0, ci = 0, del = false;
const tw = $('typewriter');
tw.innerHTML = '<span id="tw-text"></span><span style="color:var(--neon);animation:blink 1s infinite">|</span>';
const twEl = document.getElementById('tw-text');
function typewrite() {
    const current = titles[ti];
    if (!del) {
        twEl.textContent = current.slice(0, ++ci);
        if (ci === current.length) { del = true; setTimeout(typewrite, 2000); return; }
    } else {
        twEl.textContent = current.slice(0, --ci);
        if (ci === 0) { del = false; ti = (ti + 1) % titles.length; }
    }
    setTimeout(typewrite, del ? 60 : 90);
}
typewrite();

// ── TILT EFFECT ───────────────────────────────────────────────────
const tiltCard = $('tiltCard');
tiltCard && tiltCard.addEventListener('mousemove', e => {
    const r = tiltCard.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5;
    const y = -(e.clientY - r.top) / r.height + .5;
    tiltCard.style.transform = `perspective(1000px) rotateX(${y * 10}deg) rotateY(${x * 10}deg) translateZ(10px)`;
});
tiltCard && tiltCard.addEventListener('mouseleave', () => { tiltCard.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)'; });

// ── PROJECT CARD TILT ─────────────────────────────────────────────
document.addEventListener('mousemove', e => {
    document.querySelectorAll('.project-card').forEach(card => {
        const r = card.getBoundingClientRect();
        if (e.clientX > r.left - 50 && e.clientX < r.right + 50 && e.clientY > r.top - 50 && e.clientY < r.bottom + 50) {
            const x = (e.clientX - r.left - r.width / 2) / (r.width / 2);
            const y = (e.clientY - r.top - r.height / 2) / (r.height / 2);
            card.style.transform = `perspective(800px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg) translateY(-8px)`;
        } else {
            card.style.transform = '';
        }
    });
});

// ── SCROLL REVEAL ─────────────────────────────────────────────────
const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
}, { threshold: .12 });
document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

// ── TIMELINE REVEAL ───────────────────────────────────────────────
const obs2 = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.style.animation = 'slideIn .7s ease forwards'; e.target.style.opacity = '1'; } });
}, { threshold: .2 });
document.querySelectorAll('.timeline-item').forEach(el => obs2.observe(el));

// ── NAVBAR ────────────────────────────────────────────────────────
const navbar = $('navbar');
window.addEventListener('scroll', () => {
    closeMenu();
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    const secs = ['hero', 'about', 'skills', 'projects', 'education', 'certifications', 'contact'];
    let current = 'hero';
    secs.forEach(id => {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) current = id;
    });
    navbar.querySelectorAll('a').forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
});

// ── FORM ──────────────────────────────────────────────────────────
$('contactForm').addEventListener('submit', e => {
    e.preventDefault();
    const btn = e.target.querySelector('[type=submit]');
    btn.innerHTML = '<i class="fas fa-check"></i>&nbsp; Sent!';
    btn.style.background = 'linear-gradient(135deg,#10b981,#059669)';
    setTimeout(() => { btn.innerHTML = '<i class="fas fa-paper-plane"></i>&nbsp; Send Message'; btn.style.background = ''; e.target.reset(); }, 3000);
});
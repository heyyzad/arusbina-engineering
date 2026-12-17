document.documentElement.classList.add('js');
const page = document.body.dataset.page;
const on = p => (p === page ? ' class="on"' : '');
const logo = '<a class="logo" href="index.html" aria-label="Arusbina Engineering home"><b>ABE</b><span>ARUSBINA<br>ENGINEERING</span></a>';
const sol = [
  ['engineering', 'Engineering & Design', 'Studies, single-line diagrams, detailed design'],
  ['assembly', 'Panel Assembly', 'Switchboards and control panels built in-house'],
  ['fat', 'Factory Acceptance Test', 'Witnessed testing before dispatch'],
  ['installation', 'Site Installation', 'Delivery, cabling and termination'],
  ['commissioning', 'Testing & Commissioning', 'Energisation and handover records'],
  ['trading', 'Project Trading', 'Components supplied to your BQ']
];
const megaCol = a => '<div>' + a.map(s => `<a class="m" href="solutions.html#${s[0]}"><b>${s[1]}<i data-lucide="arrow-up-right"></i></b><small>${s[2]}</small></a>`).join('') + '</div>';

document.getElementById('header').outerHTML = `
<header class="hd" id="hd">
  <div class="hd-top"><div class="wrap">
    <span class="l">A concept site for a made-up company. Every name, figure and number is a sample.</span>
    <span class="r"><a href="contact.html">03-0000 0000</a><span class="lang"><button class="on">EN</button> / <button>BM</button></span></span>
  </div></div>
  <div class="hd-main"><div class="wrap">
    ${logo}
    <ul class="nav" id="nav">
      <li><a href="about.html"${on('about')}>About</a></li>
      <li class="has-mega"><a href="solutions.html"${on('solutions')}>Solutions <i data-lucide="chevron-down"></i></a>
        <div class="mega"><div class="wrap">${megaCol(sol.slice(0, 2))}${megaCol(sol.slice(2, 4))}${megaCol(sol.slice(4))}
          <a class="feat" href="solutions.html"><img src="img/pn1.jpg" alt=""><span>How we deliver a project, stage by stage →</span></a>
        </div></div></li>
      <li><a href="projects.html"${on('projects')}>Projects</a></li>
      <li><a href="careers.html"${on('careers')}>Careers</a></li>
      <li><a href="contact.html"${on('contact')}>Contact</a></li>
    </ul>
    <div class="hd-act">
      <a class="btn" href="contact.html">Request a quotation <i data-lucide="arrow-right"></i></a>
      <button class="icon-btn burger" id="burger" aria-label="Menu" aria-expanded="false"><i data-lucide="menu"></i></button>
    </div>
  </div></div>
</header>`;

document.getElementById('footer').outerHTML = `
<div class="cta"><div class="wrap"><h2>Have a project that needs power?</h2><a class="btn dark" href="contact.html">Request a quotation <i data-lucide="arrow-right"></i></a></div></div>
<footer class="ft"><div class="wrap">
  <div class="ft-grid">
    <div>${logo}<p style="margin-top:22px;max-width:320px">Electrical power systems from start to finish: design, assembly, testing, installation and commissioning.</p></div>
    <div><h4>Solutions</h4><ul>${sol.map(s => `<li><a href="solutions.html#${s[0]}">${s[1]}</a></li>`).join('')}</ul></div>
    <div><h4>Company</h4><ul><li><a href="about.html">About us</a></li><li><a href="projects.html">Projects</a></li><li><a href="careers.html">Careers</a></li><li><a href="contact.html">Contact</a></li></ul></div>
    <div><h4>Head office</h4><ul><li>Arusbina Engineering</li><li>Rawang (sample address)</li><li>03-0000 0000</li><li>hello@arusbina.example</li></ul></div>
  </div>
  <div class="ft-copy"><span>© 2026 Arusbina Engineering. Company no. 000000-X (sample)</span><span>A concept site for a made-up company. Every name, figure and number is a sample. Photos are stock images.</span></div>
</div></footer>`;

lucide.createIcons();

// mobile menu
const burger = document.getElementById('burger');
burger.addEventListener('click', () => {
  const open = document.body.classList.toggle('nav-open');
  burger.setAttribute('aria-expanded', open);
});

// header hides on scroll down, returns on scroll up
const hd = document.getElementById('hd');
let last = 0;
addEventListener('scroll', () => {
  const y = scrollY;
  hd.classList.toggle('hide', y > last && y > 300 && !document.body.classList.contains('nav-open'));
  last = y;
}, { passive: true });

// reveal + counters
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in');
  e.target.querySelectorAll('[data-to]').forEach(n => {
    const to = +n.dataset.to, t0 = performance.now();
    const tick = t => { const k = Math.min(1, (t - t0) / 1400); n.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  });
  io.unobserve(e.target);
}), { threshold: .18 });
document.querySelectorAll('.rev').forEach(el => io.observe(el));

// hero slider
const slides = [...document.querySelectorAll('.slide')], hbtn = [...document.querySelectorAll('.hero-nav button')];
if (slides.length) {
  const show = i => { slides.forEach((s, k) => s.classList.toggle('on', k === i)); hbtn.forEach((b, k) => b.classList.toggle('on', k === i)); };
  hbtn.forEach((b, i) => {
    b.addEventListener('click', () => show(i));
    b.querySelector('i').addEventListener('animationend', () => show((i + 1) % slides.length));
  });
}

// tab sets (solutions tabs, process steps)
document.querySelectorAll('[data-tabs]').forEach(set => {
  const tabs = [...set.querySelectorAll('[role=tab]')], panels = [...set.querySelectorAll('[role=tabpanel]')];
  const pick = i => { tabs.forEach((t, k) => t.setAttribute('aria-selected', k === i)); panels.forEach((p, k) => p.classList.toggle('on', k === i)); };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => pick(i));
    t.addEventListener('keydown', e => {
      const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (!d) return; e.preventDefault();
      const n = (i + d + tabs.length) % tabs.length; pick(n); tabs[n].focus();
    });
  });
});

// carousel
document.querySelectorAll('[data-car]').forEach(w => {
  const car = w.querySelector('.car');
  w.querySelectorAll('[data-dir]').forEach(b => b.addEventListener('click', () => car.scrollBy({ left: b.dataset.dir * 424, behavior: 'smooth' })));
});

// project filter
const chips = [...document.querySelectorAll('.chips button')];
if (chips.length) {
  const cards = [...document.querySelectorAll('.proj')], count = document.getElementById('count');
  const apply = f => {
    let n = 0;
    cards.forEach(c => { const ok = f === 'all' || c.dataset.cat === f; c.hidden = !ok; if (ok) n++; });
    chips.forEach(c => c.classList.toggle('on', c.dataset.f === f));
    count.textContent = `Showing ${n} of ${cards.length} projects`;
  };
  chips.forEach(c => c.addEventListener('click', () => apply(c.dataset.f)));
  apply('all');
}

// contact form
const form = document.getElementById('rfq');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    form.querySelectorAll('[required]').forEach(i => {
      const bad = !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value));
      i.closest('.f').classList.toggle('bad', bad);
      if (bad && ok) { i.focus(); ok = false; }
    });
    if (ok) form.parentElement.classList.add('sent');
  });
  form.querySelectorAll('[required]').forEach(i => i.addEventListener('input', () => i.closest('.f').classList.remove('bad')));
  const file = document.getElementById('file');
  file.addEventListener('change', () => { document.getElementById('fname').textContent = file.files.length ? [...file.files].map(f => f.name).join(', ') : 'Attach SLD, BQ or specification (PDF, DWG, XLSX)'; });
}

// sub-navigation highlight on solutions page
const subs = [...document.querySelectorAll('.subnav a')];
if (subs.length) {
  const so = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) subs.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id)); }), { rootMargin: '-40% 0px -55% 0px' });
  subs.forEach(a => so.observe(document.querySelector(a.getAttribute('href'))));
}

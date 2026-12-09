document.documentElement.classList.add('js');

/* ---------- Navigation: mobile toggle + scrolled state ---------- */
const siteNav = document.querySelector('nav.site-nav');
if (siteNav) {
  const navLinks = siteNav.querySelector('.nav-links');
  const toggle = document.createElement('button');
  toggle.className = 'nav-toggle';
  toggle.type = 'button';
  toggle.setAttribute('aria-label', 'Toggle menu');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.innerHTML = '<span></span>';
  if (navLinks) {
    navLinks.id = navLinks.id || 'primary-menu';
    toggle.setAttribute('aria-controls', navLinks.id);
    navLinks.before(toggle);
  }

  const setOpen = (open) => {
    siteNav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  };
  toggle.addEventListener('click', () => setOpen(!siteNav.classList.contains('open')));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
  navLinks?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
  window.matchMedia('(min-width: 821px)').addEventListener('change', (e) => { if (e.matches) setOpen(false); });

  const onScroll = () => siteNav.classList.toggle('scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ---------- Scroll progress bar on every page ---------- */
if (!document.querySelector('.scroll-progress')) {
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.prepend(bar);
}

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion) {
  window.addEventListener('pointermove', (event) => {
    document.documentElement.style.setProperty('--mx', `${event.clientX}px`);
    document.documentElement.style.setProperty('--my', `${event.clientY}px`);
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('section, .pillar, .entry, .project-card, .pub, .media-card').forEach((element, index) => {
    element.classList.add('reveal');
    element.style.transitionDelay = `${Math.min(index % 3, 2) * 70}ms`;
    revealObserver.observe(element);
  });

  document.querySelectorAll('.pillar, .project-card, .entry, .media-card').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      if (window.innerWidth < 821) return;
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${x * 3}deg) rotateX(${y * -3}deg) translateY(-5px)`;
    });
    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });
}

document.querySelectorAll('img').forEach((image) => {
  image.addEventListener('error', () => image.classList.add('image-error'));
});

const progress = document.querySelector('.scroll-progress');
if (progress) {
  const updateProgress = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0}%`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();
}

if (!document.querySelector('.pepper-dock')) {
  const pepper = document.createElement('div');
  pepper.className = 'pepper-dock';
  pepper.setAttribute('aria-hidden', 'true');
  pepper.innerHTML = `
    <div class="antenna"></div>
    <div class="head">
      <div class="face">
        <span class="eye left"></span>
        <span class="eye right"></span>
      </div>
    </div>
    <div class="body"></div>
  `;
  document.body.appendChild(pepper);
}
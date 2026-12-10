/* ---- Typed Text Effect ---- */
const typedEl = document.getElementById('typedText');
const phrases = [
  'Frontend Developer',
  'UI/UX Designer',
  'JavaScript Specialist',
  'Website Performance Optimizer',
  'Interactive Experience Creator',
  'Web Interface Architect'
];
let phraseIndex = 0, charIndex = 0, isDeleting = false;

function typeWriter() {
  if (motionPreference.matches) {
    typedEl.textContent = phrases[0];
    return;
  }
  const current = phrases[phraseIndex];
  if (isDeleting) {
    typedEl.textContent = current.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typedEl.textContent = current.substring(0, charIndex + 1);
    charIndex++;
  }
  if (!isDeleting && charIndex === current.length) {
    setTimeout(() => { isDeleting = true; typeWriter(); }, 1800);
    return;
  }
  if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
  }
  setTimeout(typeWriter, isDeleting ? 50 : 90);
}
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
if (typedEl) {
  if (motionPreference.matches) typedEl.textContent = phrases[0];
  else setTimeout(typeWriter, 800);
}

/* ---- Navbar scroll effect ---- */
const navbar = document.getElementById('navbar');
const topButton = document.getElementById('backToTop');
const navSections = Array.from(document.querySelectorAll('.nav-link'), link => ({
  link, section: document.querySelector(link.getAttribute('href'))
})).reverse();
let scrollQueued = false;

function updateNavigation() {
  scrollQueued = false;
  const y = window.scrollY;
  const active = navSections.find(({ section }) => section.offsetTop <= y + 120);
  navbar.classList.toggle('scrolled', y > 50);
  topButton.classList.toggle('visible', y > 400);
  topButton.inert = y <= 400;
  for (const item of navSections) {
    item.link.classList.toggle('active', item === active);
    if (item === active) item.link.setAttribute('aria-current', 'location');
    else item.link.removeAttribute('aria-current');
  }
}

function queueNavigation() {
  if (scrollQueued) return;
  scrollQueued = true;
  requestAnimationFrame(updateNavigation);
}
window.addEventListener('scroll', queueNavigation, { passive: true });
updateNavigation();

/* ---- Mobile menu toggle ---- */
const navToggle = document.getElementById('navToggle');
const mobileMenu = document.getElementById('mobileMenu');
function setMenu(open) {
  mobileMenu.classList.toggle('open', open);
  mobileMenu.inert = !open;
  navToggle.classList.toggle('open', open);
  navToggle.setAttribute('aria-expanded', String(open));
}
navToggle.addEventListener('click', () => setMenu(mobileMenu.inert));
mobileMenu.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (!link) return;
  setMenu(false);
  const target = document.querySelector(link.hash);
  target.tabIndex = -1;
  target.focus({ preventScroll: true });
});
document.addEventListener('click', event => {
  if (!mobileMenu.inert && !navbar.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !mobileMenu.inert) {
    setMenu(false);
    navToggle.focus();
  }
});
window.matchMedia('(min-width: 769px)').addEventListener('change', event => {
  if (event.matches) setMenu(false);
});

/* ---- Scroll Reveal ---- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ---- Skill bar animation ---- */
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.level-fill').forEach(bar => {
        const level = bar.getAttribute('data-level');
        setTimeout(() => { bar.style.width = level + '%'; }, 300);
      });
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.skill-card').forEach(card => barObserver.observe(card));

/* ---- Back to top ---- */
topButton.addEventListener('click', () => {
  document.querySelector('.nav-logo').focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: motionPreference.matches ? 'instant' : 'smooth' });
});

/* ---- Footer year ---- */
const yearEl = document.getElementById('currentYear');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ---- Contact form ---- */
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  const fields = ['name', 'email', 'subject', 'message'].map(name => contactForm.elements.namedItem(name));
  const submitButton = contactForm.querySelector('button[type="submit"]');
  const success = document.getElementById('formSuccess');
  const error = document.getElementById('sendError');

  function showError(message) {
    error.textContent = message;
    error.hidden = false;
  }

  contactForm.addEventListener('submit', async event => {
    event.preventDefault();
    if (submitButton.disabled) return;
    success.classList.remove('show');
    error.hidden = true;

    let firstInvalid;
    for (const field of fields) {
      field.value = field.value.trim();
      const valid = field.validity.valid && (field.type !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value));
      field.closest('.form-group').classList.toggle('error', !valid);
      field.setAttribute('aria-invalid', String(!valid));
      if (!valid && !firstInvalid) firstInvalid = field;
    }
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const accessKey = contactForm.elements.namedItem('access_key')?.value.trim();

    if (!accessKey || accessKey === 'YOUR_WEB3FORMS_ACCESS_KEY') {
      showError('The contact form is awaiting setup. Please email ayshtech.dev@gmail.com directly.');
      return;
    }

    submitButton.disabled = true;
    submitButton.classList.add('loading');
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(contactForm),
        signal: controller.signal
      });

      const result = await response.json();

      if (!response.ok || result.success !== true) {
        throw new Error('Request rejected');
      }
      contactForm.reset();
      success.classList.add('show');
    } catch {
      showError('We could not confirm your submission. Your message is still here. Please retry or email ayshtech.dev@gmail.com.');
    } finally {
      clearTimeout(timeout);
      submitButton.classList.remove('loading');
      submitButton.disabled = false;
    }
  });
}


/* ---- Smooth hover parallax on hero banner ---- */
const heroBanner = document.querySelector('.hero-banner-img');
if (heroBanner) {
  const hero = document.querySelector('.hero');
  let frame = 0;
  let pointerX = 0;
  let pointerY = 0;
  hero.addEventListener('mousemove', event => {
    if (motionPreference.matches) return;
    pointerX = event.clientX;
    pointerY = event.clientY;
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const rect = hero.getBoundingClientRect();
      const x = ((pointerX - rect.left) / rect.width - 0.5) * 12;
      const y = ((pointerY - rect.top) / rect.height - 0.5) * 8;
      heroBanner.style.transform = `scale(1.04) translate(${x}px, ${y}px)`;
    });
  });
  hero.addEventListener('mouseleave', () => {
    cancelAnimationFrame(frame);
    frame = 0;
    heroBanner.style.transform = 'scale(1) translate(0, 0)';
  });
  heroBanner.style.transition = 'transform 0.6s cubic-bezier(0.22,1,0.36,1)';
}

/* ---- JSON project catalogue ---- */
async function loadProjects() {
  const grid = document.getElementById('projectGrid');
  const template = document.getElementById('projectCard');
  const status = document.getElementById('projectsStatus');
  try {
    const response = await fetch('./projects.json');
    if (!response.ok) throw new Error('Catalogue unavailable');
    const { projects } = await response.json();
    if (!Array.isArray(projects)) throw new Error('Missing projects array');

    const cards = document.createDocumentFragment();
    const ids = new Set();
    for (const project of projects) {
      const required = ['id', 'name', 'image', 'description', 'github', 'liveDemo'];
      if (!required.every(key => typeof project?.[key] === 'string' && project[key].trim()) ||
        !Array.isArray(project.technologies) || !project.technologies.every(tag => typeof tag === 'string')) {
        throw new Error('Invalid project record');
      }
      if (ids.has(project.id)) continue;
      const card = template.content.firstElementChild.cloneNode(true);
      card.dataset.projectId = project.id;
      card.querySelector('.project-title').textContent = project.name;
      card.querySelector('.project-desc').textContent = project.description;
      const image = card.querySelector('img');
      image.alt = project.alt || project.name + ' website preview';
      if (project.width && project.height) {
        image.width = project.width;
        image.height = project.height;
      }
      if (project.smallImage && project.width) {
        image.sizes = '(max-width: 648px) calc(100vw - 48px), (max-width: 1024px) 600px, (max-width: 1200px) calc(50vw - 38px), 562px';
        image.srcset = `${project.smallImage} 720w, ${project.image} ${project.width}w`;
      }
      image.src = project.image;
      const tags = card.querySelector('.project-tags');
      for (const technology of project.technologies) {
        const tag = document.createElement('span');
        tag.textContent = technology;
        tags.append(tag);
      }
      for (const link of card.querySelectorAll('[data-project-link]')) {
        const url = new URL(project[link.dataset.projectLink]);
        if (!['https:', 'http:'].includes(url.protocol)) throw new Error('Invalid project URL');
        link.href = url.href;
        const purpose = link.dataset.projectLink === 'github' ? 'GitHub repository' : 'Live demo';
        link.setAttribute('aria-label', purpose + ' for ' + project.name);
      }
      card.style.transitionDelay = (ids.size * 0.08) + 's';
      cards.append(card);
      ids.add(project.id);
    }
    grid.replaceChildren(cards);
    for (const card of grid.children) revealObserver.observe(card);
    status.hidden = grid.childElementCount > 0;
    status.textContent = status.hidden ? '' : 'No projects are listed yet.';
  } catch {
    status.hidden = false;
    status.textContent = location.protocol === 'file:'
      ? 'To view projects locally, open the portfolio using Live Server.'
      : 'Projects could not be loaded. Please refresh to try again.';
  } finally {
    grid.setAttribute('aria-busy', 'false');
    // Continue the original stagger sequence from the last project into the social cards.
    document.querySelectorAll('.social-grid .social-card').forEach((card, index) => {
      card.style.transitionDelay = ((grid.childElementCount + index) * 0.08) + 's';
    });
  }
}
loadProjects();

// Footer year

document.getElementById('year').textContent = new Date().getFullYear();

// Dark/Light theme toggle

const themeToggle = document.getElementById('themeToggle');
const rootEl = document.documentElement;

function applyTheme(theme) {
  rootEl.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
  if (themeToggle) themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
}

const savedTheme = localStorage.getItem('theme')
  || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
applyTheme(savedTheme);

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const next = rootEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
  });
}

// Typing effect for the hero role text

const roles = [
  'Computer Science Student',
  'Data Analytics Intern',
  'Technology Enthusiast'
];

const typedEl = document.getElementById('typedRole');
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeLoop() {
  if (!typedEl) return;
  const currentRole = roles[roleIndex];

  if (isDeleting) {
    charIndex--;
  } else {
    charIndex++;
  }

  typedEl.textContent = currentRole.slice(0, charIndex);

  let delay = isDeleting ? 40 : 90;

  if (!isDeleting && charIndex === currentRole.length) {
    delay = 1400; // pause at full word
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 300;
  }

  setTimeout(typeLoop, delay);
}

// Respect users who prefer reduced motion: show the first role statically

if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  if (typedEl) typedEl.textContent = roles[0];
} else {
  typeLoop();
}


// Mobile nav toggle

const siteNavEl = document.getElementById('siteNav');
 
if (siteNavEl && window.bootstrap) {
  const navCollapse = bootstrap.Collapse.getOrCreateInstance(siteNavEl, { toggle: false });
 
  siteNavEl.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 640) navCollapse.hide();
    });
  });
}


// Scroll-spy: highlight the current section's nav link

const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.site-nav a');

const spyObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { rootMargin: '-40% 0px -50% 0px' });

sections.forEach(section => spyObserver.observe(section));


// Fade-up tags
const tagItems = document.querySelectorAll('.tag-list li');

const tagObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('is-visible'), i * 40);
      tagObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

tagItems.forEach(item => tagObserver.observe(item));

// Project filter buttons

const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('#projectGrid .project-card');

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');

    const filter = btn.dataset.filter;
    projectCards.forEach(card => {
      const col = card.closest('.col-md-4') || card;
      const show = filter === 'all' || card.dataset.category === filter;
      col.style.display = show ? '' : 'none';
    });
  });
});


// Back-to-top button

const backToTop = document.getElementById('backToTop');

if (backToTop) {
  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('is-visible', window.scrollY > 500);
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}


// Project detail modal

const githubIcon = `<svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>`;
 
const lockIcon = `<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M8 1a3 3 0 0 0-3 3v2H4a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1h-1V4a3 3 0 0 0-3-3zm-1.5 3a1.5 1.5 0 1 1 3 0v2h-3V4z"/></svg>`;
 
const projectData = {
  'labour-claims': {
    title: "Labour Claims Analytics Dashboard",
    description: "Analyzed labour claims datasets to identify recurring legal risks and workforce trends. Built dashboards that supported strategic decisions across multiple business units.",
    features: [
      "Cleaned and structured labour claims datasets.",
      "Built interactive dashboards used by Legal, HR, Finance, and Aviation teams",
      "Identified recurring risk and compliance patterns to support decision-making"
    ],
    tech: ["Excel", "Power BI", "Data Analytics"],
    github: null // private project
  },
  'inventory-system': {
    title: "Inventory & Sales Tracking System",
    description: "Developed a database-driven inventory management system for small businesses using SQL and software engineering principles.",
    features: [
      "Designed a relational database schema for tracking inventory and sales",
      "Implemented reporting, low-stock alerts, and sales summaries",
      "Developed a Python-based Inventory & Sales Tracking System for small retail shops, enabling product management, real-time stock updates, and automated sales processing."
    ],
    tech: ["SQL", "MySQL", "Python"],
    github: "https://github.com/kimunilaz/Prog1_Summative_GoupF_Project.git"
  },
  'budget-tracker': {
    title: "Budget Tracker",
    description: "Created a Python application that enables users to track expenses and manage personal finances efficiently.",
    features: [
      "Built with Python for tracking income and expenses",
      "Helps users review and manage personal finances efficiently"
    ],
    tech: ["Python"],
    github: "https://github.com/UMUVANDIMWE-JIsabelle/Budget_Tracker_Formative_Prog_1.git"
  }
};
 
const projectModalEl = document.getElementById('projectModal');
 
function fillProjectModal(key) {
  const data = projectData[key];
  if (!data) return;
 
  document.getElementById('modalTitle').textContent = data.title;
  document.getElementById('modalDescription').textContent = data.description;
 
  const featuresList = document.getElementById('modalFeatures');
  featuresList.innerHTML = '';
  data.features.forEach(f => {
    const li = document.createElement('li');
    li.textContent = f;
    featuresList.appendChild(li);
  });
 
  const techList = document.getElementById('modalTech');
  techList.innerHTML = '';
  data.tech.forEach(t => {
    const li = document.createElement('li');
    li.textContent = t;
    techList.appendChild(li);
  });
 
  const githubWrap = document.getElementById('modalGithubWrap');
  githubWrap.innerHTML = data.github
    ? `<a class="github-link" href="${data.github}" target="_blank" rel="noopener">${githubIcon} View on GitHub</a>`
    : `<p class="private-badge">${lockIcon} Private project — code not publicly available</p>`;
}
 
if (projectModalEl) {
  projectModalEl.addEventListener('show.bs.modal', (event) => {
    const trigger = event.relatedTarget;
    const key = trigger?.dataset.project;
    if (key) fillProjectModal(key);
  });
}




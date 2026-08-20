const SECTIONS = [
  { id: 'section-nav',       file: 'sections/nav.html'       },
  { id: 'section-hero',      file: 'sections/hero.html'      },
  { id: 'section-services',  file: 'sections/services.html'  },
  { id: 'section-projects',  file: 'sections/projects.html'  },
  { id: 'section-process',   file: 'sections/process.html'   },
  { id: 'section-licensing', file: 'sections/licensing.html' },
  { id: 'section-stats',     file: 'sections/stats.html'     },
  { id: 'section-contact',   file: 'sections/contact.html'   },
  { id: 'section-footer',    file: 'sections/footer.html'    },
];

async function loadSections() {
  const loadPromises = SECTIONS.map(async ({ id, file }) => {
    const container = document.getElementById(id);
    if (!container) return;

    try {
      const res  = await fetch(file);
      if (!res.ok) throw new Error(`Failed to load ${file}: ${res.status}`);
      const html = await res.text();
      container.innerHTML = html;
    } catch (err) {
      console.error(`[HVAC] Section load error: ${err.message}`);
    }
  });

  await Promise.all(loadPromises);
}

function updateThemeIcons(isDark) {
  const icon = document.getElementById('theme-icon');
  const iconMobile = document.getElementById('theme-icon-mobile');
  // In dark mode show sun (to switch to light); in light mode show moon (to switch to dark)
  const label = isDark ? 'light_mode' : 'dark_mode';
  if (icon) icon.textContent = label;
  if (iconMobile) iconMobile.textContent = label;
}

function initTheme() {
  const html = document.getElementById('html-root');
  // HVAC defaults to dark; only override if user explicitly chose light
  const saved = localStorage.getItem('theme-hvac');
  const isDark = saved !== 'light';

  if (isDark) html.classList.add('dark');
  else html.classList.remove('dark');

  updateThemeIcons(isDark);

  function toggle() {
    const nowDark = html.classList.toggle('dark');
    localStorage.setItem('theme-hvac', nowDark ? 'dark' : 'light');
    updateThemeIcons(nowDark);
  }

  const btn = document.getElementById('theme-toggle');
  const btnMobile = document.getElementById('theme-toggle-mobile');
  if (btn) btn.addEventListener('click', toggle);
  if (btnMobile) btnMobile.addEventListener('click', toggle);
}

function initNav() {
    const openBtn = document.getElementById('mobile-menu-open');
    const closeBtn = document.getElementById('mobile-menu-close');
    const menu = document.getElementById('mobile-menu');
    
    if (openBtn && closeBtn && menu) {
        openBtn.addEventListener('click', () => {
            menu.classList.remove('translate-x-full');
        });

        closeBtn.addEventListener('click', () => {
            menu.classList.add('translate-x-full');
        });

        // Close menu when a link is clicked
        document.querySelectorAll('.mobile-nav-link').forEach(link => {
            link.addEventListener('click', () => {
                menu.classList.add('translate-x-full');
            });
        });
    }
}

function initAnimations() {
    // Scroll Reveal Animation
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // Trigger number animation if it has stats
                if(entry.target.querySelectorAll('.stat-number').length > 0) {
                    animateNumbers(entry.target);
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal-up').forEach(el => {
        observer.observe(el);
    });

    // Navbar blur effect on scroll
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('shadow-md', 'bg-surface/90', 'border-b', 'border-structural-line');
                navbar.classList.remove('bg-surface/80', 'border-transparent');
            } else {
                navbar.classList.remove('shadow-md', 'bg-surface/90', 'border-b', 'border-structural-line');
                navbar.classList.add('bg-surface/80', 'border-transparent');
            }
        });
    }
}

// Number Counter Animation
function animateNumbers(container) {
    const numbers = container.querySelectorAll('.stat-number');
    numbers.forEach(num => {
        const target = parseInt(num.getAttribute('data-target'));
        const duration = 2000; // ms
        const step = target / (duration / 16); // 60fps
        let current = 0;
        
        const updateNum = () => {
            current += step;
            if(current < target) {
                num.innerText = Math.ceil(current).toLocaleString();
                requestAnimationFrame(updateNum);
            } else {
                num.innerText = target.toLocaleString();
            }
        };
        requestAnimationFrame(updateNum);
    });
}

async function init() {
    // Apply saved theme before sections load to avoid flash
    const html = document.getElementById('html-root');
    const saved = localStorage.getItem('theme-hvac');
    if (saved === 'light') html.classList.remove('dark');
    else html.classList.add('dark');

    await loadSections();
    initTheme();
    initNav();
    initAnimations();
}

document.addEventListener('DOMContentLoaded', init);

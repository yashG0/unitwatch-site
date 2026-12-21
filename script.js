(() => {
  const screenshots = [
    {
      src: 'assets/screen-inspector.png',
      alt: 'UnitWatch inspecting pipewire.service with cgroup v2 metrics and journal logs',
      caption: 'Active inspector showing pipewire.service cgroup v2 metrics, guarded Stop/Restart controls, and live journalctl output.',
    },
    {
      src: 'assets/screen-search.png',
      alt: 'UnitWatch searching for podman.service in Inactive state',
      caption: 'Instant unit search filtering inactive services like podman.service with unit file metadata and lifecycle actions.',
    },
    {
      src: 'assets/screen-empty.png',
      alt: 'UnitWatch adaptive split view showing active user units',
      caption: 'Adaptive Libadwaita split view listing active user session units grouped by state and domain category.',
    },
    {
      src: 'assets/screen-about.png',
      alt: 'UnitWatch About dialog showing version 1.0.0 and teal logo',
      caption: 'Native AdwAboutDialog featuring the UnitWatch v1.0.0 icon, credits, and GPL-3.0 legal information.',
    },
  ];

  // Sticky header border on scroll
  const header = document.getElementById('site-header');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 12);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile nav toggle
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  mobileBtn.addEventListener('click', () => {
    const expanded = mobileBtn.getAttribute('aria-expanded') === 'true';
    mobileBtn.setAttribute('aria-expanded', String(!expanded));
    mobileNav.hidden = expanded;
  });
  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileBtn.setAttribute('aria-expanded', 'false');
      mobileNav.hidden = true;
    });
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 720 && !mobileNav.hidden) {
      mobileBtn.setAttribute('aria-expanded', 'false');
      mobileNav.hidden = true;
    }
  });

  // Hero screenshot showcase tabs
  let currentIndex = 0;
  const showcaseTabs = document.querySelectorAll('.showcase-tab');
  const heroImg = document.getElementById('hero-preview-img');
  const heroCaption = document.getElementById('hero-preview-caption');

  showcaseTabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => {
      currentIndex = idx;
      showcaseTabs.forEach((t) => {
        t.classList.toggle('active', t === tab);
        t.setAttribute('aria-selected', String(t === tab));
      });
      heroImg.style.opacity = '0.35';
      const item = screenshots[idx];
      const loader = new Image();
      loader.onload = () => {
        heroImg.src = item.src;
        heroImg.alt = item.alt;
        heroCaption.textContent = item.caption;
        heroImg.style.opacity = '1';
      };
      loader.src = item.src;
    });
  });

  // CLI docs tabs
  const cliTabs = document.querySelectorAll('.cli-tab');
  const cliPanels = document.querySelectorAll('.cli-panel');
  cliTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const targetId = tab.dataset.panel;
      cliTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      cliPanels.forEach((panel) => {
        const active = panel.id === targetId;
        panel.classList.toggle('active', active);
        panel.hidden = !active;
      });
    });
  });

  // Install tabs
  const installTabs = document.querySelectorAll('.install-tab');
  const installPanels = document.querySelectorAll('.install-panel');
  installTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const targetId = tab.dataset.panel;
      installTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      installPanels.forEach((panel) => {
        const active = panel.id === targetId;
        panel.classList.toggle('active', active);
        panel.hidden = !active;
      });
    });
  });

  // Copy buttons
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const el = document.getElementById(btn.dataset.target);
      if (!el) return;
      try {
        await navigator.clipboard.writeText(el.textContent.trim());
        btn.textContent = 'Copied!';
        btn.classList.add('copied');
        setTimeout(() => {
          btn.textContent = 'Copy';
          btn.classList.remove('copied');
        }, 1800);
      } catch {
        btn.textContent = 'Failed';
        setTimeout(() => (btn.textContent = 'Copy'), 1500);
      }
    });
  });

  // Lightbox viewer
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');

  let lightboxIndex = 0;

  const renderLightbox = () => {
    const item = screenshots[lightboxIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxCaption.textContent = item.caption;
  };

  const openLightbox = (index) => {
    lightboxIndex = (index + screenshots.length) % screenshots.length;
    renderLightbox();
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    lightbox.hidden = true;
    document.body.style.overflow = '';
  };

  document.getElementById('hero-zoom-btn').addEventListener('click', () => openLightbox(currentIndex));
  document.querySelectorAll('.gallery-btn').forEach((btn) => {
    btn.addEventListener('click', () => openLightbox(Number(btn.dataset.index)));
  });

  closeBtn.addEventListener('click', closeLightbox);
  prevBtn.addEventListener('click', () => {
    lightboxIndex = (lightboxIndex - 1 + screenshots.length) % screenshots.length;
    renderLightbox();
  });
  nextBtn.addEventListener('click', () => {
    lightboxIndex = (lightboxIndex + 1) % screenshots.length;
    renderLightbox();
  });
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') prevBtn.click();
    if (e.key === 'ArrowRight') nextBtn.click();
  });
})();

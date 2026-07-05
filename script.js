const pages = {
    home: document.getElementById('page-home'),
    work: document.getElementById('page-work'),
    about: document.getElementById('page-about'),
    news: document.getElementById('page-news'),
    contact: document.getElementById('page-contact')
  };

  const navLinks = document.querySelectorAll('.nav-links a[data-page]');
  const logo = document.getElementById('logoHome');

  function navigateTo(pageId) {
    // hide all pages
    Object.values(pages).forEach(p => p.classList.remove('active'));
    // show target
    if (pages[pageId]) pages[pageId].classList.add('active');
    // update nav active class
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.dataset.page === pageId) link.classList.add('active');
    });
    // close mobile menu if open
    const nav = document.getElementById('navLinks');
    if (window.innerWidth <= 768) {
      nav.style.display = 'none';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const page = link.dataset.page;
      navigateTo(page);
    });
  });

  logo.addEventListener('click', () => navigateTo('home'));

  // hamburger toggle
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('navLinks');
  hamburger.addEventListener('click', () => {
    if (nav.style.display === 'flex') {
      nav.style.display = 'none';
    } else {
      nav.style.display = 'flex';
      nav.style.flexDirection = 'column';
      nav.style.position = 'absolute';
      nav.style.top = '80px';
      nav.style.left = '20px';
      nav.style.background = '#fff';
      nav.style.padding = '24px';
      nav.style.borderRadius = '8px';
      nav.style.boxShadow = '0 12px 24px rgba(0,0,0,0.08)';
      nav.style.width = '200px';
      nav.style.gap = '16px';
      nav.style.zIndex = '999';
    }
  });

  // reset mobile nav on resize
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
      nav.style.display = 'flex';
      nav.style.flexDirection = 'row';
      nav.style.position = 'static';
      nav.style.background = 'transparent';
      nav.style.padding = '0';
      nav.style.width = 'auto';
      nav.style.boxShadow = 'none';
      nav.style.gap = '28px';
      nav.style.zIndex = 'auto';
    } else {
      if (nav.style.display !== 'flex') {
        nav.style.display = 'none';
      }
    }
  });

  // contact form submission (demo)
  document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you for your message. We will get back to you soon.');
    this.reset();
  });

  // expose navigateTo globally for inline onclick
  window.navigateTo = navigateTo;
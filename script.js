document.addEventListener('DOMContentLoaded', () => {
  // --- INITIALIZE LUCIDE ICONS ---
  lucide.createIcons();

  // --- DOM ELEMENTS ---
  const header = document.getElementById('header');
  const navLinks = document.getElementById('nav-links');
  const menuToggle = document.getElementById('menu-toggle');
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  const sections = document.querySelectorAll('section');
  const navItems = document.querySelectorAll('.nav-link');

  // --- MOBILE NAVIGATION ---
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const isMenuOpen = navLinks.classList.contains('active');
    
    // Ganti ikon menu ke close (x) atau sebaliknya
    menuToggle.innerHTML = isMenuOpen 
      ? '<i data-lucide="x"></i>' 
      : '<i data-lucide="menu"></i>';
    
    lucide.createIcons({
      attrs: {
        class: 'lucide-icon'
      },
      nameAttr: 'data-lucide',
      node: menuToggle
    });
  });

  // Tutup menu mobile ketika link diklik
  navItems.forEach(item => {
    item.addEventListener('click', () => {
      if (navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
        menuToggle.innerHTML = '<i data-lucide="menu"></i>';
        lucide.createIcons({
          attrs: {
            class: 'lucide-icon'
          },
          nameAttr: 'data-lucide',
          node: menuToggle
        });
      }
    });
  });

  // --- SCROLL EFFECTS ---
  window.addEventListener('scroll', () => {
    // 1. Header background shadow & blur on scroll
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // 2. Active menu navigation tracking (Scroll Spy)
    let current = '';
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (pageYOffset >= (sectionTop - 120)) {
        current = section.getAttribute('id');
      }
    });

    navItems.forEach(item => {
      item.classList.remove('active');
      if (item.getAttribute('href').includes(current)) {
        item.classList.add('active');
      }
    });
  });

  // --- DARK / LIGHT THEME TOGGLE ---
  const currentTheme = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', currentTheme);
  updateThemeIcon(currentTheme);

  themeToggle.addEventListener('click', () => {
    let theme = document.documentElement.getAttribute('data-theme');
    let newTheme = theme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
  });

  function updateThemeIcon(theme) {
    if (theme === 'dark') {
      themeToggle.innerHTML = '<i data-lucide="sun" id="theme-icon"></i>';
    } else {
      themeToggle.innerHTML = '<i data-lucide="moon" id="theme-icon"></i>';
    }
    
    lucide.createIcons({
      attrs: {
        class: 'lucide-icon'
      },
      nameAttr: 'data-lucide',
      node: themeToggle
    });
  }

  // --- FORM HANDLING (MOCK SUBMISSION) ---
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitButton = contactForm.querySelector('button[type="submit"]');
      const originalBtnText = submitButton.innerHTML;
      
      // Ambil data form
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const subject = document.getElementById('subject').value.trim();
      const message = document.getElementById('message').value.trim();
      
      // Validasi sederhana
      if (!name || !email || !subject || !message) {
        showStatus('Harap isi semua input form.', 'error');
        return;
      }
      
      // Tampilkan animasi loading
      submitButton.disabled = true;
      submitButton.innerHTML = 'Mengirim... <i data-lucide="loader" class="animate-spin"></i>';
      lucide.createIcons({
        attrs: { class: 'lucide-icon animate-spin' },
        nameAttr: 'data-lucide',
        node: submitButton
      });
      
      // Simulasi delay request AJAX (1.5 detik)
      setTimeout(() => {
        submitButton.disabled = false;
        submitButton.innerHTML = originalBtnText;
        lucide.createIcons({
          attrs: { class: 'lucide-icon' },
          nameAttr: 'data-lucide',
          node: submitButton
        });
        
        // Reset form dan tunjukkan pesan sukses
        contactForm.reset();
        showStatus('Pesan Anda berhasil dikirim! Saya akan segera menghubungi Anda.', 'success');
      }, 1500);
    });
  }

  function showStatus(message, type) {
    formStatus.textContent = message;
    formStatus.className = `form-status ${type}`;
    
    // Hilangkan status setelah 5 detik
    setTimeout(() => {
      formStatus.style.display = 'none';
      formStatus.className = 'form-status';
    }, 5000);
  }

  // --- REVEAL ON SCROLL ANIMATION ---
  // Menambahkan class reveal pada element tertentu agar di-animate ketika scroll
  const revealElements = document.querySelectorAll('.glass-card, .timeline-item, .section-title');
  
  revealElements.forEach(el => {
    el.classList.add('reveal');
  });

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Hanya trigger sekali saja
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });
});

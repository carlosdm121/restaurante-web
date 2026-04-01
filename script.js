/* ============================================================
   SAVOUR EVERY MOMENT — script.js
   Microinteracciones que activan las clases CSS del tema cálido
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ----------------------------------------------------------
     1. LOGO — recargar página al hacer clic
  ---------------------------------------------------------- */
  const logo = document.getElementById('logo-reload');
  if (logo) {
    logo.addEventListener('click', (e) => {
      e.preventDefault();
      window.location.reload();
    });
  }

  /* ----------------------------------------------------------
     2. HEADER — ocultar al bajar, mostrar al subir
  ---------------------------------------------------------- */
  const header = document.querySelector('.header');
  let lastScrollY = 0;
  let ticking = false;

  const handleScroll = () => {
    const currentY = window.scrollY;

    header.classList.toggle('scrolled', currentY > 20);

    // Ocultar al bajar, revelar al subir
    if (currentY > lastScrollY && currentY > 80) {
      header.classList.add('hidden');
    } else {
      header.classList.remove('hidden');
    }

    lastScrollY = currentY;
    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(handleScroll);
      ticking = true;
    }
  }, { passive: true });


  /* ----------------------------------------------------------
     3. HAMBURGER — menú móvil
  ---------------------------------------------------------- */
  const toggle    = document.getElementById('menu-toggle');
  const navMobile = document.querySelector('.nav-mobile');

  if (toggle && navMobile) {
    toggle.addEventListener('click', () => {
      const open = toggle.classList.toggle('active');
      navMobile.classList.toggle('open', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });

    navMobile.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        toggle.classList.remove('active');
        navMobile.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }


  /* ----------------------------------------------------------
     4. TABS — filtro de categorías
  ---------------------------------------------------------- */
  const tabs      = document.querySelectorAll('.tab');
  const menuItems = document.querySelectorAll('.menu-item');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const cat = tab.dataset.category;

      menuItems.forEach(item => {
        const match = cat === 'all' || item.dataset.category === cat;
        item.classList.toggle('hidden', !match);
      });

      // Activar preview del primer ítem visible
      const first = [...menuItems].find(i => !i.classList.contains('hidden'));
      if (first) activateItem(first);
    });
  });


  /* ----------------------------------------------------------
     5. PREVIEW DE IMAGEN — con transición suave
  ---------------------------------------------------------- */
  const previewImg = document.getElementById('preview-img');

  function activateItem(item) {
    menuItems.forEach(i => i.classList.remove('active'));
    item.classList.add('active');

    const src = item.dataset.img;
    if (!src || previewImg.src.endsWith(src)) return;

    previewImg.classList.add('switching');

    setTimeout(() => {
      previewImg.src = src;
      previewImg.alt = item.querySelector('h3')?.textContent || '';
      previewImg.classList.remove('switching');
    }, 200);
  }

  menuItems.forEach(item => {
    item.addEventListener('mouseenter', () => activateItem(item));
    item.addEventListener('click', () => activateItem(item));
  });

  // Estado inicial
  if (menuItems.length) {
    menuItems[0].classList.add('active');
    if (previewImg) {
      previewImg.src = menuItems[0].dataset.img || '';
      previewImg.alt = menuItems[0].querySelector('h3')?.textContent || '';
    }
  }


  /* ----------------------------------------------------------
     6. REVEAL — animaciones de entrada al hacer scroll
  ---------------------------------------------------------- */
  const reveals = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window && reveals.length) {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.10 }
    );

    reveals.forEach(el => observer.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('visible'));
  }

});
/* ═══════════════════════════════════════════════════════════
   IDUKO · script.js
   Scripts: navbar scroll, menú móvil, animaciones reveal,
            formulario de contacto (simulado / integrable)
═══════════════════════════════════════════════════════════ */

'use strict';

/* ── 1. NAVBAR: scroll state ── */
(function initNavbar() {
  const nav = document.getElementById('nav');
  if (!nav) return;

  function handleScroll() {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // estado inicial
})();


/* ── 2. MENÚ MÓVIL ── */
(function initMobileMenu() {
  const toggle = document.getElementById('navToggle');
  const menu   = document.getElementById('navMenu');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', function () {
    const isOpen = menu.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Cerrar menú al hacer clic en un link
  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Cerrar menú al hacer clic fuera
  document.addEventListener('click', function (e) {
    if (!nav.contains(e.target)) {
      menu.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
})();


/* ── 3. REVEAL ON SCROLL (IntersectionObserver) ── */
(function initReveal() {
  // No animar si el usuario prefiere movimiento reducido
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target); // animar solo una vez
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach(el => observer.observe(el));
})();


/* ── 4. FORMULARIO DE CONTACTO ── */
(function initForm() {
  const form       = document.getElementById('contactForm');
  const successMsg = document.getElementById('formSuccess');
  const submitBtn  = document.getElementById('submitBtn');
  if (!form) return;

  form.addEventListener('submit', async function (e) {
    e.preventDefault();

    // Validación básica
    const nombre   = form.nombre.value.trim();
    const email    = form.email.value.trim();
    const servicio = form.servicio.value;

    if (!nombre || !email || !servicio) {
      showError('Por favor complete los campos obligatorios.');
      return;
    }
    if (!isValidEmail(email)) {
      showError('Por favor ingrese un correo válido.');
      return;
    }

    // Estado de carga
    submitBtn.disabled = true;
    submitBtn.querySelector('span').textContent = 'Enviando…';

    try {
      /*
       * INTEGRACIÓN: Reemplazar este bloque con su servicio real.
       * Opciones sugeridas (sin backend):
       *   - Formspree:  action="https://formspree.io/f/XXXXXXXX" en el form
       *   - Netlify:    agregar atributo data-netlify="true" al form
       *   - EmailJS:    https://www.emailjs.com/ (requiere config de cuenta)
       *
       * Ejemplo con Formspree (más simple):
       *   const res = await fetch(form.action, {
       *     method: 'POST',
       *     body: new FormData(form),
       *     headers: { Accept: 'application/json' }
       *   });
       *   if (!res.ok) throw new Error('Error en el envío');
       */

      // Simulación de envío (eliminar en producción)
      await simulateDelay(1200);

      // Éxito
      form.reset();
      successMsg.hidden = false;
      successMsg.focus();

    } catch (err) {
      showError('Ocurrió un error al enviar. Intente de nuevo o escríbanos directamente.');
      console.error('Form error:', err);
    } finally {
      submitBtn.disabled = false;
      submitBtn.querySelector('span').textContent = 'Enviar consulta';
    }
  });

  function showError(msg) {
    // Simple: usar alert nativo (reemplazar con un elemento UI si se prefiere)
    alert(msg);
  }

  function isValidEmail(str) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(str);
  }

  function simulateDelay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
})();


/* ── 5. SMOOTH SCROLL para Safari / navegadores legacy ── */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
})();


/* ── 6. CURSOR PERSONALIZADO (opcional, solo desktop) ── */
/* Descomentarlo si se desea un cursor minimal de punto dorado
(function initCursor() {
  if (window.innerWidth < 1024 || window.matchMedia('(hover: none)').matches) return;

  const dot = document.createElement('div');
  dot.style.cssText = `
    position: fixed; pointer-events: none; z-index: 9999;
    width: 6px; height: 6px; border-radius: 50%;
    background: #B8A47A; transform: translate(-50%, -50%);
    transition: transform 0.15s, opacity 0.15s;
    opacity: 0;
  `;
  document.body.appendChild(dot);

  document.addEventListener('mousemove', e => {
    dot.style.opacity = '1';
    dot.style.left = e.clientX + 'px';
    dot.style.top  = e.clientY + 'px';
  });
})();
*/

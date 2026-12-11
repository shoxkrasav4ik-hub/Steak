/* =========================================================
   MEAT$FIRE — ANIMATIONS, CANVAS.JS EMBERS & SCROLL REVEAL
   Lightweight, GPU-friendly & page-speed conscious
   ========================================================= */

(function () {
  'use strict';

  // 1. Preloader Hide on Load (with safety timeout)
  function hidePreloader() {
    const preloader = document.getElementById('preloader');
    if (!preloader || preloader.classList.contains('is-hidden')) return;
    preloader.classList.add('is-hidden');
  }

  window.addEventListener('load', () => {
    setTimeout(hidePreloader, 350);
  });
  setTimeout(hidePreloader, 2200);

  // 2. Sticky Navbar Scroll Effect
  function handleNavbarScroll() {
    const navbar = document.getElementById('mainNavbar');
    if (!navbar) return;
    if (window.scrollY > 45) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll();

  // 3. Scroll Reveal Animations via IntersectionObserver
  function initScrollReveal() {
    const items = document.querySelectorAll('.reveal-item');
    if (!items.length) return;

    items.forEach((el) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(24px)';
      el.style.transition = 'opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1), transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)';
    });

    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -30px 0px'
      }
    );

    items.forEach((el) => observer.observe(el));
  }

  // 4. Animated Statistics Counters
  function animateCounter(el) {
    if (el.dataset.animated === 'true') return;
    el.dataset.animated = 'true';

    const target = Number(el.getAttribute('data-target') || 0);
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 1600;
    const startTime = performance.now();

    function step(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const currentValue = Math.round(eased * target);

      el.textContent = `${currentValue}${suffix}`;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = `${target}${suffix}`;
      }
    }

    requestAnimationFrame(step);
  }

  function initStatsAnimation() {
    const statEls = document.querySelectorAll('.stat-number');
    if (!statEls.length) return;

    if (!('IntersectionObserver' in window)) {
      statEls.forEach(animateCounter);
      return;
    }

    const statsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            statsObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );

    statEls.forEach((el) => statsObserver.observe(el));
  }

  // 5. Canvas.js Ember & Fire Spark Visual Effect in Hero
  function initFireEmberCanvas() {
    const container = document.getElementById('heroEmberCanvas');
    if (!container || typeof CanvasJS === 'undefined') return;

    // Respect reduced motion
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const emberCount = window.innerWidth < 768 ? 14 : 26;
    const embers = [];

    for (let i = 0; i < emberCount; i++) {
      embers.push({
        x: Math.random() * 100,
        y: Math.random() * 100,
        vx: (Math.random() - 0.5) * 0.25,
        vy: 0.28 + Math.random() * 0.55,
        size: 3 + Math.random() * 4.5,
        color: i % 2 === 0 ? '#ff5400' : '#ff9e00'
      });
    }

    const chart = new CanvasJS.Chart('heroEmberCanvas', {
      backgroundColor: 'transparent',
      animationEnabled: false,
      toolTip: { enabled: false },
      axisX: {
        minimum: 0,
        maximum: 100,
        lineThickness: 0,
        tickLength: 0,
        gridThickness: 0,
        labelFormatter: () => ''
      },
      axisY: {
        minimum: 0,
        maximum: 100,
        lineThickness: 0,
        tickLength: 0,
        gridThickness: 0,
        labelFormatter: () => ''
      },
      data: [
        {
          type: 'scatter',
          markerType: 'circle',
          dataPoints: embers.map((e) => ({
            x: e.x,
            y: e.y,
            markerSize: e.size,
            color: e.color
          }))
        }
      ]
    });

    chart.render();

    let lastFrameTime = 0;
    const frameInterval = 42; // ~24fps keeps CPU usage low

    function updateEmbers(timestamp) {
      if (timestamp - lastFrameTime >= frameInterval) {
        lastFrameTime = timestamp;
        const points = chart.options.data[0].dataPoints;

        for (let i = 0; i < embers.length; i++) {
          const em = embers[i];
          em.y += em.vy;
          em.x += em.vx + Math.sin((timestamp + i * 250) * 0.002) * 0.08;

          if (em.y > 103) {
            em.y = -3;
            em.x = Math.random() * 100;
          }
          if (em.x < 0) em.x = 100;
          if (em.x > 100) em.x = 0;

          points[i].x = em.x;
          points[i].y = em.y;
        }

        chart.render();
      }
      requestAnimationFrame(updateEmbers);
    }

    requestAnimationFrame(updateEmbers);
  }

  document.addEventListener('DOMContentLoaded', () => {
    initScrollReveal();
    initStatsAnimation();
    initFireEmberCanvas();
  });
})();
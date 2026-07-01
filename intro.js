
    (function() {
      'use strict';

      // ─── THEME ───
      const themeToggle = document.getElementById('themeToggle');
      const html = document.documentElement;
      const stored = localStorage.getItem('theme');
      if (stored) html.setAttribute('data-theme', stored);
      else if (window.matchMedia('(prefers-color-scheme: dark)').matches) html.setAttribute('data-theme', 'dark');

      themeToggle.addEventListener('click', () => {
        const current = html.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        html.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
      });

      // ─── CURSOR ───
      const dot = document.getElementById('cursorDot');
      const ring = document.getElementById('cursorRing');
      let mouseX = -100,
        mouseY = -100;
      let ringX = -100,
        ringY = -100;

      document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        dot.style.left = mouseX + 'px';
        dot.style.top = mouseY + 'px';
      });

      function animateRing() {
        ringX += (mouseX - ringX) * 0.12;
        ringY += (mouseY - ringY) * 0.12;
        ring.style.left = ringX + 'px';
        ring.style.top = ringY + 'px';
        requestAnimationFrame(animateRing);
      }
      animateRing();

      // Hover effects on interactive elements
      document.querySelectorAll('a, button, .project-card, .btn, .nav-link, .social-icon, .stat').forEach(el => {
        el.addEventListener('mouseenter', () => ring.classList.add('hover'));
        el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
        el.addEventListener('mousedown', () => ring.classList.add('click'));
        el.addEventListener('mouseup', () => ring.classList.remove('click'));
      });

      // ─── SCROLL PROGRESS ───
      const progressBar = document.getElementById('scrollProgressBar');
      window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (scrollTop / docHeight) * 100;
        progressBar.style.width = progress + '%';
      });

      // ─── MOBILE MENU ───
      const menuToggle = document.getElementById('menuToggle');
      const navLinks = document.getElementById('navLinks');
      menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navLinks.classList.toggle('open');
      });
      document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
          menuToggle.classList.remove('active');
          navLinks.classList.remove('open');
        });
      });

      // ─── ACTIVE NAV ───
      const header = document.getElementById('header');
      const sections = document.querySelectorAll('section[id]');
      const navLinkEls = document.querySelectorAll('.nav-link');

      function updateNav() {
        let current = '';
        sections.forEach(section => {
          const top = section.offsetTop - 120;
          if (window.scrollY >= top) current = section.getAttribute('id');
        });
        navLinkEls.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === '#' + current);
        });
        header.classList.toggle('scrolled', window.scrollY > 40);
      }
      window.addEventListener('scroll', updateNav);
      window.addEventListener('load', updateNav);

      // ─── BACK TO TOP ───
      const backBtn = document.getElementById('backToTop');
      window.addEventListener('scroll', () => {
        backBtn.classList.toggle('visible', window.scrollY > 500);
      });
      backBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });

      // ─── TYPEWRITER ───
      const roles = ['Computer Science Student', 'Data Analysis Enthusiast', 'Full-Stack Developer', 'AI & ML Explorer'];
      let roleIndex = 0,
        charIndex = 0,
        isDeleting = false;
      const typedEl = document.getElementById('typedRole');

      function typeEffect() {
        const current = roles[roleIndex];
        if (isDeleting) {
          typedEl.textContent = current.substring(0, charIndex - 1);
          charIndex--;
        } else {
          typedEl.textContent = current.substring(0, charIndex + 1);
          charIndex++;
        }
        let delay = isDeleting ? 40 : 80;
        if (!isDeleting && charIndex === current.length) { delay = 1800;
          isDeleting = true; } else if (isDeleting && charIndex === 0) { isDeleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          delay = 400; }
        setTimeout(typeEffect, delay);
      }
      typeEffect();

      // ─── COUNTERS ───
      const statNumbers = document.querySelectorAll('.stat-number');
      let countersAnimated = false;

      function animateCounters() {
        if (countersAnimated) return;
        const trigger = window.scrollY + window.innerHeight * 0.85;
        const statsSection = document.querySelector('.about-stats');
        if (!statsSection) return;
        if (statsSection.offsetTop < trigger) {
          countersAnimated = true;
          statNumbers.forEach(el => {
            const target = parseInt(el.getAttribute('data-count'), 10);
            if (isNaN(target) || target < 1) return;
            let current = 0;
            const step = Math.ceil(target / 50);
            const interval = setInterval(() => {
              current += step;
              if (current >= target) { current = target;
                clearInterval(interval); }
              el.textContent = current + '+';
            }, 30);
          });
        }
      }
      window.addEventListener('scroll', animateCounters);
      window.addEventListener('load', () => setTimeout(animateCounters, 400));

      // ─── REVEAL OBSERVER ───
      const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      }, { threshold: 0.10, rootMargin: '0px 0px -30px 0px' });
      revealEls.forEach(el => observer.observe(el));

      // ─── STARFIELD ───
      const starfield = document.getElementById('starfield');
      for (let i = 0; i < 150; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.width = (1 + Math.random() * 2) + 'px';
        star.style.height = star.style.width;
        star.style.animationDelay = (Math.random() * 5) + 's';
        star.style.animationDuration = (2 + Math.random() * 4) + 's';
        starfield.appendChild(star);
      }

      // ─── PARTICLES ───
      const canvas = document.getElementById('particles-canvas');
      const ctx = canvas.getContext('2d');
      let width, height;
      let particles = [];
      const PARTICLE_COUNT = 100;
      const MAX_SPEED = 0.6;
      const CONNECT_DIST = 160;

      function resizeCanvas() {
        const rect = canvas.parentElement.getBoundingClientRect();
        width = canvas.width = rect.width;
        height = canvas.height = rect.height;
      }

      class Particle {
        constructor() {
          this.x = Math.random() * width;
          this.y = Math.random() * height;
          this.vx = (Math.random() - 0.5) * MAX_SPEED * 2;
          this.vy = (Math.random() - 0.5) * MAX_SPEED * 2;
          this.radius = 1.5 + Math.random() * 2.5;
          this.opacity = 0.2 + Math.random() * 0.5;
        }
        update() {
          this.x += this.vx;
          this.y += this.vy;
          if (this.x < 0 || this.x > width) this.vx *= -1;
          if (this.y < 0 || this.y > height) this.vy *= -1;
        }
        draw() {
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(124, 58, 237, ${this.opacity * 0.5})`;
          ctx.fill();
        }
      }

      function initParticles() {
        particles = [];
        for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());
      }

      function drawLines() {
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < CONNECT_DIST) {
              const alpha = (1 - dist / CONNECT_DIST) * 0.2;
              ctx.beginPath();
              ctx.moveTo(particles[i].x, particles[i].y);
              ctx.lineTo(particles[j].x, particles[j].y);
              ctx.strokeStyle = `rgba(124, 58, 237, ${alpha})`;
              ctx.lineWidth = 0.6;
              ctx.stroke();
            }
          }
        }
      }

      function animateParticles() {
        ctx.clearRect(0, 0, width, height);
        particles.forEach(p => { p.update();
          p.draw(); });
        drawLines();
        requestAnimationFrame(animateParticles);
      }

      resizeCanvas();
      initParticles();
      animateParticles();
      window.addEventListener('resize', () => { resizeCanvas();
        initParticles(); });

      // ─── 5D PARALLAX ───
      const parallaxElements = document.querySelectorAll('[data-parallax-speed]');
      const bgLayers = document.querySelectorAll('.parallax-layer');

      function updateParallax() {
        const scrollY = window.scrollY;
        bgLayers.forEach((layer) => {
          const speed = parseFloat(layer.getAttribute('data-speed')) || 0.08;
          const y = scrollY * speed;
          layer.style.transform = `translateY(${y}px)`;
        });
        parallaxElements.forEach(el => {
          const speed = parseFloat(el.getAttribute('data-parallax-speed')) || 0.08;
          const y = scrollY * speed;
          el.style.transform = `translateY(${y}px)`;
          if (el.classList.contains('hero-description')) {
            const opacity = Math.min(1, 1 - (scrollY * 0.0003));
            el.style.opacity = opacity;
          }
        });
        document.querySelectorAll('.floating-shape').forEach((shape, i) => {
          const speed = 0.02 + (i * 0.01);
          shape.style.transform = `translateY(${scrollY * speed}px)`;
        });
        // Orbital rings rotation based on scroll
        document.querySelectorAll('.orbital-ring').forEach((ring, i) => {
          const speed = 0.05 + (i * 0.02);
          const rotation = scrollY * speed;
          ring.style.transform = `rotate(${rotation}deg)`;
        });
      }
      window.addEventListener('scroll', updateParallax);
      window.addEventListener('load', updateParallax);

      // ─── 3D TILT ON IMAGE ───
      const wrapper = document.getElementById('imageWrapper');
      const card = document.getElementById('profileCard');
      if (wrapper && card) {
        wrapper.addEventListener('mousemove', (e) => {
          const rect = wrapper.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width - 0.5;
          const y = (e.clientY - rect.top) / rect.height - 0.5;
          const rotX = y * 12;
          const rotY = -x * 12;
          card.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.03)`;
        });
        wrapper.addEventListener('mouseleave', () => {
          card.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
        });
      }

      // ─── PROJECT MODALS ───
      const modalTriggers = document.querySelectorAll('[data-modal]');
      const modalOverlays = document.querySelectorAll('.modal-overlay');

      modalTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
          const modalId = trigger.getAttribute('data-modal');
          const modal = document.getElementById(modalId);
          if (modal) modal.classList.add('active');
        });
      });

      document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', () => {
          const modalId = btn.getAttribute('data-close');
          const modal = document.getElementById(modalId);
          if (modal) modal.classList.remove('active');
        });
      });

      modalOverlays.forEach(overlay => {
        overlay.addEventListener('click', (e) => {
          if (e.target === overlay) overlay.classList.remove('active');
        });
      });

      // ─── CONTACT FORM ───
      const contactForm = document.getElementById('contactForm');
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('button[type="submit"]');
        const original = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        btn.disabled = true;
        setTimeout(() => {
          btn.innerHTML = '<i class="fas fa-check"></i> Sent!';
          btn.style.background = 'linear-gradient(135deg, #10B981, #059669)';
          setTimeout(() => {
            btn.innerHTML = original;
            btn.style.background = '';
            btn.disabled = false;
            contactForm.reset();
          }, 2000);
        }, 1500);
      });

      // ─── CURRENT YEAR ───
      document.getElementById('currentYear').textContent = new Date().getFullYear();

      // ─── SMOOTH SCROLL ───
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
          const target = document.querySelector(this.getAttribute('href'));
          if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        });
      });

      // ─── 3D TILT ON PROJECT CARDS ───
      document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
          const rect = card.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width - 0.5;
          const y = (e.clientY - rect.top) / rect.height - 0.5;
          const rotX = y * 4;
          const rotY = -x * 4;
          card.style.transform =
            `translateY(-12px) scale(1.02) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
        });
        card.addEventListener('mouseleave', () => {
          card.style.transform = '';
        });
      });

    })();



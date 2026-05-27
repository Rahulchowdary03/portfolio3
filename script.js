/* ========================================
   LINGUTLA RAHUL — PORTFOLIO JS
   ======================================== */

// ===== LOADER =====
(function initLoader() {
  const loader = document.getElementById('loader');
  const percent = document.getElementById('loaderPercent');
  let count = 0;
  const interval = setInterval(() => {
    count += Math.floor(Math.random() * 8) + 3;
    if (count >= 100) {
      count = 100;
      clearInterval(interval);
      percent.textContent = '100%';
      setTimeout(() => {
        loader.classList.add('hidden');
        document.body.style.overflow = '';
        initAnimations();
      }, 400);
    }
    percent.textContent = count + '%';
  }, 60);
  document.body.style.overflow = 'hidden';
})();

// ===== CUSTOM CURSOR =====
(function initCursor() {
  const cursor = document.getElementById('cursor');
  const trail = document.getElementById('cursorTrail');
  if (!cursor || !trail) return;

  let mx = 0, my = 0;
  let tx = 0, ty = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top = my + 'px';
  });

  function animTrail() {
    tx += (mx - tx) * 0.12;
    ty += (my - ty) * 0.12;
    trail.style.left = tx + 'px';
    trail.style.top = ty + 'px';
    requestAnimationFrame(animTrail);
  }
  animTrail();
})();

// ===== PARTICLE CANVAS =====
(function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H, particles = [];

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function Particle() {
    this.reset();
  }
  Particle.prototype.reset = function () {
    this.x = Math.random() * W;
    this.y = Math.random() * H;
    this.vx = (Math.random() - 0.5) * 0.4;
    this.vy = (Math.random() - 0.5) * 0.4;
    this.alpha = Math.random() * 0.5 + 0.1;
    this.r = Math.random() * 1.5 + 0.5;
    this.color = Math.random() > 0.7 ? '#00f0ff' : Math.random() > 0.5 ? '#7b61ff' : '#ff4d6d';
  };
  Particle.prototype.update = function () {
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
  };
  Particle.prototype.draw = function () {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.globalAlpha = this.alpha;
    ctx.fill();
  };

  function initParticleArr() {
    particles = [];
    const count = Math.floor(W * H / 12000);
    for (let i = 0; i < Math.min(count, 120); i++) {
      particles.push(new Particle());
    }
  }

  function connectParticles() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = 'rgba(0,240,255,' + (1 - dist / 120) * 0.08 + ')';
          ctx.globalAlpha = 1;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    connectParticles();
    requestAnimationFrame(animate);
  }

  resize();
  initParticleArr();
  animate();
  window.addEventListener('resize', () => { resize(); initParticleArr(); });
})();

// ===== NAVIGATION =====
(function initNav() {
  const nav = document.getElementById('nav');
  const toggle = document.getElementById('navToggle');
  const links = document.querySelectorAll('.nav-link');
  let lastY = 0;

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y > lastY && y > 100) nav.classList.add('hidden');
    else nav.classList.remove('hidden');
    lastY = y;
    updateActiveLink();
  });

  function updateActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 200) current = sec.id;
    });
    links.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  }

  // Smooth scroll
  links.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth' });
      navMenu.classList.remove('open');
    });
  });

  // Mobile menu
  const navMenu = document.querySelector('.nav-links');
  if (toggle) {
    toggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      navMenu.style.display = navMenu.classList.contains('open') ? 'flex' : '';
    });
  }
})();

// ===== REVEAL ON SCROLL =====
function initAnimations() {
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
          // Trigger skill bars
          const bars = entry.target.querySelectorAll('.bar-fill');
          bars.forEach(bar => {
            bar.style.width = bar.dataset.w + '%';
          });
        }, i * 100);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  reveals.forEach(el => observer.observe(el));

  // Also observe bars globally
  const allBars = document.querySelectorAll('.bar-fill');
  const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.width = entry.target.dataset.w + '%';
        barObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  allBars.forEach(b => barObserver.observe(b));
}

// ===== COUNT-UP ANIMATION =====
(function initCounters() {
  const counters = document.querySelectorAll('.stat-num');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count);
        let current = 0;
        const step = Math.ceil(target / 30);
        const timer = setInterval(() => {
          current += step;
          if (current >= target) { current = target; clearInterval(timer); }
          el.textContent = current;
        }, 40);
        obs.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => obs.observe(c));
})();

// ===== TYPEWRITER CODE BLOCK =====
(function initTypewriter() {
  const el = document.getElementById('typedCode');
  if (!el) return;

  const code = `{
  "name": "Lingutla Rahul",
  "role": "Backend Developer",
  "location": "Bengaluru, India",
  "education": {
    "degree": "B.Tech CSE",
    "cgpa": 7.8,
    "college": "SVCE"
  },
  "skills": [
    "Java", "Spring Boot",
    "ReactJS", "C#", ".NET",
    "MySQL", "REST APIs"
  ],
  "available": true,
  "contact": "lingutlarahul70321@gmail.com"
}`;

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        typeCode(el, code);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  obs.observe(el);

  function colorize(text) {
    return text
      .replace(/"([^"]+)":/g, '<span style="color:#7b61ff">"$1"</span>:')
      .replace(/: "([^"]+)"/g, ': <span style="color:#00f0ff">"$1"</span>')
      .replace(/: (\d+\.?\d*)/g, ': <span style="color:#ff4d6d">$1</span>')
      .replace(/: (true|false)/g, ': <span style="color:#ff9f43">$1</span>');
  }

  function typeCode(el, text) {
    let i = 0;
    let displayed = '';
    const interval = setInterval(() => {
      if (i >= text.length) { clearInterval(interval); el.innerHTML = colorize(displayed); return; }
      displayed += text[i];
      i++;
      el.innerHTML = colorize(displayed) + '<span style="color:#00f0ff;animation:blink 0.7s infinite">▌</span>';
    }, 22);
  }
})();

// ===== CONTACT FORM =====
(function initForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"] .btn-text');
    const original = btn.textContent;
    btn.textContent = 'MESSAGE SENT ✓';
    form.querySelector('button').style.background = '#28c840';
    setTimeout(() => {
      btn.textContent = original;
      form.querySelector('button').style.background = '';
      form.reset();
    }, 3000);
  });
})();

// ===== HERO GRID PARALLAX =====
(function initParallax() {
  const grid = document.querySelector('.hero-grid');
  if (!grid) return;
  window.addEventListener('mousemove', e => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    grid.style.transform = `translate(${x}px, ${y}px)`;
  });
})();

// ===== CARD TILT EFFECT =====
(function initTilt() {
  const cards = document.querySelectorAll('.project-card, .skill-cat, .cert-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(600px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-8px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform 0.5s ease';
      setTimeout(() => { card.style.transition = ''; }, 500);
    });
  });
})();

// ===== MOBILE NAV STYLE =====
(function mobileNav() {
  const links = document.querySelector('.nav-links');
  if (!links) return;
  const style = document.createElement('style');
  style.textContent = `
    @media (max-width: 768px) {
      .nav-links.open {
        display: flex !important;
        flex-direction: column;
        position: absolute;
        top: 100%;
        left: 0; right: 0;
        background: rgba(4, 8, 16, 0.98);
        backdrop-filter: blur(20px);
        border-bottom: 1px solid rgba(0,240,255,0.12);
        padding: 1.5rem 2rem;
        gap: 1.2rem;
      }
    }
  `;
  document.head.appendChild(style);
})();
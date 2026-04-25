// ============================
// CUSTOM CURSOR
// ============================

const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursorRing');

let mx = 0, my = 0;
let rx = 0, ry = 0;

document.addEventListener('mousemove', (e) => {
  mx = e.clientX;
  my = e.clientY;
});

function animateCursor() {
  // dot follows instantly
  cursor.style.left = mx + 'px';
  cursor.style.top = my + 'px';

  // ring follows with delay
  rx += (mx - rx) * 0.15;
  ry += (my - ry) * 0.15;

  ring.style.left = rx + 'px';
  ring.style.top = ry + 'px';

  requestAnimationFrame(animateCursor);
}

animateCursor();


// ============================
// SCROLL REVEAL (Intersection Observer)
// ============================

const reveals = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const delay = entry.target.dataset.delay || 0;
      entry.target.style.transitionDelay = delay + 's';
      entry.target.classList.add('visible');
    }
  });
}, {
  threshold: 0.1
});

reveals.forEach((el) => revealObserver.observe(el));


// ============================
// COUNTER ANIMATION
// ============================

function animateCounter(el) {
  const target = +el.dataset.count;
  let count = 0;

  const step = target / 60;

  const interval = setInterval(() => {
    count += step;

    if (count >= target) {
      count = target;
      clearInterval(interval);
    }

    el.textContent = Math.floor(count) + (el.dataset.suffix || '');
  }, 20);
}


// ============================
// TRIGGER COUNTERS WHEN VISIBLE
// ============================

const counters = document.querySelectorAll('.stat-num');

const counterObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      observer.unobserve(entry.target); // run once only
    }
  });
}, {
  threshold: 0.5
});

counters.forEach((counter) => counterObserver.observe(counter));


// ============================
// OPTIONAL: CURSOR HOVER EFFECT (ENHANCED UX)
// ============================

const hoverElements = document.querySelectorAll('a, button, .work-card');

hoverElements.forEach((el) => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(1.8)';
    ring.style.transform = 'translate(-50%, -50%) scale(1.2)';
  });

  el.addEventListener('mouseleave', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(1)';
    ring.style.transform = 'translate(-50%, -50%) scale(1)';
  });
});
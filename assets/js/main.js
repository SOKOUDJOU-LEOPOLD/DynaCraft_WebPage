/* DynaCraft — main.js */

/* ——— Sticky nav ——— */
const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 60);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ——— Active nav tracking ——— */
const sections  = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

const sectionObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const id = e.target.id;
      navAnchors.forEach(a =>
        a.classList.toggle('active', a.getAttribute('href') === `#${id}`)
      );
    }
  });
}, { rootMargin: '-40% 0px -40% 0px' });

sections.forEach(s => sectionObs.observe(s));

/* ——— Fade-up scroll animations ——— */
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const fadeObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        fadeObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.fade-up').forEach(el => fadeObs.observe(el));
}

/* ——— Animated stat counters ——— */
function animateCount(el) {
  const target = parseFloat(el.dataset.target);
  const suffix = el.dataset.suffix || '';
  const isFloat = el.dataset.float === 'true';
  const duration = 1400;
  const start = performance.now();

  function step(now) {
    const p = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - p, 3);
    const val = target * ease;
    el.textContent = isFloat ? val.toFixed(1) + suffix : Math.round(val) + suffix;
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

const statObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      animateCount(e.target);
      statObs.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-val[data-target]').forEach(el => statObs.observe(el));

/* ——— BibTeX copy button ——— */
const copyBtn   = document.querySelector('.copy-btn');
const bibtexPre = document.querySelector('.bibtex-code');

if (copyBtn && bibtexPre) {
  copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(bibtexPre.textContent).then(() => {
      copyBtn.textContent = 'Copied!';
      copyBtn.classList.add('copied');
      setTimeout(() => {
        copyBtn.textContent = 'Copy';
        copyBtn.classList.remove('copied');
      }, 2200);
    }).catch(() => {
      const sel = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(bibtexPre);
      sel.removeAllRanges();
      sel.addRange(range);
    });
  });
}

/* ——— Video hover play/pause (dataset + comparison) ——— */
document.querySelectorAll('.version-video video, .comp-video video').forEach(vid => {
  vid.muted = true;
  vid.loop  = true;
  const card = vid.closest('.version-card, .comp-row');
  if (card) {
    card.addEventListener('mouseenter', () => vid.play().catch(() => {}));
    card.addEventListener('mouseleave', () => { vid.pause(); vid.currentTime = 0; });
  }
});

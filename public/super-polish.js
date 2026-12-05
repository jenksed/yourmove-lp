/* Super-polish interactions: header state, one-pass reveals, demo fade. No analytics, no logic change. */
(() => {
  document.documentElement.classList.add('js');

  // One-pass reveal: sections rise once, then stay.
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce && 'IntersectionObserver' in window) {
    const targets = document.querySelectorAll(
      '.home-experience__intro, .application-demo, .home-records__intro, ' +
      '.home-records__capture, .home-records__list, .home-control, ' +
      '.home-founder, .home-next__invitation, .start-install__steps li, ' +
      '.evidence-opening, .journey-opening, .start-opening'
    );
    targets.forEach((el) => el.classList.add('reveal'));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    targets.forEach((el) => io.observe(el));
  }

  // Demo switching: brief fade so the state change reads as one motion.
  const demo = document.querySelector('[data-compare]');
  if (demo && !reduce) {
    demo.querySelectorAll('[data-compare-state]').forEach((btn) => {
      btn.addEventListener('click', () => {
        demo.classList.add('is-switching');
        window.setTimeout(() => demo.classList.remove('is-switching'), 280);
      });
    });
  }
})();

(() => {
  const style = document.createElement('style');
  style.textContent = `
    .back-to-top {
      position: fixed;
      right: clamp(16px, 2.5vw, 36px);
      bottom: clamp(16px, 2.5vw, 36px);
      z-index: 9998;
      width: 54px;
      height: 54px;
      display: grid;
      place-items: center;
      border: 1px solid rgba(255,255,255,.18);
      border-radius: 50%;
      background: #ffc400;
      color: #0b0f12;
      font: 700 27px/1 Arial, sans-serif;
      box-shadow: 0 10px 30px rgba(0,0,0,.35);
      cursor: pointer;
      opacity: 0;
      visibility: hidden;
      transform: translateY(18px) scale(.86);
      transition: opacity .25s ease, transform .25s ease, visibility .25s ease, background .2s ease;
    }
    .back-to-top.is-visible {
      opacity: 1;
      visibility: visible;
      transform: translateY(0) scale(1);
    }
    .back-to-top:hover { background: #ffd43b; transform: translateY(-3px) scale(1); }
    .back-to-top:focus-visible { outline: 3px solid #fff; outline-offset: 3px; }
    @media (max-width: 600px) {
      .back-to-top { width: 48px; height: 48px; font-size: 24px; }
    }
    @media (min-width: 601px) and (max-width: 1024px) {
      .back-to-top { width: 60px; height: 60px; font-size: 30px; }
    }
    @media (prefers-reduced-motion: reduce) {
      .back-to-top { transition: opacity .01ms, visibility .01ms; }
    }
  `;
  document.head.appendChild(style);

  const button = document.createElement('button');
  button.className = 'back-to-top';
  button.type = 'button';
  button.setAttribute('aria-label', 'Повернутися на початок сторінки');
  button.setAttribute('title', 'Вгору');
  button.innerHTML = '<span aria-hidden="true">↑</span>';
  document.body.appendChild(button);

  let ticking = false;
  const update = () => {
    button.classList.toggle('is-visible', window.scrollY > 420);
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  }, { passive: true });
  button.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });
  update();
})();
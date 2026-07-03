console.log('JS працює');
const burger = document.querySelector('.js-burger');
const nav = document.querySelector('.js-nav');
const closeBtn = document.querySelector('.js-close');
const desktopMedia = window.matchMedia('(min-width: 1280px)');
const navLinks = document.querySelectorAll('.nav__link');

const setMenuState = (isOpen) => {
  nav.classList.toggle('is-open', isOpen);
  nav.setAttribute('aria-hidden', desktopMedia.matches ? 'false' : String(!isOpen));
  document.body.style.overflow = isOpen ? 'hidden' : '';
};

const toggleMenu = () => {
  setMenuState(!nav.classList.contains('is-open'));
};

const syncMenuWithViewport = () => {
  if (desktopMedia.matches) {
    setMenuState(false);
    nav.setAttribute('aria-hidden', 'false');
  } else {
    nav.setAttribute('aria-hidden', String(!nav.classList.contains('is-open')));
  }
};

burger.addEventListener('click', toggleMenu);
closeBtn.addEventListener('click', toggleMenu);
desktopMedia.addEventListener('change', syncMenuWithViewport);
syncMenuWithViewport();

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && promoMenu?.classList.contains('is-open')) {
    setPromoMenuState(false);
    return;
  }

  if (e.key === 'Escape' && servicesMenu?.classList.contains('is-open')) {
    setServicesMenuState(false);
    return;
  }

  if (e.key === 'Escape' && nav.classList.contains('is-open')) {
    toggleMenu();
  }
});

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    if (nav.classList.contains('is-open')) {
      toggleMenu();
    }
  });
});

const servicesLink = navLinks[2];
const servicesOverlay = document.querySelector('.js-services-overlay');
const servicesMenu = document.querySelector('.js-services-menu');
const servicesClose = document.querySelector('.js-services-close');
const servicesTrack = document.querySelector('.js-services-track');
const servicesDots = document.querySelectorAll('.services-menu__dots span');
const servicesPrev = document.querySelector('.js-services-prev');
const servicesNext = document.querySelector('.js-services-next');
const promoLink = navLinks[4];
const promoMenu = document.querySelector('.js-promo-menu');
const promoCards = document.querySelectorAll('.promo-card');
const promoPrev = document.querySelectorAll('.js-promo-prev');
const promoNext = document.querySelectorAll('.js-promo-next');
let activePromo = 0;

const setServicesMenuState = (isOpen) => {
  if (!servicesOverlay || !servicesMenu) return;

  servicesOverlay.classList.toggle('is-open', isOpen);
  servicesMenu.classList.toggle('is-open', isOpen);
  servicesOverlay.setAttribute('aria-hidden', String(!isOpen));
  servicesMenu.setAttribute('aria-hidden', String(!isOpen));
  document.body.style.overflow = isOpen ? 'hidden' : '';
};

const setPromoMenuState = (isOpen) => {
  if (!servicesOverlay || !promoMenu) return;

  servicesOverlay.classList.toggle('is-open', isOpen);
  promoMenu.classList.toggle('is-open', isOpen);
  servicesOverlay.setAttribute('aria-hidden', String(!isOpen));
  promoMenu.setAttribute('aria-hidden', String(!isOpen));
  document.body.style.overflow = isOpen ? 'hidden' : '';
};

const closePopupMenus = () => {
  if (servicesMenu?.classList.contains('is-open')) {
    setServicesMenuState(false);
  }

  if (promoMenu?.classList.contains('is-open')) {
    setPromoMenuState(false);
  }
};

const updateServicesDots = () => {
  if (!servicesTrack || servicesDots.length === 0) return;

  const activeIndex = Math.round(servicesTrack.scrollLeft / servicesTrack.clientWidth);

  servicesDots.forEach((dot, index) => {
    dot.classList.toggle('is-active', index === activeIndex);
  });
};

const scrollServices = (direction) => {
  if (!servicesTrack) return;

  const totalSlides = servicesDots.length;
  const currentIndex = Math.round(servicesTrack.scrollLeft / servicesTrack.clientWidth);
  const nextIndex = (currentIndex + direction + totalSlides) % totalSlides;

  servicesTrack.scrollTo({
    left: nextIndex * servicesTrack.clientWidth,
    behavior: 'smooth'
  });
};

if (servicesLink && servicesOverlay && servicesMenu && servicesClose) {
  servicesLink.addEventListener('click', (event) => {
    event.preventDefault();
    setMenuState(false);
    setPromoMenuState(false);
    setServicesMenuState(true);
  });

  servicesClose.addEventListener('click', () => setServicesMenuState(false));
}

servicesOverlay?.addEventListener('click', closePopupMenus);

if (servicesTrack) {
  servicesTrack.addEventListener('scroll', updateServicesDots);
}

servicesPrev?.addEventListener('click', () => scrollServices(-1));
servicesNext?.addEventListener('click', () => scrollServices(1));

const showPromo = (index, direction = 1) => {
  if (promoCards.length === 0 || index === activePromo) return;

  const previousCard = promoCards[activePromo];
  const nextCard = promoCards[index];
  previousCard.classList.remove('is-active', 'is-entering-next', 'is-entering-prev');
  activePromo = index;
  nextCard.classList.remove('is-entering-next', 'is-entering-prev');
  nextCard.classList.add('is-active', direction > 0 ? 'is-entering-next' : 'is-entering-prev');

  const clearAnimationClass = () => {
    nextCard.classList.remove('is-entering-next', 'is-entering-prev');
  };
  nextCard.addEventListener('animationend', clearAnimationClass, { once: true });
  window.setTimeout(clearAnimationClass, 520);
};

const movePromo = (direction) => {
  if (promoCards.length === 0) return;

  showPromo((activePromo + direction + promoCards.length) % promoCards.length, direction);
};

if (promoLink && promoMenu) {
  promoLink.addEventListener('click', (event) => {
    event.preventDefault();
    setMenuState(false);
    setServicesMenuState(false);
    setPromoMenuState(true);
  });
}

promoPrev.forEach(button => button.addEventListener('click', () => movePromo(-1)));
promoNext.forEach(button => button.addEventListener('click', () => movePromo(1)));

const heroSlides = document.querySelectorAll('.hero__slide');
const heroDots = document.querySelectorAll('.hero__dot');
let activeHeroSlide = 0;

const showHeroSlide = (index) => {
  heroSlides[activeHeroSlide].classList.remove('is-active');
  heroDots[activeHeroSlide].classList.remove('is-active');

  activeHeroSlide = index;

  heroSlides[activeHeroSlide].classList.add('is-active');
  heroDots[activeHeroSlide].classList.add('is-active');
};

if (heroSlides.length > 0) {
  setInterval(() => {
    showHeroSlide((activeHeroSlide + 1) % heroSlides.length);
  }, 4500);
}

const catalog = document.querySelector('.js-catalog');
const catalogLink = navLinks[1];
const openCatalogBtn = document.querySelector('.hero__button--primary');
const catalogFilterBtns = document.querySelectorAll('.js-catalog-filter');
const carCards = document.querySelectorAll('.js-car-card');

const animateScrollTo = (targetTop, duration = 950) => {
  const startTop = window.pageYOffset;
  const distance = targetTop - startTop;
  const startTime = performance.now();
  const easeInOutCubic = (progress) => (
    progress < 0.5
      ? 4 * progress * progress * progress
      : 1 - Math.pow(-2 * progress + 2, 3) / 2
  );

  const step = (currentTime) => {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easedProgress = easeInOutCubic(progress);

    window.scrollTo(0, startTop + distance * easedProgress);

    if (progress < 1) {
      requestAnimationFrame(step);
    }
  };

  requestAnimationFrame(step);
};

const scrollToCatalog = () => {
  const top = catalog.getBoundingClientRect().top + window.pageYOffset - 16;

  catalog.classList.remove('is-scroll-target');
  animateScrollTo(top);

  window.setTimeout(() => {
    catalog.classList.add('is-scroll-target');
  }, 900);

  window.setTimeout(() => {
    catalog.classList.remove('is-scroll-target');
  }, 2200);
};

const filterCars = (filter) => {
  catalogFilterBtns.forEach(button => {
    button.classList.toggle('is-active', button.dataset.filter === filter);
  });

  carCards.forEach(card => {
    const categories = card.dataset.category.split(' ');
    const isVisible = filter === 'all' || categories.includes(filter);

    card.classList.toggle('is-hidden', !isVisible);
  });
};


catalogFilterBtns.forEach(button => {
  button.addEventListener('click', () => {
    filterCars(button.dataset.filter);
  });
});

// callback modal
const callbackModal = document.querySelector('.js-callback-modal');
const callbackOpen = document.querySelector('.nav__button');
const callbackCloseButtons = document.querySelectorAll('.js-callback-close');
const callbackForm = document.querySelector('.js-callback-form');
let callbackLastFocus = null;

const setCallbackState = (isOpen) => {
  if (!callbackModal) return;
  callbackModal.classList.toggle('is-open', isOpen);
  callbackModal.setAttribute('aria-hidden', String(!isOpen));
  document.body.classList.toggle('callback-is-open', isOpen);
  if (isOpen) {
    callbackLastFocus = document.activeElement;
    window.setTimeout(() => callbackForm?.querySelector('input')?.focus(), 180);
  } else {
    callbackLastFocus?.focus?.();
  }
};

callbackOpen?.addEventListener('click', () => {
  setMenuState(false);
  closePopupMenus();
  setCallbackState(true);
});
callbackCloseButtons.forEach(button => button.addEventListener('click', () => setCallbackState(false)));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && callbackModal?.classList.contains('is-open')) setCallbackState(false);
});

const callbackDate = callbackForm?.querySelector('input[type="date"]');
if (callbackDate) callbackDate.min = new Date().toISOString().split('T')[0];

callbackForm?.addEventListener('submit', async event => {
  event.preventDefault();
  const result = callbackForm.querySelector('.callback-form__result');
  await submitUserForm(callbackForm, 'callback', result, 'Дякуємо! Заявку збережено — ми зателефонуємо вам у вибраний день.');
});
// promotional Unsplash images
const promoUnsplashKey = 't3DPv_PiaKUHpN5qyzpx8R7jyOa0tgkbMI2lyYIcQMM';
document.querySelectorAll('.js-promo-unsplash').forEach(async image => {
  const cacheKey = 'promo-unsplash:' + image.dataset.query;
  const cached = localStorage.getItem(cacheKey);
  if (cached) { image.src = cached; return; }
  try {
    const response = await fetch('https://api.unsplash.com/search/photos?per_page=1&orientation=landscape&query=' + encodeURIComponent(image.dataset.query), { headers: { Authorization: 'Client-ID ' + promoUnsplashKey } });
    if (!response.ok) throw new Error(response.status);
    const data = await response.json();
    const url = data.results?.[0]?.urls?.regular;
    if (url) { image.src = url; localStorage.setItem(cacheKey, url); }
  } catch (error) {
    console.warn('Фото акції:', error.message);
  }
});
// test drive and submission logging
async function submitUserForm(form, type, result, successMessage) {
  const data = Object.fromEntries(new FormData(form).entries());
  data.type = type;
  result.classList.remove('is-visible');
  result.textContent = 'Зберігаємо заявку…';
  result.classList.add('is-visible');
  try {
    const response = await fetch(((location.protocol === 'file:' || ((location.hostname === '127.0.0.1' || location.hostname === 'localhost') && location.port !== '8765')) ? 'http://127.0.0.1:8765/api/submissions' : '/api/submissions'), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
    if (!response.ok) throw new Error('Сервер не прийняв заявку');
    result.textContent = successMessage;
    form.reset();
  } catch (error) {
    result.textContent = 'Не вдалося зберегти заявку. Запустіть сайт через server.py та спробуйте ще раз.';
  }
}

const testDriveModal = document.querySelector('.js-testdrive-modal');
const testDriveForm = document.querySelector('.js-testdrive-form');
const testDriveOpeners = [navLinks[3], document.querySelector('.hero__button--secondary')].filter(Boolean);
const setTestDriveState = open => {
  testDriveModal.classList.toggle('is-open', open);
  testDriveModal.setAttribute('aria-hidden', String(!open));
  document.body.style.overflow = open ? 'hidden' : '';
  if (open) window.setTimeout(() => testDriveForm.querySelector('input').focus(), 180);
};
testDriveOpeners.forEach(opener => opener.addEventListener('click', event => { event.preventDefault(); setMenuState(false); closePopupMenus(); setCallbackState(false); setTestDriveState(true); }));
document.querySelectorAll('.js-testdrive-close').forEach(button => button.addEventListener('click', () => setTestDriveState(false)));
document.addEventListener('keydown', event => { if (event.key === 'Escape' && testDriveModal?.classList.contains('is-open')) setTestDriveState(false); });
const testDriveDate = testDriveForm?.querySelector('input[type="date"]');
if (testDriveDate) testDriveDate.min = new Date().toISOString().split('T')[0];
testDriveForm?.addEventListener('submit', async event => {
  event.preventDefault();
  const result = testDriveForm.querySelector('.testdrive-form__result');
  await submitUserForm(testDriveForm, 'test-drive', result, 'Готово! Запис збережено. Менеджер підтвердить дату тест-драйву.');
});

const footerSubscribe = document.querySelector('.footer__form');
footerSubscribe?.addEventListener('submit', async event => {
  event.preventDefault();
  const email = footerSubscribe.querySelector('input[type="email"]')?.value;
  if (!email) return;
  try { await fetch(((location.protocol === 'file:' || ((location.hostname === '127.0.0.1' || location.hostname === 'localhost') && location.port !== '8765')) ? 'http://127.0.0.1:8765/api/submissions' : '/api/submissions'), { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({type:'newsletter',name:'Підписник',email}) }); footerSubscribe.reset(); } catch (error) { console.warn('Підписку не збережено'); }
});
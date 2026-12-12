/* ══════════════════════════════════════════════════════════
   CODIM.ONLINE — Course Showcase — App Logic
   ══════════════════════════════════════════════════════════ */

// ── Telegram WebApp Init ──────────────────────────────────
const tg = window.Telegram?.WebApp;
if (tg) {
  tg.ready();
  tg.expand();
  // Применяем тему из Telegram
  document.documentElement.style.setProperty('--tg-bg',        tg.themeParams.bg_color || '#ffffff');
  document.documentElement.style.setProperty('--tg-sec-bg',    tg.themeParams.secondary_bg_color || '#f0f2f5');
  document.documentElement.style.setProperty('--tg-text',      tg.themeParams.text_color || '#1a1a1a');
  document.documentElement.style.setProperty('--tg-hint',      tg.themeParams.hint_color || '#7d8796');
  document.documentElement.style.setProperty('--tg-link',      tg.themeParams.link_color || '#2d6aed');
  document.documentElement.style.setProperty('--tg-btn',       tg.themeParams.button_color || '#2d6aed');
  document.documentElement.style.setProperty('--tg-btn-text',  tg.themeParams.button_text_color || '#ffffff');
}

// ── State ─────────────────────────────────────────────────
let currentCategory = 'hits';
let currentSearch   = '';
let openCourseId    = null;

// ── DOM Refs ──────────────────────────────────────────────
const filtersList   = document.getElementById('filtersList');
const coursesGrid   = document.getElementById('coursesGrid');
const coursesCount  = document.getElementById('coursesCount');
const emptyState    = document.getElementById('emptyState');
const modalOverlay  = document.getElementById('modalOverlay');
const modalHero     = document.getElementById('modalHero');
const modalBody     = document.getElementById('modalBody');
const modalFooter   = document.getElementById('modalFooter');
const modalClose    = document.getElementById('modalClose');
const searchBar     = document.getElementById('searchBar');
const searchInput   = document.getElementById('searchInput');
const clearSearchBtn = document.getElementById('clearSearchBtn');
const searchToggleBtn = document.getElementById('searchToggleBtn');
const toastEl       = document.getElementById('toast');

// ═════════════════════════════════════════════════════════
// RENDER FILTERS
// ═════════════════════════════════════════════════════════
function renderFilters() {
  filtersList.innerHTML = '';
  CATEGORIES.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = 'filter-chip' + (cat.id === currentCategory ? ' active' : '');
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', cat.id === currentCategory);
    btn.innerHTML = `<span>${cat.emoji}</span><span>${cat.label}</span>`;
    btn.addEventListener('click', () => {
      haptic('selection_change');
      currentCategory = cat.id;
      currentSearch   = '';
      searchInput.value = '';
      clearSearchBtn.classList.remove('visible');
      renderFilters();
      renderCourses();
    });
    filtersList.appendChild(btn);
  });
}

// ═════════════════════════════════════════════════════════
// RENDER COURSES
// ═════════════════════════════════════════════════════════
function getVisibleCourses() {
  let list = currentSearch
    ? searchCourses(currentSearch)
    : filterByCategory(currentCategory);
  return list;
}

function renderCourses() {
  const list = getVisibleCourses();

  coursesGrid.innerHTML = '';

  if (list.length === 0) {
    emptyState.hidden = false;
    coursesCount.textContent = '';
    return;
  }

  emptyState.hidden = true;
  coursesCount.textContent = `${list.length} ${pluralize(list.length, 'курс', 'курса', 'курсов')}`;

  list.forEach((course, i) => {
    const card = createCourseCard(course, i);
    coursesGrid.appendChild(card);
  });
}

function createCourseCard(course, index) {
  const card = document.createElement('article');
  card.className = 'course-card';
  card.style.animationDelay = `${index * 50}ms`;
  card.setAttribute('role', 'button');
  card.setAttribute('tabindex', '0');
  card.setAttribute('aria-label', `Курс ${course.title}`);

  const minPrice = course.tariffs[0].price;

  card.innerHTML = `
    <div class="course-card__stripe" style="background: ${course.color}"></div>
    <div class="course-card__body">
      <div class="course-card__top">
        <span class="course-card__emoji">${course.emoji}</span>
        ${course.badge
          ? `<span class="course-card__badge" style="background:${course.badgeColor || course.color}">${course.badge}</span>`
          : ''
        }
      </div>
      <h3 class="course-card__title">${course.title}</h3>
      <p class="course-card__subtitle">${course.subtitle}</p>
      <div class="course-card__meta">
        <span class="meta-chip">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
          ${course.age}
        </span>
        <span class="meta-chip">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          ${course.lessons} уроков
        </span>
      </div>
      <div class="course-card__price-row">
        <div>
          <div class="price-from">от</div>
          <div class="price-value">${minPrice}</div>
        </div>
        <span class="course-card__cta">
          Подробнее
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>
        </span>
      </div>
    </div>
  `;

  card.addEventListener('click', () => openModal(course));
  card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') openModal(course); });

  return card;
}

// ═════════════════════════════════════════════════════════
// MODAL
// ═════════════════════════════════════════════════════════
function openModal(course) {
  haptic('impact_medium');
  openCourseId = course.id;

  // Hero
  modalHero.style.background = `linear-gradient(135deg, ${course.color}dd 0%, ${course.color}99 100%)`;
  modalHero.innerHTML = `
    <div style="text-align:center; position:relative; z-index:1; width:100%">
      <div class="modal__hero-emoji">${course.emoji}</div>
      <h2 class="modal__hero-title">${course.title}</h2>
      <div class="modal__hero-meta">
        <span class="modal__hero-chip">👤 ${course.age}</span>
        <span class="modal__hero-chip">📚 ${course.lessons} уроков</span>
        ${course.badge ? `<span class="modal__hero-chip">⭐ ${course.badge}</span>` : ''}
      </div>
    </div>
  `;

  // Body
  const skillsHtml = course.skills.map(s => `<span class="skill-tag">✓ ${s}</span>`).join('');

  const tariffsHtml = course.tariffs.map(t => `
    <div class="tariff-card ${t.highlight ? 'highlight' : ''}">
      <div class="tariff-card__header">
        <span class="tariff-card__name">${t.name}</span>
        ${t.badge ? `<span class="tariff-card__badge">${t.badge}</span>` : ''}
      </div>
      <div class="tariff-card__duration">⏱ ${t.duration}</div>
      <div class="tariff-card__price-row">
        <span class="tariff-card__price">${t.price}</span>
        ${t.oldPrice ? `<span class="tariff-card__old-price">${t.oldPrice}</span>` : ''}
      </div>
    </div>
  `).join('');

  modalBody.innerHTML = `
    <div class="modal-section">
      <p class="modal-section__title">О курсе</p>
      <p class="modal-section__text">${course.description}</p>
    </div>

    <div class="modal-section">
      <p class="modal-section__title">Чему научится ребёнок</p>
      <div class="skills-list">${skillsHtml}</div>
    </div>

    <div class="modal-section">
      <p class="modal-section__title">Форматы обучения и цены</p>
      <div class="tariffs-list">${tariffsHtml}</div>
    </div>
  `;

  // Footer
  modalFooter.innerHTML = `
    <a href="${course.signupUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--full">
      📝 Записаться на курс
    </a>
    <div style="display:flex; gap:10px;">
      <a href="${course.demoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--outline btn--full btn--small">
        🎁 Пробные уроки
      </a>
      <a href="${course.infoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary btn--full btn--small">
        📖 Подробнее
      </a>
    </div>
  `;

  // Add Telegram MainButton if available
  if (tg?.MainButton) {
    tg.MainButton.setText('📝 Записаться');
    tg.MainButton.show();
    tg.MainButton.onClick(() => {
      openExternalLink(course.signupUrl);
    });
  }

  modalOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  haptic('impact_light');
  modalOverlay.classList.remove('open');
  document.body.style.overflow = '';
  openCourseId = null;

  if (tg?.MainButton) {
    tg.MainButton.hide();
    tg.MainButton.offClick();
  }
}

// Only http(s) links are opened: blocks javascript:/data: URLs
function isSafeUrl(url) {
  try {
    return ['https:', 'http:'].includes(new URL(url, window.location.href).protocol);
  } catch (e) {
    return false;
  }
}

function openExternalLink(url) {
  if (!isSafeUrl(url)) return;
  if (tg?.openLink) {
    tg.openLink(url);
  } else {
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}

// Reset button (no inline handlers, so CSP can forbid inline scripts)
document.getElementById('resetSearchBtn')?.addEventListener('click', resetSearch);

// ── Modal events ──
modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', e => {
  if (e.target === modalOverlay) closeModal();
});

// Swipe to close
let touchStartY = 0;
modalOverlay.addEventListener('touchstart', e => { touchStartY = e.touches[0].clientY; }, { passive: true });
modalOverlay.addEventListener('touchend', e => {
  const delta = e.changedTouches[0].clientY - touchStartY;
  if (delta > 80) closeModal();
}, { passive: true });

// Keyboard close
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && openCourseId) closeModal();
});

// ═════════════════════════════════════════════════════════
// SEARCH
// ═════════════════════════════════════════════════════════
searchToggleBtn.addEventListener('click', () => {
  haptic('selection_change');
  searchBar.classList.toggle('open');
  if (searchBar.classList.contains('open')) {
    setTimeout(() => searchInput.focus(), 50);
  }
});

searchInput.addEventListener('input', () => {
  currentSearch = searchInput.value.trim();
  clearSearchBtn.classList.toggle('visible', currentSearch.length > 0);
  // сбрасываем активный фильтр при поиске
  if (currentSearch) {
    currentCategory = 'all';
    renderFilters();
  }
  renderCourses();
});

clearSearchBtn.addEventListener('click', () => {
  searchInput.value = '';
  currentSearch = '';
  clearSearchBtn.classList.remove('visible');
  searchInput.focus();
  renderCourses();
});

function resetSearch() {
  currentSearch   = '';
  currentCategory = 'all';
  searchInput.value = '';
  clearSearchBtn.classList.remove('visible');
  searchBar.classList.remove('open');
  renderFilters();
  renderCourses();
}

// ═════════════════════════════════════════════════════════
// HAPTIC FEEDBACK
// ═════════════════════════════════════════════════════════
function haptic(type) {
  try {
    if (!tg?.HapticFeedback) return;
    if (type === 'selection_change') {
      tg.HapticFeedback.selectionChanged();
    } else if (type.startsWith('impact_')) {
      tg.HapticFeedback.impactOccurred(type.replace('impact_', ''));
    } else if (type.startsWith('notification_')) {
      tg.HapticFeedback.notificationOccurred(type.replace('notification_', ''));
    }
  } catch (_) {}
}

// ═════════════════════════════════════════════════════════
// TOAST
// ═════════════════════════════════════════════════════════
let toastTimer;
function showToast(msg, duration = 2500) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), duration);
}

// ═════════════════════════════════════════════════════════
// UTILS
// ═════════════════════════════════════════════════════════
function pluralize(n, one, few, many) {
  const mod10  = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return `${n} ${one}`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return `${n} ${few}`;
  return `${n} ${many}`;
}

// ═════════════════════════════════════════════════════════
// BACK BUTTON (Telegram)
// ═════════════════════════════════════════════════════════
if (tg?.BackButton) {
  tg.BackButton.onClick(() => {
    if (openCourseId) {
      closeModal();
    } else {
      tg.close();
    }
  });
}

// ═════════════════════════════════════════════════════════
// INIT
// ═════════════════════════════════════════════════════════
renderFilters();
renderCourses();

// Показываем приветственный тост только в Telegram
if (tg) {
  setTimeout(() => showToast('👋 Выбери курс для своего ребёнка!', 3000), 800);
}

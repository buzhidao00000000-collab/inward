(() => {
  const root = document.getElementById('inward-preview');
  const phone = root?.querySelector('.iw-phone');
  const artwork = root?.querySelector('.iw-report-archive');
  const card = root?.querySelector('.iw-me-card-shell[data-card="archive"]');
  if (!phone || !artwork || !card) return;

  const page = document.createElement('section');
  page.className = 'iw-personal-archive-page';
  page.hidden = true;
  page.setAttribute('role', 'dialog');
  page.setAttribute('aria-modal', 'true');
  page.setAttribute('aria-label', 'Personal Archive');
  page.innerHTML = '<div class="iw-personal-archive-art"><img src="assets/report/personal-archive-page.svg" alt="Personal Archive"><button type="button" class="iw-personal-archive-back" aria-label="Back"></button></div>';
  phone.append(page);
  let origin = null;
  let entrance = 0;
  const back = page.querySelector('button');
  function open(trigger) {
    origin = trigger;
    page.querySelector('img').src = 'assets/report/personal-archive-page.svg?v=islands2500-fade1000&entrance=' + (++entrance);
    page.hidden = false;
    page.scrollTop = 0;
    Array.from(phone.children).forEach(child => {
      if (child !== page && !child.inert) {
        child.inert = true;
        child.dataset.archiveInert = 'true';
      }
    });
    back.focus({preventScroll: true});
  }
  function close() {
    page.hidden = true;
    phone.querySelectorAll('[data-archive-inert]').forEach(child => {
      child.inert = false;
      delete child.dataset.archiveInert;
    });
    origin?.focus({preventScroll: true});
  }
  back.addEventListener('click', close);
  page.addEventListener('keydown', event => {
    if (event.key === 'Escape') { event.preventDefault(); close(); }
    if (event.key === 'Tab') { event.preventDefault(); back.focus(); }
  });

  const entry = document.createElement('div');
  entry.className = 'iw-report-archive-entry';
  artwork.before(entry);
  entry.append(artwork);
  const go = document.createElement('button');
  go.type = 'button';
  go.className = 'iw-report-archive-go';
  go.setAttribute('aria-label', 'Open Personal Archive');
  go.addEventListener('click', () => open(go));
  entry.append(go);

  card.tabIndex = 0;
  card.setAttribute('role', 'button');
  card.setAttribute('aria-label', 'Open Personal Archive');
  let press = null;
  card.addEventListener('pointerdown', event => { press = {x:event.clientX, y:event.clientY}; });
  // The card stack captures the pointer, so release is handled on the stack.
  card.parentElement.addEventListener('pointerup', event => {
    if (!press) return;
    const moved = Math.hypot(event.clientX - press.x, event.clientY - press.y);
    press = null;
    if (moved < 8 && card.classList.contains('is-active')) open(card);
  });
  card.parentElement.addEventListener('pointercancel', () => {press = null;});
  card.addEventListener('keydown', event => {
    if ((event.key === 'Enter' || event.key === ' ') && card.classList.contains('is-active')) {
      event.preventDefault(); open(card);
    }
  });
})();

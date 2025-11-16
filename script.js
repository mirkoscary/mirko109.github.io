
// Simple accessible tabs
document.addEventListener('DOMContentLoaded', () => {
  const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
  const panels = Array.from(document.querySelectorAll('[role="tabpanel"]'));

  function activateTab(newTab) {
    tabs.forEach(t => {
      t.setAttribute('aria-selected', t === newTab ? 'true' : 'false');
    });
    panels.forEach(p => {
      if (p.id === newTab.getAttribute('aria-controls')) {
        p.hidden = false;
        p.classList.add('active');
      } else {
        p.hidden = true;
        p.classList.remove('active');
      }
    });
    // update URL hash
    history.replaceState(null, '', '#'+newTab.getAttribute('aria-controls'));
  }

  tabs.forEach(t => {
    t.addEventListener('click', ()=> activateTab(t));
    t.addEventListener('keydown', (e) => {
      const idx = tabs.indexOf(t);
      if (e.key === 'ArrowRight') tabs[(idx+1)%tabs.length].focus();
      if (e.key === 'ArrowLeft') tabs[(idx-1+tabs.length)%tabs.length].focus();
    });
  });

  // Open tab from hash or default
  const hash = location.hash ? location.hash.replace('#','') : 'home';
  const initial = tabs.find(t => t.getAttribute('aria-controls') === hash) || tabs[0];
  activateTab(initial);
});

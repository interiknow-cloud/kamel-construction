// Keep the mobile menu usable with touch, a keyboard, and a pointer.
(() => {
  'use strict';
  const menu = document.querySelector('.mobile-nav');
  if (!menu) return;
  const toggle = menu.querySelector('summary');
  const desktop = window.matchMedia('(min-width: 721px)');
  function closeMenu(restoreFocus = false) {
    if (!menu.open) return;
    menu.open = false;
    if (restoreFocus) toggle.focus();
  }
  menu.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.open) {
      event.preventDefault();
      closeMenu(true);
    }
  });
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) closeMenu();
  });
  desktop.addEventListener('change', event => {
    if (event.matches) closeMenu();
  });
})();

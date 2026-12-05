(() => {
  const toggle = document.querySelector('.mobile-menu-toggle');
  const nav = document.getElementById('main-navigation');
  if (!toggle || !nav) return;
  const menus = [...nav.querySelectorAll('.nav-group')].flatMap((group) => {
    const button = group.querySelector('.nav-parent');
    return button ? [{ group, button }] : [];
  });
  const setExpanded = ({ group, button }, expanded) => {
    group.classList.toggle('mobile-submenu-open', expanded);
    button.setAttribute('aria-expanded', String(expanded));
  };

  const closeMenu = () => {
    nav.classList.remove('mobile-nav-open');
    toggle.setAttribute('aria-expanded', 'false');
    menus.forEach((menu) => setExpanded(menu, false));
  };

  toggle.addEventListener('click', () => {
    const opening = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(opening));
    nav.classList.toggle('mobile-nav-open', opening);
    if (!opening) closeMenu();
  });

  menus.forEach((menu) => {
    menu.button.addEventListener('click', () => {
      const opening = menu.button.getAttribute('aria-expanded') !== 'true';
      menus.forEach((item) => setExpanded(item, item === menu && opening));
    });
  });

  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
})();

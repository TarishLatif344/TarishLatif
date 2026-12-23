
(() => {
  const header = document.querySelector('.site-header');
  const button = document.querySelector('.menu-btn');
  const menu = document.querySelector('.nav-links');
  const links = [...menu.querySelectorAll('a')];
  const sections = links.map(link => document.querySelector(link.getAttribute('href')));

  document.documentElement.classList.add('js');

  const setMenu = open => {
    menu.classList.toggle('open', open);
    button.setAttribute('aria-expanded', String(open));
    button.textContent = open ? 'Close' : 'Menu';
  };

  button.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  links.forEach(link => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('open')) {
      setMenu(false);
      button.focus();
    }
  });

  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 10);
    let current = sections[0];
    sections.forEach(section => {
      if (section.getBoundingClientRect().top <= window.innerHeight * 0.4) current = section;
    });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
      current = sections[sections.length - 1];
    }
    links.forEach(link => {
      const active = link.getAttribute('href') === `#${current.id}`;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    items.forEach(item => observer.observe(item));
  } else {
    items.forEach(item => item.classList.add('visible'));
  }
})();

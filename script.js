const menuBtn = document.querySelector('.menu-btn');
const menu = document.querySelector('.menu');
const indicator = document.querySelector('.indicator');
const links = [...menu.querySelectorAll('a')];

function moveIndicator() {
  const active = menu.querySelector('a.active');
  if (!active) return;
  indicator.style.setProperty('--x', active.offsetLeft + 'px');
  indicator.style.setProperty('--y', active.offsetTop + 'px');
  indicator.style.setProperty('--w', active.offsetWidth + 'px');
  indicator.style.setProperty('--h', active.offsetHeight + 'px');
}

function setActive(id) {
  links.forEach(link => link.classList.toggle('active', link.hash === '#' + id));
  moveIndicator();
}

function setMenu(open) {
  menu.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  moveIndicator();
}

menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
links.forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') setMenu(false);
});

window.addEventListener('resize', moveIndicator);
window.addEventListener('load', moveIndicator);
document.fonts.ready.then(moveIndicator);

const hand = document.querySelector('.hand');
const hideHand = () => hand.classList.add('missing');
hand.addEventListener('error', hideHand);
if (hand.complete && !hand.naturalWidth) hideHand();

if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js');

  const reveal = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        reveal.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05 });
  document.querySelectorAll('.reveal').forEach(el => reveal.observe(el));

  const spy = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) setActive(entry.target.id);
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main section[id]').forEach(section => spy.observe(section));
}

// The mobile menu is a native <details>; this only closes it after use.
const menu = document.querySelector('.menu');
const close = () => { menu.open = false; };
menu.addEventListener('click', (event) => { if (event.target.closest('a')) close(); });
document.addEventListener('click', (event) => { if (!menu.contains(event.target)) close(); });
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.open) { close(); menu.querySelector('summary').focus(); }
});
matchMedia('(min-width: 801px)').addEventListener('change', close);

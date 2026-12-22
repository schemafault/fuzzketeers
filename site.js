const pip = document.getElementById('pip'),
  buttons = [...document.querySelectorAll('[data-face]')],
  picture = b => 'img/pip-' + b.dataset.face + '.webp';
addEventListener('load', () => buttons.forEach(b => (new Image().src = picture(b))));
for (const b of buttons)
  b.onclick = () => {
    pip.src = picture(b);
    pip.alt = 'Pip the fox, ' + b.textContent.toLowerCase() + ' face';
    for (const other of buttons) other.setAttribute('aria-pressed', other === b);
    pip.classList.remove('boing');
    void pip.offsetWidth;
    pip.classList.add('boing');
  };

// The dance plays while it is on screen, unless it has been paused or the visitor prefers less motion.
const dance = document.getElementById('dance'),
  toggle = document.getElementById('danceButton');
let wanted = !matchMedia('(prefers-reduced-motion: reduce)').matches;
dance.onplay = dance.onpause = () => (toggle.textContent = dance.paused ? 'Play' : 'Pause');
toggle.onclick = () => {
  wanted = dance.paused;
  if (wanted) dance.play().catch(() => {});
  else dance.pause();
};
new IntersectionObserver(
  ([seen]) => {
    if (!seen.isIntersecting) dance.pause();
    else if (wanted) dance.play().catch(() => {});
  },
  { threshold: 0.25 },
).observe(dance);

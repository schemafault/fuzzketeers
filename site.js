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

// Each video plays while it is on screen, unless it has been stopped or the visitor prefers less motion.
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
function whileSeen(video) {
  let wanted = !still;
  new IntersectionObserver(
    ([seen]) => {
      if (!seen.isIntersecting) video.pause();
      else if (wanted) video.play().catch(() => {});
    },
    { threshold: 0.25 },
  ).observe(video);
  return on => {
    wanted = on;
    if (on) video.play().catch(() => {});
    else video.pause();
  };
}
const dance = document.getElementById('dance'),
  danceButton = document.getElementById('danceButton'),
  runDance = whileSeen(dance);
dance.onplay = dance.onpause = () => (danceButton.textContent = dance.paused ? 'Play' : 'Pause');
danceButton.onclick = () => runDance(dance.paused);

// The game starts silent, as browsers ask for a tap before any sound. The tap starts it again from the top.
const game = document.getElementById('game'),
  gameButton = document.getElementById('gameButton'),
  runGame = whileSeen(game);
gameButton.onclick = () => {
  const loud = game.muted;
  game.muted = !loud;
  if (loud) game.currentTime = 0;
  gameButton.textContent = loud ? 'Stop' : 'Play with sound';
  runGame(loud);
};

if (location.search === '?check') document.querySelector('.try').search = '?check';

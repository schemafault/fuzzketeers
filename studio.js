// Layout mock-up. play.js has no way in from outside, so this loads a copy with a few settings opened up.
// The finished studio should set these in the app's repository, where play.js is built.
const $ = id => document.getElementById(id);

const studio = {
  motion: 'Idle', mood: 'Idle', lighting: 'Studio', scene: 'Glow', backdrop: '#9c80f2', quality: 'High',
  view: 'Body', zoom: 1, wind: 0, from: 'Left', spinning: false, saving: false,

  // The height of the picture and its centre, in the fuzzy's own units.
  frame(top, ground, tallness) {
    const [height, centre] = { Body: [1.3, .5], Face: [.56, .74], Feet: [.5, .17] }[studio.view];
    const size = top - ground;
    const target = [size * Math.max(height, .72 * height * tallness) / studio.zoom, ground + size * centre];
    camera = camera ? camera.map((now, i) => now + (target[i] - now) * .14) : target;
    return camera;
  },

  gust(time) {
    const push = studio.wind * (.75 + .25 * Math.sin(time * 1.9) * Math.sin(time * .73 + 1));
    const [x, z] = { Left: [1, 0], Right: [-1, 0], Front: [0, -1] }[studio.from];
    return { x: x * push * .8, y: 0, z: z * push * .8 };
  },

  drawn() {
    const now = performance.now();
    if (studio.spinning) studio.nudge(Math.min(now - lastDrawn, 100) * .0008);
    lastDrawn = now;
    if (studio.saving) $('toy').toBlob(showPicture);
    studio.saving = false;
  },
};
let camera, lastDrawn = 0;
window.studio = studio;

const openings = [
  ['wa=gd.Balanced', 'wa=gd[studio.quality]'],
  ['pd(Ma[0]||"Idle",ns)', 'pd(Ma[0]||studio.mood,ns)'],
  ['motion:"Idle",gesture', 'motion:studio.motion,gesture'],
  ['.clampLength(0,1.1),.042)', '.clampLength(0,1.1).add(studio.gust(ns)),.042+studio.wind*.12)'],
  ['backdrop:"#9c80f2"}', 'backdrop:studio.backdrop,lighting:studio.lighting,scene:studio.scene}'],
  ['zi.turn.rotation.y=Jc,', '[n,s]=studio.frame(gn.top,gn.ground,e/i),zi.turn.rotation.y=Jc,'],
  ['Nv(t),Fv(),', 'Nv(t),Fv(),studio.drawn(),'],
  ['iu("No WebGL 2")});Bv()', `iu("No WebGL 2");Object.assign(studio,{
    relight:Nd,
    rebuild(){wa=gd[studio.quality];Nd();tu()},
    nudge(by){eu+=by},
    face(angle){eu=angle+2*Math.PI*Math.round((eu-angle)/(2*Math.PI))}
  })});Bv()`],
];

async function start() {
  const answer = await fetch('play.js?7');
  if (!answer.ok) throw Error('play.js could not be loaded');
  let code = await answer.text();
  for (const [from, to] of openings) {
    if (code.split(from).length !== 2) throw Error(`play.js has changed: ${from}`);
    code = code.replace(from, () => to);
  }
  const script = document.createElement('script');
  script.textContent = code;
  document.body.append(script);
}

function choices(id, names, pick, chosen) {
  for (const name of names) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = name;
    button.setAttribute('aria-pressed', name === chosen);
    button.onclick = () => {
      for (const other of $(id).children) other.setAttribute('aria-pressed', other === button);
      pick(name);
    };
    $(id).append(button);
  }
}
const setting = (id, names, after) =>
  choices(id, names, name => { studio[id] = name; after?.(); }, studio[id]);

const relight = () => studio.relight?.();
setting('motion', ['Idle', 'Dance', 'March', 'Cheer', 'Wave', 'Still']);
setting('mood', ['Idle', 'Smile', 'Laugh', 'Talk', 'Smug', 'Curious', 'Sceptical', 'Sleepy', 'Pout']);
setting('lighting', ['Studio', 'Softbox', 'Golden hour', 'Sunset', 'Moonlight', 'Neon', 'Noir', 'Campfire', 'Backlit', 'Stage', 'Aurora', 'Candy', 'Flat'], relight);
setting('scene', ['Glow', 'Gradient', 'Spotlight', 'Bokeh', 'Stars', 'Rays', 'Dots', 'Grid', 'Waves', 'Flat', 'Studio', 'Dunes', 'Cosy'], relight);
setting('backdrop', ['#9c80f2', '#ff8a3c', '#ffd766', '#f58fb8', '#5cc9b5', '#6cb4ee', '#26134f', '#b9b4c4'], relight);
setting('quality', ['Balanced', 'High', 'Ultra', 'Cinema'], () => studio.rebuild?.());
setting('from', ['Left', 'Right', 'Front']);
setting('view', ['Body', 'Face', 'Feet'], () => (studio.zoom = 1));
const colourNames = ['Purple', 'Orange', 'Yellow', 'Pink', 'Teal', 'Blue', 'Night', 'Grey'];
[...$('backdrop').children].forEach((button, i) => {
  button.style.background = button.textContent;
  button.textContent = colourNames[i];
});

const angles = { Front: 0, 'Three-quarter': .7, Side: Math.PI / 2, Back: Math.PI };
choices('angle', [...Object.keys(angles), 'Spin'], name => {
  studio.spinning = name === 'Spin';
  if (!studio.spinning) studio.face?.(angles[name]);
}, 'Front');
const freeAngle = () => {
  studio.spinning = false;
  for (const button of $('angle').children) button.setAttribute('aria-pressed', false);
};
$('toy').addEventListener('pointermove', event => event.buttons && freeAngle());
$('toy').addEventListener('keydown', event => event.key.startsWith('Arrow') && freeAngle());

const zoom = by => (studio.zoom = Math.min(2.5, Math.max(.7, studio.zoom * by)));
$('in').onclick = () => zoom(1.2);
$('out').onclick = () => zoom(1 / 1.2);
$('toy').addEventListener('wheel', event => {
  event.preventDefault();
  zoom(Math.exp(-event.deltaY * .001));
}, { passive: false });

$('wind').oninput = event => (studio.wind = event.target.value / 100);

const tabs = [...document.querySelectorAll('[role=tab]')];
function openTab(tab) {
  for (const other of tabs) {
    other.setAttribute('aria-selected', other === tab);
    other.tabIndex = other === tab ? 0 : -1;
    $(other.getAttribute('aria-controls')).hidden = other !== tab;
  }
}
tabs.forEach((tab, i) => {
  tab.onclick = () => openTab(tab);
  tab.onkeydown = event => {
    const step = (event.key === 'ArrowRight') - (event.key === 'ArrowLeft');
    if (!step) return;
    const next = tabs[(i + step + tabs.length) % tabs.length];
    openTab(next);
    next.focus();
  };
});
openTab(tabs[0]);

$('save').onclick = () => (studio.saving = true);
function showPicture(blob) {
  const url = URL.createObjectURL(blob);
  $('picture').querySelector('img').src = url;
  $('picture').querySelector('a').href = url;
  $('picture').showModal();
  $('picture').onclose = () => URL.revokeObjectURL(url);
}

start().catch(error => {
  $('stage').classList.add('failed');
  $('details').textContent = error.message;
});

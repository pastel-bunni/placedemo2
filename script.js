const btn = document.querySelector('.menuBtn'), menu = document.getElementById('menu');
function setMenu(open) {
  menu.classList.toggle('open', open);
  btn.setAttribute('aria-expanded', open);
  btn.textContent = open ? 'Close' : 'Menu';
}
btn.onclick = () => setMenu(!menu.classList.contains('open'));
addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

const rooms = document.querySelectorAll('.room');
rooms.forEach(room => room.onclick = () => {
  rooms.forEach(r => r.setAttribute('aria-pressed', r === room));
  document.getElementById('who').textContent = room.dataset.who;
  document.getElementById('story').textContent = room.dataset.story;
  document.getElementById('sign').textContent = 'Listen for: ' + room.dataset.sign;
});

const form = document.getElementById('book');
if (form) {
  const total = document.getElementById('total'), done = document.getElementById('done');
  const update = () => {
    total.textContent = 'Total: £' + form.tour.value * (form.people.value || 0);
    done.textContent = '';
  };
  form.date.min = new Date().toISOString().slice(0, 10);
  form.oninput = update;
  update();
  form.onsubmit = e => {
    e.preventDefault();
    done.textContent = 'Booked, ' + form.who.value + '. The ghosts are expecting you. (Demo only, nothing was sent.)';
  };
}

function add(parent, tag, cls, text = '') {
  const el = document.createElement(tag);
  el.className = cls;
  el.textContent = text;
  parent.append(el);
  return el;
}
add(document.body, 'div', 'web left');
add(document.body, 'div', 'web right');
add(document.body, 'div', 'fog');
[18, 34, 55].forEach((top, i) => {
  const bat = add(document.body, 'div', 'bat');
  bat.style.top = top + '%';
  bat.style.animationDelay = i * 5 + 's, 0s';
});
const ghost = add(document.body, 'button', 'ghost');
ghost.setAttribute('aria-label', 'Shoo the ghost');
ghost.onclick = () => ghost.classList.add('boo');

const scene = add(document.body, 'div', 'scene');
const keep = document.querySelector('.keep') || add(scene, 'div', 'keep');
while (keep.children.length < 5) add(keep, 'i', '');
scene.append(keep);
[1, 2, 3, 4].forEach(() => haunt(add(scene, 'div', 'eyes')));
add(scene, 'div', 'grave', 'R.I.P.').style.left = '2%';
add(scene, 'div', 'grave', 'STEVE').style.right = '3%';

function haunt(eyes) {
  setTimeout(() => {
    const side = Math.random() < 0.5 ? 'left' : 'right';
    eyes.style.left = eyes.style.right = 'auto';
    eyes.style[side] = 3 + Math.random() * 25 + '%';
    eyes.style.bottom = 50 + Math.random() * 150 + 'px';
    eyes.classList.add('open');
    setTimeout(() => {
      eyes.classList.remove('open');
      haunt(eyes);
    }, 1000 + Math.random() * 3000);
  }, 1000 + Math.random() * 5000);
}

if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const appear = el => {
    el.classList.remove('seen');
    void el.offsetWidth;
    el.classList.add('fade', 'seen');
  };
  const watcher = new IntersectionObserver(entries => {
    entries.filter(e => e.isIntersecting).forEach((e, i) => {
      e.target.style.animationDelay = i * 0.06 + 's';
      e.target.classList.add('seen');
      watcher.unobserve(e.target);
    });
  });
  document.querySelectorAll('.hero h1, .hero p, .hero .btn, main h1, main h2:not(#who), main>p, section>p, .cards>*, .ph, .plan, table, details, form, .story')
    .forEach(el => { el.classList.add('fade'); watcher.observe(el); });

  const story = document.querySelector('.story');
  rooms.forEach(room => room.addEventListener('click', () => {
    story.style.animationDelay = '0s';
    appear(story);
  }));
  if (form) form.addEventListener('submit', () => appear(document.getElementById('done')));
}

document.addEventListener('animationend', e => {
  if (e.animationName === 'materialise') e.target.classList.remove('fade', 'seen');
});

const jag = () => (Math.random() * 7).toFixed(1) + 'px';
document.querySelectorAll('.cards>:not(.ph), .story, details, table, form').forEach(el => {
  const top = [], right = [], bottom = [], left = [];
  for (let i = 0; i <= 24; i++) {
    const at = (i / 24 * 100).toFixed(1) + '%';
    const back = (100 - i / 24 * 100).toFixed(1) + '%';
    top.push(`${at} ${jag()}`);
    bottom.push(`${back} calc(100% - ${jag()})`);
    if (i > 0 && i < 24) {
      right.push(`calc(100% - ${jag()}) ${at}`);
      left.push(`${jag()} ${back}`);
    }
  }
  el.style.clipPath = `polygon(${[...top, ...right, ...bottom, ...left]})`;
});

const frames = [...document.querySelectorAll('.ph')].filter(f => !f.closest('.cards'));
function slip() {
  if (!scrollY) return;
  const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 5;
  frames.forEach(f => {
    if (atEnd || f.getBoundingClientRect().top < innerHeight * 0.35) f.classList.add('slipped');
  });
}
addEventListener('scroll', slip, { passive: true });

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
rooms.forEach(room => room.addEventListener('click', () => {
  document.querySelector('.story').scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'center' });
}));

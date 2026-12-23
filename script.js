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

const hero = document.querySelector('.hero');
if (hero) {
  add(hero, 'div', 'eyes').style.left = '8%';
  add(hero, 'div', 'grave', 'R.I.P.').style.left = '2%';
  add(hero, 'div', 'grave', 'STEVE').style.right = '3%';
}

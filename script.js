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

const EMAIL_URL = 'https://formsubmit.co/ajax/diya.mandal2203@gmail.com';
const SHEET_URL = ''; // optional: paste your Apps Script /exec URL to also save to a sheet

const roles = ['Java Developer', 'Web Developer', 'Software Developer'];
let i = 0;
if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
  setInterval(() => document.getElementById('role').textContent = roles[++i % roles.length], 2500);

document.getElementById('form').onsubmit = async e => {
  e.preventDefault();
  const form = e.target, status = document.getElementById('status'), button = form.querySelector('button');
  const data = new FormData(form);
  if (data.get('_honey')) return;
  button.disabled = true;
  status.textContent = 'Sending…';
  const post = async url => {
    const res = await fetch(url, { method: 'POST', headers: { Accept: 'application/json' }, body: new URLSearchParams(data) });
    const out = await res.json();
    if (!(res.ok && (out.ok === true || String(out.success) === 'true'))) throw new Error(out.message);
  };
  try {
    await Promise.any([EMAIL_URL, SHEET_URL].filter(Boolean).map(post));
    form.reset();
    status.textContent = 'Message sent. Thank you!';
  } catch {
    const link = document.createElement('a');
    link.href = 'mailto:diya.mandal2203@gmail.com?subject=' + encodeURIComponent(data.get('subject')) +
      '&body=' + encodeURIComponent(data.get('message') + '\n\nFrom: ' + data.get('name') + ' (' + data.get('email') + ')');
    link.textContent = 'Send it from your email app instead';
    status.textContent = 'Your message was not sent. ';
    status.append(link);
  }
  button.disabled = false;
};

// Opening: countdown, lights, camera, action, welcome
const $ = id => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let clock;
const endIntro = () => { clearTimeout(clock); $('intro').hidden = true; };
function playIntro() {
  endIntro();
  const intro = $('intro'), count = $('count'), board = $('board');
  const words = board.querySelectorAll('.word');
  board.setAttribute('class', '');
  board.style.display = 'none';
  words.forEach(w => w.style.opacity = 0);
  intro.hidden = false;
  const show = text => {
    count.textContent = text;
    count.style.animation = 'none'; count.offsetWidth; count.style.animation = '';
  };
  const steps = [
    [800, () => { count.className = 'number'; show('3'); }],
    [800, () => show('2')],
    [800, () => show('1')],
    [700, () => { count.className = 'words'; count.textContent = ''; board.style.display = 'block'; words[0].style.opacity = 1; }],
    [700, () => words[1].style.opacity = 1],
    [800, () => words[2].style.opacity = 1],
    [900, () => board.setAttribute('class', 'clap')],
    [2400, () => { board.style.display = 'none'; show('Welcome to Diya’s World'); }]
  ];
  let k = 0;
  (function next() {
    if (k === steps.length) return endIntro();
    const [wait, run] = steps[k++];
    run();
    clock = setTimeout(next, wait);
  })();
}
$('intro').onclick = endIntro;
if (!calm) playIntro();
addEventListener('scroll', () => $('bar').style.width = 100 * scrollY / (document.body.scrollHeight - innerHeight) + '%');
$('top').onclick = () => scrollTo({ top: 0 });
$('mode').onclick = () => $('mode').textContent = document.body.classList.toggle('colour') ? 'Classic' : 'Colour';
// Activity photos open in a viewer
document.querySelectorAll('#activities .card a').forEach(a => a.onclick = e => {
  e.preventDefault();
  $('viewer').querySelector('img').src = a.href;
  $('viewer').querySelector('p').textContent = a.querySelector('img').alt;
  $('viewer').showModal();
});

// Phone menu
$('menu').onclick = () => $('menu').setAttribute('aria-expanded', $('links').classList.toggle('open'));
$('links').onclick = () => { $('links').classList.remove('open'); $('menu').setAttribute('aria-expanded', 'false'); };
// Spotlight follows the finger or mouse
$('home').onpointermove = e => {
  const r = $('home').getBoundingClientRect();
  $('home').style.setProperty('--x', e.clientX - r.left + 'px');
  $('home').style.setProperty('--y', e.clientY - r.top + 'px');
};
// Cards fade in while scrolling
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const watcher = new IntersectionObserver(list => list.forEach(x => {
    if (x.isIntersecting) { x.target.classList.add('shown'); watcher.unobserve(x.target); }
  }));
  document.querySelectorAll('.card, .timeline li').forEach(el => { el.classList.add('reveal'); watcher.observe(el); });
}

// Replay button
const replay = document.createElement('button');
replay.type = 'button'; replay.className = 'button'; replay.textContent = '▶ Intro'; replay.onclick = playIntro;
document.querySelector('.fab').prepend(replay);

if (!calm) {
  // Gold stars drifting up the screen
  for (let s = 0; s < 18; s++) {
    const star = document.createElement('span');
    star.className = 'star'; star.textContent = '✦'; star.ariaHidden = 'true';
    star.style.left = Math.random() * 98 + 'vw';
    star.style.animationDuration = 8 + Math.random() * 10 + 's';
    star.style.animationDelay = -Math.random() * 12 + 's';
    document.body.append(star);
  }
  // Cards tilt toward the mouse
  document.querySelectorAll('.card').forEach(c => {
    c.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      const r = c.getBoundingClientRect();
      c.style.transform = `perspective(700px) rotateY(${(e.clientX - r.left) / r.width * 8 - 4}deg) rotateX(${4 - (e.clientY - r.top) / r.height * 8}deg)`;
    });
    c.addEventListener('pointerleave', () => c.style.transform = '');
  });
}

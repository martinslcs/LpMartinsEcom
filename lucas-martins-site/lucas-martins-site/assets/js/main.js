// Custom cursor
const cur = document.getElementById('cur');
const ring = document.getElementById('cur-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX;
  my = e.clientY;
  cur.style.left = mx + 'px';
  cur.style.top = my + 'px';
});

(function loop() {
  rx += (mx - rx) * 0.1;
  ry += (my - ry) * 0.1;
  ring.style.left = Math.round(rx) + 'px';
  ring.style.top = Math.round(ry) + 'px';
  requestAnimationFrame(loop);
})();

document.querySelectorAll('a, button').forEach(el => {
  el.addEventListener('mouseenter', () => ring.classList.add('h'));
  el.addEventListener('mouseleave', () => ring.classList.remove('h'));
});

// Nav scroll effect
window.addEventListener('scroll', () => {
  document.getElementById('nav').classList.toggle('scrolled', scrollY > 40);
});

// Background glow follows cursor
const glow = document.querySelector('.bg-glow');
document.addEventListener('mousemove', e => {
  glow.style.left = (e.clientX - 300) + 'px';
  glow.style.top = (e.clientY - 300) + 'px';
});

// Scroll reveal
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('on');
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal, .reveal-r').forEach(el => io.observe(el));

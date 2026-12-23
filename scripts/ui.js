'use strict';
const root = document.documentElement;
const theme = document.querySelector('#theme');
const systemDark = matchMedia('(prefers-color-scheme: dark)');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const motion = document.querySelector('#motion');
const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
let dark, paused = reduced.matches, visible = false, phase = 0, target = 0, tilt = 0;

function syncTheme() {
  dark = root.dataset.theme ? root.dataset.theme === 'dark' : systemDark.matches;
  theme.setAttribute('aria-pressed', String(dark));
  draw();
}
theme.onclick = () => {
  root.dataset.theme = dark ? 'light' : 'dark';
  try { localStorage.setItem('tat-theme', root.dataset.theme); } catch {}
  syncTheme();
};
systemDark.onchange = syncTheme;
const clock = new Intl.DateTimeFormat('en-GB', {timeZone:'Asia/Bangkok', hour:'2-digit', minute:'2-digit'});
function tick() { document.querySelector('time').textContent = clock.format(new Date()) + ' ICT'; }
tick();
setInterval(tick, 10000);
const links = [...document.querySelectorAll('nav a')];
function markSection() {
  const active = links.filter(a => document.querySelector(a.hash).getBoundingClientRect().top < innerHeight * .4).pop();
  links.forEach(a => a.classList.toggle('active', a === active));
}
addEventListener('scroll', markSection, {passive:true});
markSection();

// Draw a trefoil as depth-sorted rings perpendicular to its tangent.
const {sin, cos, PI, hypot} = Math;
const rings = Array.from({length:210}, (_,i) => {
  const t = i * PI / 105;
  const x = sin(t)+2*sin(2*t), y = cos(t)-2*cos(2*t), z = -sin(3*t);
  const dx = cos(t)+4*cos(2*t), dy = -sin(t)+4*sin(2*t), dz = -3*cos(3*t);
  const h = hypot(dx,dy), len = hypot(h,dz);
  return Array.from({length:32}, (_,j) => {
    const a = .57*cos(j*PI/16), b = .57*sin(j*PI/16);
    return [x-a*dy/h-b*dx*dz/h/len, y+a*dx/h-b*dy*dz/h/len, z+b*h/len];
  });
});
function draw() {
  const angle = .35*sin(phase)+tilt, c = cos(angle), s = sin(angle);
  ctx.clearRect(0,0,800,800);
  ctx.save();
  ctx.translate(400,430);
  ctx.rotate(-.34+.16*cos(phase));
  const layers = rings.map(points => ({points, depth:points[0][2]*c+points[0][0]*s}));
  layers.sort((a,b)=>a.depth-b.depth);
  ctx.lineWidth = 2;
  for (const {points,depth} of layers) {
    ctx.beginPath();
    for (const [x,y,z] of points) ctx.lineTo(106*(x*c-z*s),106*y);
    ctx.closePath();
    const light = Math.min(1,Math.max(0,.5+depth*.27));
    ctx.fillStyle = dark ? '#0a1926' : '#eefafa';
    ctx.strokeStyle = 'hsl('+(224-63*light)+' 80% '+(dark?32+45*light:26+17*light)+'%)';
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}
let last = 0, frame;
function animate(now) {
  if (now-last>40) {
    phase += .023;
    tilt += (target-tilt)*.12;
    draw();
    last = now;
  }
  frame = requestAnimationFrame(animate);
}
function refresh() {
  cancelAnimationFrame(frame);
  motion.textContent = paused ? '▶' : 'Ⅱ';
  motion.setAttribute('aria-label',motionLabel(paused));
  if (visible && !paused) frame = requestAnimationFrame(animate);
}
motion.onclick = () => { paused = !paused; refresh(); };
reduced.onchange = () => { paused = reduced.matches; refresh(); };
canvas.onpointermove = e => { target = (e.offsetX/canvas.clientWidth-.5)*.85; };
canvas.onpointerleave = () => { target = 0; };
syncTheme();
refresh();
new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; refresh(); }).observe(canvas);

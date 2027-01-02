'use strict';
const qs = selector => document.querySelector(selector);
const pond = qs('.water');
const still = matchMedia('(prefers-reduced-motion: reduce)');
let pending = false;
function showInk() {
  if (!still.matches && pond.parentElement.classList.contains("motion-paused")) { pending = false; return; }
  const t = still.matches ? 0 : Math.max(0, Math.min(1, scrollY / Math.min(innerHeight * .37, innerWidth<=680?270:215)));
  pond.style.setProperty('--stain', Math.min(1, t*4));
  pond.style.setProperty('--wet', (t*55)+'%');
  pending = false;
}
function onScroll() {
  if (!pending && !still.matches) {
    pending = true;
    requestAnimationFrame(showInk);
  }
}
addEventListener('scroll', onScroll, {passive:true});
addEventListener('resize', showInk);
addEventListener('pageshow',showInk);
still.addEventListener('change', showInk);
showInk();

const frames = [
  ['chapter-book','Хроніка подій','Розгорнута книга з назвами розділів і хронікою подій'],
  ['combat-dialogue','Діалог у бою','Українські субтитри під час бою'],
  ['loading-screen','Завантаження','Український текст на екрані завантаження'],
  ['title-screen','Головне меню','Головне меню з українськими пунктами']
];
let current = 0;
const modal = qs('dialog'), gallery = qs('.gallery'), zoom = qs('.frame');
function showFrame(delta) {
  current = (current+delta+frames.length)%frames.length;
  const [file,title,description] = frames[current];
  entries.forEach((el,idx)=>idx===current?el.setAttribute('aria-current','true'):el.removeAttribute('aria-current'));
  zoom.href = 'docs/screenshots/'+file+'.jpg';
  for(const region of [gallery,modal]) {
    const image = region.querySelector('img');
    image.src = zoom.href;
    image.alt = description;
    region.querySelector('.caption span').textContent = (current+1)+' / '+frames.length;
    region.querySelector('.caption span').setAttribute('aria-label',title+' · '+(current+1)+' з '+frames.length);
  }
}
zoom.addEventListener('click',event=>{
  if (!modal.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  showFrame(0);
  modal.showModal();
});
qs('.close').addEventListener('click',()=>modal.close());
modal.addEventListener('click',e=>{ if (e.target===modal) modal.close() });
for(const region of [gallery,modal]) {
  region.querySelector('.next').addEventListener('click',()=>showFrame(1));
  region.querySelector('.prev').addEventListener('click',()=>showFrame(-1));
  region.addEventListener('keydown',e=>{
    if(e.key==='ArrowLeft'||e.key==='ArrowRight') {
      e.preventDefault();
      showFrame(e.key==='ArrowRight'?1:-1);
    }
  });
  let start;
  region.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
  region.addEventListener('touchend',e=>{
    if(!start)return;
    const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
    if(Math.abs(dx)>55 && Math.abs(dx)>Math.abs(dy)*1.7) showFrame(dx<0?1:-1);
    start=null;
  },{passive:true});
}

const entries = [...document.querySelectorAll('.index a')];
entries.forEach((item,n)=>item.addEventListener('click',e=>{
  if (e.ctrlKey||e.shiftKey||e.altKey||e.metaKey) return;
  e.preventDefault();
  showFrame(n-current);
}));
qs('.full').addEventListener('click',()=>zoom.click());

;(() => {
  const leaves = [...document.querySelectorAll('.petals use')];
  const {sin,cos,PI} = Math;
  const tau = 2*PI;
  function paint(t, small) {
    leaves.forEach((leaf,i) => {
      const side = i%2 ? 1 : -1;
      const size = [.52,.87,1.2,.67,.96,.46,1.37][i%7];
      const duration = 9 + (i*19%37)*.22 - 1.4*size;
      const p = (t/duration + (i*.618034+.16))%1;
      const phase = i*4.3+t*(.86+.06*(i%6));
      const lane = 108 + ((i*137)%298);
      const base = i<22 ? 900+side*(900-lane) : 475+(i-22)*158;
      const x = base + 45*sin(phase)+17*cos(phase*1.7)+side*(.5-p)*88;
      const start = i<22 ? -35 : 514;
      const y = start+(699-start)*p+4*sin(phase*1.9);
      const alpha = Math.max(0,Math.min(1,p*9,(1-p)*12))*(i<22 ? .95 : .67);
      const angle = side*42*cos(phase)+18*sin(phase*1.53)+side*360*p;
      const k = size*(small ? 1.72 : 1)*(i<22?1:.62);
      const roll = .18+.82*Math.pow(cos(phase*1.43),2);
      leaf.setAttribute('opacity',alpha.toFixed(3));
      leaf.setAttribute('transform','translate('+x+' '+y+') rotate('+angle+') scale('+k+' '+(k*roll)+')');
    });
  }
  const motionButton = document.querySelector('.motion-control');
  const panel = motionButton.parentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const compact = matchMedia('(max-width: 820px)');
  let elapsed = 0, frame = 0, last = null, visible = true;
  function tick(now) {
    if (last !== null) elapsed += Math.min(80, now - last) / 1000;
    last = now;
    paint(elapsed, compact.matches);
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    last = null;
    paint(elapsed, compact.matches);
    if (visible && !document.hidden && !reduced.matches && !panel.classList.contains('motion-paused')) {
      frame = requestAnimationFrame(tick);
    }
  }
  motionButton.hidden = false;
  motionButton.addEventListener('click', () => {
    const paused = panel.classList.toggle('motion-paused');
    const label = paused ? 'Відновити анімацію' : 'Зупинити анімацію';
    motionButton.title = label;
    motionButton.setAttribute('aria-label',label);
    if (!paused) showInk();
    sync();
  });
  for (const query of [reduced,compact]) query.addEventListener('change',sync);
  document.addEventListener('visibilitychange',sync);
  window.addEventListener('pageshow',sync);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }).observe(panel);
  }
  sync();
})();

(()=>{const groups=[[0,4,2],[2,0,4],[3,1,5]],cols=[...document.querySelectorAll('.film-column')],reduced=matchMedia('(prefers-reduced-motion: reduce)'),hero=document.querySelector('.reference-hero');let paused=reduced.matches,inView=true;cols.forEach((col,c)=>{col.innerHTML=groups[Number(col.dataset.column)].map((i,j)=>'<button class="film-frame '+(j===0?'is-current':'')+'" data-index="'+i+'" aria-label="查看'+works[i].name+'" '+(j?'tabindex="-1"':'')+'><picture><source media="(max-width:700px)" srcset="assets/'+(works[i].img==='pear'?'rep-lineup.webp':works[i].img+'-wide.webp')+'"><img decoding="async" fetchpriority="'+(j?'low':'high')+'" src="assets/'+(works[i].img==='pear'?'rep-lineup.webp':works[i].img+(markProjects[works[i].img]?'-wide.webp':'-portrait.webp'))+'" alt="'+works[i].name+'"></picture><span class="film-info"><b>'+works[i].name+'</b><small>'+works[i].type+' ↗</small></span></button>').join('');col.querySelectorAll('button').forEach(b=>b.onclick=()=>openProject(+b.dataset.index));let n=0;setInterval(()=>{if(paused||!inView||document.hidden||dialog.open)return;let frames=[...col.children],prev=frames[n];n=(n+1)%frames.length;prev.classList.remove('is-current');prev.classList.add('is-out');prev.tabIndex=-1;frames[n].classList.add('is-current');frames[n].tabIndex=0;setTimeout(()=>prev.classList.remove('is-out'),1200)},4600+c*650)});new IntersectionObserver(e=>{inView=e[0].isIntersecting;sync()}).observe(hero);const toggle=document.querySelector('.motion-toggle');const film=hero.querySelector("video");const mobileCover=matchMedia("(max-width: 760px), (pointer: coarse)").matches;const fishImage = mobileCover ? document.createElement('img') : null;
if (fishImage) {
  fishImage.className = film.className;
  fishImage.alt = '';
  fishImage.src = film.poster;
  film.replaceWith(fishImage);
}
let blocked=false,attempt=0;
function sync(){
  const active=inView && !paused && !document.hidden && !dialog.open;
  const id=++attempt;
  if (fishImage) {
    const source = active ? 'fish-loop.webp' : film.poster;
    if (fishImage.getAttribute('src') !== source) fishImage.src = source;
    toggle.setAttribute('aria-pressed', String(paused));
    toggle.textContent = paused ? '播放动画 ▷' : '暂停动画 Ⅱ';
    return;
  }
  if(active){
    if(!film.getAttribute('src')) film.src=mobileCover?'aquarium-mobile.mp4':film.querySelector('source').dataset.src;
    film.muted=true;
    film.play().catch(err=>{
      if(id!==attempt || err.name==='AbortError')return;
      blocked=true;
      toggle.textContent='播放鱼群 ▷';
      toggle.setAttribute('aria-pressed','true');
    });
  }else film.pause();
  toggle.setAttribute('aria-pressed',String(paused));
  toggle.textContent=paused?'播放动画 ▷':'暂停动画 Ⅱ';
}
film.addEventListener('playing',()=>{blocked=false;toggle.textContent='暂停动画 Ⅱ';toggle.setAttribute('aria-pressed','false')});
document.addEventListener('visibilitychange',sync);
new MutationObserver(sync).observe(dialog,{attributes:true,attributeFilter:['open']});
toggle.onclick=()=>{paused=blocked?false:!paused;blocked=false;sync()};
sync();const nav=document.querySelector('header');new IntersectionObserver(e=>nav.classList.toggle('over-content',!e[0].isIntersecting),{threshold:.15}).observe(hero)})();
(() => {
  const hero = document.querySelector('.reference-hero');
  const pause = hero.querySelector('.motion-toggle');
  const motifs = ['motif-twig','motif-capsule','motif-pebble','motif-packets'];
  let last = null, index = 0;
  hero.addEventListener('pointerleave', () => { last = null; });
  function stamp(e) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || pause.getAttribute('aria-pressed') === 'true' || e.target.closest('button.motion-toggle,.hero-caption')) return;
    if (last && (Math.hypot(e.clientX-last.x,e.clientY-last.y)<54 || e.timeStamp-last.time<75)) return;
    const rect = hero.getBoundingClientRect();
    const print = new Image();
    const file = motifs[index++ % motifs.length]+'.png';
    print.src = typeof localAsset === 'function' ? localAsset(file) : 'assets/'+file;
    print.alt = ''; print.className = 'trail-print';
    print.style.left = (e.clientX-rect.left)+'px';
    print.style.top = (e.clientY-rect.top)+'px';
    print.style.setProperty('--tilt',(index%2?6:-6)+'deg');
    last = {x:e.clientX,y:e.clientY,time:e.timeStamp};
    const oldest = hero.querySelectorAll(".trail-print"); if(oldest.length >= 4) oldest[0].remove();
    hero.append(print);
    setTimeout(()=>print.remove(),850);
  }
  hero.addEventListener('pointermove', e=>{if(e.pointerType==='mouse')stamp(e)});hero.addEventListener('touchstart',()=>{last=null},{passive:true});hero.addEventListener('touchmove',e=>{const t=e.touches[0];if(e.touches.length===1)stamp({clientX:t.clientX,clientY:t.clientY,timeStamp:e.timeStamp,target:e.target})},{passive:true});
})();

if (matchMedia('(pointer: coarse), (max-width: 760px)').matches) {
  const dialogElement = document.querySelector('#detail');
  const zones = document.querySelectorAll('.ring-stage,.disciplines,.studio-contact,#projects .project');
  const update = entries => entries.forEach(entry =>
    entry.target.classList.toggle('motion-offscreen', !entry.isIntersecting));
  const observer = new IntersectionObserver(update);
  zones.forEach(zone => observer.observe(zone));
  const grid = document.querySelector('#projects');
  new MutationObserver(records => records.forEach(record => {
    record.removedNodes.forEach(node => { if (node.nodeType === 1) observer.unobserve(node); });
    record.addedNodes.forEach(node => { if (node.nodeType === 1) observer.observe(node); });
  })).observe(grid, {childList:true});
  new MutationObserver(() => document.body.classList.toggle('case-reading', dialogElement.open))
    .observe(dialogElement, {attributes:true, attributeFilter:['open']});
}
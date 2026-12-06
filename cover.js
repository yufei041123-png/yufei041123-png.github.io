(()=>{const groups=[[0,4,2],[2,0,4],[3,1,5]],cols=[...document.querySelectorAll('.film-column')],reduced=matchMedia('(prefers-reduced-motion: reduce)'),hero=document.querySelector('.reference-hero');let paused=reduced.matches,inView=true;cols.forEach((col,c)=>{col.innerHTML=groups[Number(col.dataset.column)].map((i,j)=>'<button class="film-frame '+(j===0?'is-current':'')+'" data-index="'+i+'" aria-label="查看'+works[i].name+'" '+(j?'tabindex="-1"':'')+'><picture><source media="(max-width:700px)" srcset="assets/'+(works[i].img==='pear'?'rep-lineup.webp':works[i].img+'-wide.webp')+'"><img decoding="async" fetchpriority="'+(j?'low':'high')+'" src="assets/'+(works[i].img==='pear'?'rep-lineup.webp':works[i].img+(markProjects[works[i].img]?'-wide.webp':'-portrait.webp'))+'" alt="'+works[i].name+'"></picture><span class="film-info"><b>'+works[i].name+'</b><small>'+works[i].type+' ↗</small></span></button>').join('');col.querySelectorAll('button').forEach(b=>b.onclick=()=>openProject(+b.dataset.index));let n=0;setInterval(()=>{if(paused||!inView||document.hidden||dialog.open)return;let frames=[...col.children],prev=frames[n];n=(n+1)%frames.length;prev.classList.remove('is-current');prev.classList.add('is-out');prev.tabIndex=-1;frames[n].classList.add('is-current');frames[n].tabIndex=0;setTimeout(()=>prev.classList.remove('is-out'),1200)},4600+c*650)});new IntersectionObserver(e=>{inView=e[0].isIntersecting;sync()}).observe(hero);const toggle=document.querySelector('.motion-toggle');const film=hero.querySelector("video");function sync(){if(paused||!inView||document.hidden||dialog.open)film.pause();else film.play().catch(()=>{});toggle.setAttribute('aria-pressed',paused);toggle.textContent=paused?'播放动画 ▷':'暂停动画 Ⅱ'}document.addEventListener("visibilitychange",sync);new MutationObserver(sync).observe(dialog,{attributes:true,attributeFilter:["open"]});toggle.onclick=()=>{paused=!paused;sync()};sync();const nav=document.querySelector('header');new IntersectionObserver(e=>nav.classList.toggle('over-content',!e[0].isIntersecting),{threshold:.15}).observe(hero)})();
(() => {
  const hero = document.querySelector('.reference-hero');
  const pause = hero.querySelector('.motion-toggle');
  const motifs = ['motif-twig','motif-capsule','motif-pebble','motif-packets'];
  let last = null, index = 0;
  hero.addEventListener('pointerleave', () => { last = null; });
  hero.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches || pause.getAttribute('aria-pressed') === 'true' || e.target.closest('button.motion-toggle,.hero-caption')) return;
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
    hero.append(print);
    setTimeout(()=>print.remove(),850);
  });
})();

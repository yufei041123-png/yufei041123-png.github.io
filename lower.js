const table = document.querySelector('.object-table');
for (const piece of table.children) {
  let drag;
  function place(x,y) {
    const width = table.clientWidth, height = table.clientHeight;
    piece.style.left = Math.min(Math.max(0,x),width-piece.offsetWidth)/width*100+'%';
    piece.style.top = Math.min(Math.max(0,y),height-piece.offsetHeight)/height*100+'%';
  }
  piece.onpointerdown = e => {
    if (e.button !== 0) return;
    drag = [e.clientX-piece.offsetLeft,e.clientY-piece.offsetTop];
    piece.setPointerCapture(e.pointerId);
    for (const item of table.children) item.style.zIndex = '';
    piece.style.zIndex = '2';
  };
  piece.onpointermove = e => { if (drag) place(e.clientX-drag[0],e.clientY-drag[1]); };
  piece.onlostpointercapture = () => drag = null;
  piece.onkeydown = e => {
    const move = {ArrowLeft:[-16,0],ArrowRight:[16,0],ArrowUp:[0,-16],ArrowDown:[0,16]}[e.key];
    if (move) {e.preventDefault();place(piece.offsetLeft+move[0],piece.offsetTop+move[1]);}
  };
}
document.querySelector('.reset-table').onclick = () => {
  for (const piece of table.children) piece.removeAttribute('style');
};
const arrivals = new IntersectionObserver(entries => {
  for (const entry of entries) if (entry.isIntersecting) {
    entry.target.classList.add('in-view');
    arrivals.unobserve(entry.target);
  }
});
document.querySelectorAll('.studio-note,.lab-heading,.studio-contact').forEach(el=>arrivals.observe(el));
document.getElementById('copyWechat')?.addEventListener('click', async function () {
  const number = this.querySelector('span');
  const status = this.querySelector('em');
  try {
    await navigator.clipboard.writeText(number.textContent);
    status.textContent = '已复制';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(number);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = '请复制号码';
  }
});

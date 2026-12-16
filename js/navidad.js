// Ambientación de Navidad: guirnalda, cartel "Felices Fiestas" y nieve suave.
(function(){
  const header = document.querySelector('header');
  if(header){
    const g = document.createElement('div'); g.className = 'guirnalda';
    const n = Math.ceil(window.innerWidth / 40) + 1;
    for(let i = 0; i < n; i++){ const b = document.createElement('i'); b.style.left = (i * 40 + 16) + 'px'; g.appendChild(b); }
    header.appendChild(g);
  }
  const k = document.querySelector('.hero .kicker');
  if(k){
    const f = document.createElement('div'); f.className = 'felices';
    f.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="#e8434c" stroke-width="1.6"><path d="M12 3l1.8 3.7 4 .6-2.9 2.8.7 4L12 12.2 8.4 14.1l.7-4L6.2 7.3l4-.6z" fill="#f3d48a" stroke="#c6a05b"/><path d="M12 14v7M8 21h8"/></svg>Felices Fiestas';
    k.parentNode.insertBefore(f, k);
  }
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = document.createElement('canvas'); c.id = 'nieve'; document.body.appendChild(c);
  const x = c.getContext('2d'); let W, H, P = [];
  function size(){ W = c.width = innerWidth; H = c.height = innerHeight;
    P = Array.from({length: Math.round(W * H / 26000)}, () => ({x: Math.random()*W, y: Math.random()*H, r: Math.random()*1.8+.6, v: Math.random()*.5+.25, d: Math.random()*6.28, o: Math.random()*.5+.3})); }
  size(); addEventListener('resize', size);
  (function loop(){
    x.clearRect(0, 0, W, H);
    for(const p of P){
      p.y += p.v; p.d += .01; p.x += Math.sin(p.d) * .3;
      if(p.y > H + 4){ p.y = -4; p.x = Math.random() * W; }
      x.beginPath(); x.arc(p.x, p.y, p.r, 0, 6.28);
      x.fillStyle = `rgba(245,236,214,${p.o})`; x.fill();
    }
    requestAnimationFrame(loop);
  })();
})();

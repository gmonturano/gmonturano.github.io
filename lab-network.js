(() => {
  const canvas = document.getElementById('lab-network');
  if (!canvas) return;
  const ctx=canvas.getContext('2d');
  if(!ctx)return;
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  let width=0,height=0,raf=0,visible=true,start=0;
  // Fixed, illustrative network topology; independent of any publication data.
  const nodes=Array.from({length:44},(_,i)=>{
    const cluster=i%4, j=Math.floor(i/4), angle=j*2.399963+cluster*.8;
    const cx=[.10,.33,.68,.91][cluster],cy=[.30,.72,.24,.68][cluster];
    const spread=.035+((j*7)%11)*.006;
    return {x:cx+Math.cos(angle)*spread,y:cy+Math.sin(angle)*spread*2.4,
      phase:i*1.72, color:['#7c8dff','#3cd4ca','#ffb46f','#ad8bff'][cluster],r:j%5===0?3.5:1.75};
  });
  const edges=[];
  nodes.forEach((a,i)=>nodes.forEach((b,j)=>{if(j>i&&Math.hypot((a.x-b.x)*1.6,a.y-b.y)<.22)edges.push([i,j]);}));
  for(let i=0;i<3;i++)edges.push([i,i+1],[i+8,i+9],[i+20,i+21]);
  function resize(){const box=canvas.getBoundingClientRect();width=box.width;height=box.height;const dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.max(1,Math.round(width*dpr));canvas.height=Math.max(1,Math.round(height*dpr));ctx.setTransform(dpr,0,0,dpr,0,0);draw(0);}
  function draw(t){ctx.clearRect(0,0,width,height);const point=nodes.map(n=>({x:(n.x+Math.sin(t*.00027+n.phase)*.015)*width,y:(n.y+Math.cos(t*.00022+n.phase)*.028)*height}));for(const [i,j] of edges){const a=point[i],b=point[j];ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.strokeStyle='rgba(126,154,220,.39)';ctx.lineWidth=.85;ctx.stroke();}nodes.forEach((n,i)=>{const a=point[i];ctx.beginPath();ctx.arc(a.x,a.y,n.r,0,Math.PI*2);ctx.fillStyle=n.color;ctx.globalAlpha=.78;ctx.fill();ctx.globalAlpha=1;});if(!motion.matches){for(let k=0;k<8;k++){const e=edges[k*11%edges.length],a=point[e[0]],b=point[e[1]],p=(t*.00016+k*.173)%1;ctx.beginPath();ctx.arc(a.x+(b.x-a.x)*p,a.y+(b.y-a.y)*p,1.8,0,Math.PI*2);ctx.fillStyle=nodes[e[0]].color;ctx.fill();}}}
  function frame(t){if(!visible||motion.matches){raf=0;return;}if(!start)start=t;draw(t-start);raf=requestAnimationFrame(frame);}
  function sync(){if(raf)cancelAnimationFrame(raf);raf=0;start=0;draw(0);if(visible&&!motion.matches&&!document.hidden)raf=requestAnimationFrame(frame);}
  new ResizeObserver(resize).observe(canvas);
  if('IntersectionObserver' in window)new IntersectionObserver(e=>{visible=e[0].isIntersecting;sync();}).observe(canvas);
  motion.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);resize();sync();
})();

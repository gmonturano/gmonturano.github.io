document.addEventListener('DOMContentLoaded',()=>{
 const button=document.querySelector('.nav-toggle'), nav=document.getElementById('primary-nav');
 if(button&&nav){const close=()=>{nav.classList.remove('open');button.setAttribute('aria-expanded','false')};button.addEventListener('click',()=>{const open=nav.classList.toggle('open');button.setAttribute('aria-expanded',String(open))});nav.addEventListener('click',e=>{if(e.target.closest('a'))close()});document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});}
});

// Keep legacy section URLs usable even after a visitor collapses a project panel.
(function(){
  function openProjectHash(){
    let id;try{id=decodeURIComponent(location.hash.slice(1));}catch{return;}
    const target=document.getElementById(id);
    const panel=target?.closest('details.project-accordion');
    if(panel&&!panel.open){panel.open=true;requestAnimationFrame(()=>target.scrollIntoView({block:'start'}));}
  }
  window.addEventListener('hashchange',openProjectHash);openProjectHash();
})();

// A small, non-blocking page-reading indicator; no dependency or tracking.
(() => {
  function init(){
    const masthead=document.querySelector('.masthead');
    if(masthead){
      const track=document.createElement('div');track.className='reading-track';track.setAttribute('aria-hidden','true');
      const progress=document.createElement('span');progress.className='reading-progress';track.append(progress);masthead.append(track);
      let queued=false;
      const update=()=>{queued=false;const h=document.documentElement.scrollHeight-innerHeight;progress.style.transform='scaleX('+Math.max(0,Math.min(1,h>0?scrollY/h:0))+')';};
      const schedule=()=>{if(!queued){queued=true;requestAnimationFrame(update)}};
      addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);update();
    }
    const root=document.querySelector('.career-trajectory');
    if(!root)return;
    const buttons=[...root.querySelectorAll('.trajectory-year')];
    const panels=[...root.querySelectorAll('.trajectory-panel')];
    function select(button){buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));panels.forEach(p=>p.hidden=p.id!==button.getAttribute('aria-controls'));}
    buttons.forEach((b,i)=>{b.addEventListener('click',()=>select(b));b.addEventListener('keydown',e=>{const delta=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(delta){e.preventDefault();const next=buttons[(i+delta+buttons.length)%buttons.length];next.focus();select(next);}})});
    select(buttons.find(b=>b.getAttribute('aria-pressed')==='true')||buttons[0]);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();

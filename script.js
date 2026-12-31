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

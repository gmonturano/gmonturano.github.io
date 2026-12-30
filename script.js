document.addEventListener('DOMContentLoaded',()=>{
 const button=document.querySelector('.nav-toggle'), nav=document.getElementById('primary-nav');
 if(button&&nav){const close=()=>{nav.classList.remove('open');button.setAttribute('aria-expanded','false')};button.addEventListener('click',()=>{const open=nav.classList.toggle('open');button.setAttribute('aria-expanded',String(open))});nav.addEventListener('click',e=>{if(e.target.closest('a'))close()});document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});}
});

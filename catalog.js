/* Load only authentic source URLs; never substitute unrelated or synthetic charts. */
(() => {
 const images = document.querySelectorAll('.figure[data-paper]');
 function load(el){
  const supplied = JSON.parse(el.dataset.sources || '[]');
  const generated = (window.publisherFigures || {})[el.dataset.doi] || [];
  const sources = [...new Set([...supplied,...generated])];
  const status=el.querySelector('.figure-status'); let i=0;
  if(!sources.length) {status.textContent='No public figure available';return;}
  function next(){
   if(i>=sources.length){status.textContent='Publisher figure unavailable';return;}
   const source=sources[i++], img=new Image();img.alt='Figure from the associated publication';img.decoding='async';
   let settled=false; const timer=setTimeout(()=>{if(!settled){settled=true;img.onload=null;img.onerror=null;next()}},6000);
   img.onload=()=>{if(settled)return;settled=true;clearTimeout(timer);if(img.naturalWidth<50||img.naturalHeight<30){next();return}const link=document.createElement('a');link.className='figure-source';link.textContent=source.startsWith('assets/')?'Research figure ↗':'Publisher figure ↗';link.href=el.dataset.doi?'https://doi.org/'+el.dataset.doi:(el.dataset.source||source);link.target='_blank';link.rel='noopener';el.classList.add('has-image');el.replaceChildren(img,link)};
   img.onerror=()=>{if(!settled){settled=true;clearTimeout(timer);next()}};
   img.src=source;
  }
  next();
 }
 if('IntersectionObserver' in window){const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){obs.unobserve(e.target);load(e.target)}}),{rootMargin:'500px'});images.forEach(el=>obs.observe(el))}else images.forEach(load);
 const search=document.getElementById('search'), category=document.getElementById('category'), code=document.getElementById('code-only'), paperYear=document.getElementById('paper-year');
 if(search&&category&&code){const cards=[...document.querySelectorAll('.publication-section .paper-card')], sections=[...document.querySelectorAll('.publication-section')];function filter(){let count=0;for(const c of cards){const ok=c.dataset.search.toLowerCase().includes(search.value.trim().toLowerCase())&&(category.value==='all'||category.value===c.dataset.category)&&(!code.checked||c.dataset.code==='true')&&(!paperYear||!paperYear.value||c.dataset.year===paperYear.value);c.hidden=!ok;if(ok)count++}document.querySelectorAll('.paper-year-group').forEach(g=>{const n=g.querySelectorAll('.paper-card:not([hidden])').length;g.hidden=!n;g.querySelector('.year-count').textContent=n+(n===1?' publication':' publications')});sections.forEach(s=>s.hidden=![...s.querySelectorAll('.paper-card')].some(c=>!c.hidden));document.getElementById('count').textContent=count+' results'}[search,category,code,paperYear].filter(Boolean).forEach(el=>el.addEventListener(el===search?'input':'change',()=>{filter();document.querySelectorAll('.paper-year-group:not([hidden])').forEach(g=>g.open=true)}));filter();}
 // Open a collapsed year when following a direct paper link.
 function revealHash(){let id;try{id=decodeURIComponent(location.hash.slice(1))}catch{return}const target=document.getElementById(id);if(!target)return;const group=target.closest('details.year-group');if(group){group.open=true;requestAnimationFrame(()=>target.scrollIntoView({block:'start'}))}}
 window.addEventListener('hashchange',revealHash);revealHash();
 const repos=[...document.querySelectorAll('.repo-card')], repoSearch=document.getElementById('repo-search'), year=document.getElementById('repo-year');
 if(repos.length){
  function filter(){let n=0;for(const c of repos){const ok=(c.dataset.name+' '+c.dataset.tags).toLowerCase().includes(repoSearch.value.trim().toLowerCase())&&(!year.value||c.dataset.year===year.value);c.hidden=!ok;if(ok)n++}document.querySelectorAll('.repo-year-group').forEach(g=>{const n=g.querySelectorAll('.repo-card:not([hidden])').length;g.hidden=!n;g.querySelector('.year-count').textContent=n+(n===1?' repository':' repositories')});document.getElementById('repo-count').textContent=n+' repositories'}
  const update=()=>{filter();document.querySelectorAll('.repo-year-group:not([hidden])').forEach(g=>g.open=true)};repoSearch.addEventListener('input',update);year.addEventListener('change',update);filter();
  const cached=window.repositoryMetadata||{};
  function render(c,d){const box=c.querySelector('.repo-metadata');const parts=[];if(d.language)parts.push(d.language);if(d.updated_at)parts.push('Updated '+d.updated_at.slice(0,10));if(d.license && d.license.spdx_id&&d.license.spdx_id!=='NOASSERTION')parts.push(d.license.spdx_id);if(Number.isInteger(d.stargazers_count))parts.push(d.stargazers_count+' stars');if(Number.isInteger(d.forks_count))parts.push(d.forks_count+' forks');if(parts.length)box.textContent=parts.join(' · ');if(d.archived)box.append(' · Archived')}
  repos.forEach(c=>{const name=c.dataset.repo; if(cached[name])render(c,cached[name]);});
  // Public GitHub API, with per-browser cache; metadata failure never hides the repositories.
  Promise.allSettled(repos.map(async c=>{const name=c.dataset.repo,key='gm-lab-v2:'+name;try{const old=JSON.parse(sessionStorage.getItem(key)||'null');if(old){render(c,old);return}}catch{}try{const res=await fetch('https://api.github.com/repos/gmonturano/'+encodeURIComponent(name),{signal:AbortSignal.timeout(6000),headers:{Accept:'application/vnd.github+json'}});if(!res.ok)return;const d=await res.json();render(c,d);try{sessionStorage.setItem(key,JSON.stringify(d))}catch{}}catch{}}));
 }
})();

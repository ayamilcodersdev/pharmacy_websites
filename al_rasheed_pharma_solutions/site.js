(() => {
 document.documentElement.classList.add('js');
 const toggle=document.querySelector('.menu-toggle'), menu=document.querySelector('.mobile-nav'), close=menu.querySelector('.menu-close');
 let restore=null;
 function open(){restore=document.activeElement;menu.hidden=false;toggle.setAttribute('aria-expanded','true');document.body.classList.add('nav-open');document.querySelectorAll('.masthead,main,footer,.scope').forEach(el=>el.inert=true);close.focus();}
 function shut(){menu.hidden=true;toggle.setAttribute('aria-expanded','false');document.body.classList.remove('nav-open');document.querySelectorAll('.masthead,main,footer,.scope').forEach(el=>el.inert=false);restore?.focus();}
 toggle.hidden=false;toggle.addEventListener('click',open);close.addEventListener('click',shut);
 menu.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();shut()}if(e.key==='Tab'){const f=[close,...menu.querySelectorAll('a')];if(e.shiftKey&&document.activeElement===f[0]){e.preventDefault();f.at(-1).focus()}else if(!e.shiftKey&&document.activeElement===f.at(-1)){e.preventDefault();f[0].focus()}}});
 const mq=matchMedia('(min-width:851px)');mq.addEventListener('change',e=>{if(e.matches&&!menu.hidden)shut()});
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver'in window){
 const obs=new IntersectionObserver(entries=>entries.forEach(v=>{if(v.isIntersecting){v.target.classList.add('visible');obs.unobserve(v.target)}}),{threshold:.2});document.querySelectorAll('.mark-art').forEach(el=>obs.observe(el));
 }
 const status=document.getElementById('check-status');if(status){const controls=[...document.querySelectorAll('.checklist input')];let refresh=()=>status.textContent=controls.filter(c=>c.checked).length+' of '+controls.length+' steps marked.';controls.forEach(c=>c.addEventListener('change',refresh));refresh()}
 const note=document.getElementById('note'), printNote=document.getElementById('print-note');if(note)note.addEventListener('input',()=>{printNote.textContent=note.value?'Private note: '+note.value:''});
 const print=document.getElementById('print');if(print)print.addEventListener('click',()=>window.print());
 const copy=document.getElementById('copy');if(copy)copy.addEventListener('click',async()=>{const ref=document.getElementById('address'), result=document.getElementById('copy-status');try{await navigator.clipboard.writeText(ref.value);result.textContent='Sourced reference copied.'}catch{ref.focus();ref.select();result.textContent='Select and copy the reference text.'}});
})();

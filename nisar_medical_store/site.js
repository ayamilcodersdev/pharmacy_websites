(() => {
 document.documentElement.classList.add('js');
 const menu=document.querySelector('.menu'),toggle=document.querySelector('.toggle'),close=document.querySelector('.close');
 const finish=()=>{toggle.setAttribute('aria-expanded','false');document.body.style.overflow='';toggle.focus()};
 toggle.addEventListener('click',()=>{menu.showModal();toggle.setAttribute('aria-expanded','true');document.body.style.overflow='hidden';close.focus()});
 close.addEventListener('click',()=>menu.close());menu.addEventListener('close',finish);
 window.matchMedia('(min-width:1061px)').addEventListener('change',e=>{if(e.matches&&menu.open)menu.close()});
 if('IntersectionObserver' in window){const io=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){e.target.classList.add('seen');document.querySelectorAll('.section-nav a').forEach(a=>{if(a.hash==='#'+e.target.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}},{threshold:.24});document.querySelectorAll('.chapter').forEach(el=>io.observe(el))}
 else document.querySelectorAll('.chapter').forEach(el=>el.classList.add('seen'));
 const copy=document.querySelector('.copy-button');if(copy)copy.addEventListener('click',async()=>{const address='M/S Nisar Medical Store, near Mustaq Bakers, Satellite Town Chowk, Jamaldin Wali Road, Sadiqabad, Rahim Yar Khan.';try{await navigator.clipboard.writeText(address);document.querySelector('.copy-status').textContent='Address copied.'}catch{document.querySelector('.copy-status').textContent='Copy the visible address text manually.'}})
})();

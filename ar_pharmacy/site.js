(() => {
  document.documentElement.classList.add('js');
  const toggle=document.querySelector('.menu-button'), menu=document.querySelector('.mobile-nav'), close=menu.querySelector('.close-menu');
  const targets=()=>Array.from(menu.querySelectorAll('a,button'));
  function setMenu(open, restore=true){
    menu.hidden=!open;toggle.setAttribute('aria-expanded',String(open));document.body.classList.toggle('menu-open',open);document.body.style.overflow=open?'hidden':'';
    if(open){close.focus()}else if(restore){toggle.focus()}
  }
  toggle.addEventListener('click',()=>setMenu(menu.hidden));close.addEventListener('click',()=>setMenu(false));
  menu.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false,false)});
  document.addEventListener('keydown',e=>{
    if(menu.hidden)return;
    if(e.key==='Escape'){e.preventDefault();setMenu(false);}
    if(e.key==='Tab'){
      const items=targets(),first=items[0],last=items[items.length-1];
      if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
      else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
    }
  });
  window.matchMedia('(min-width:1024px)').addEventListener('change',e=>{if(e.matches&&!menu.hidden)setMenu(false,false)});
  if('IntersectionObserver' in window){
    const io=new IntersectionObserver(entries=>{
      for(const entry of entries){
        if(entry.isIntersecting){
          entry.target.classList.add('in-view');
          document.querySelectorAll('.section-nav a').forEach(a=>{const active=a.getAttribute('href')==='#'+entry.target.id;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})
        }
      }
    },{threshold:.25});
    document.querySelectorAll('.chapter').forEach(x=>io.observe(x));
  }
})();

(() => {
  'use strict';
  const opener=document.querySelector('#menu-open'), close=document.querySelector('#menu-close'), menu=document.querySelector('#mobile-menu');
  document.documentElement.classList.add('js');
  if(opener && close && menu && typeof menu.showModal==='function'){
    opener.hidden=false;
    opener.addEventListener('click',()=>{menu.showModal();opener.setAttribute('aria-expanded','true');close.focus();});
    close.addEventListener('click',()=>menu.close());
    menu.addEventListener('keydown',event=>{
      if(event.key!=='Tab') return;
      const controls=[...menu.querySelectorAll('button:not([disabled]),a[href]')].filter(el=>el.getClientRects().length);
      const first=controls[0],last=controls[controls.length-1];
      if(event.shiftKey && document.activeElement===first){event.preventDefault();last.focus();}
      else if(!event.shiftKey && document.activeElement===last){event.preventDefault();first.focus();}
    });
    menu.addEventListener('close',()=>{opener.setAttribute('aria-expanded','false');if(opener.getClientRects().length)opener.focus();});
    const desktop=matchMedia('(min-width:901px)');
    const sync=()=>{if(desktop.matches && menu.open)menu.close();opener.hidden=desktop.matches;};
    sync();desktop.addEventListener('change',sync);
  }
  document.querySelectorAll('[data-print]').forEach(el=>el.addEventListener('click',()=>window.print()));
  if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-observed');observer.unobserve(entry.target);}}),{threshold:.22});
    document.querySelectorAll('main section').forEach(el=>observer.observe(el));
  }
})();

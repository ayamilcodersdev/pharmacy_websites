const menu = document.querySelector('#menu');
const trigger = document.querySelector('#open');
const close = document.querySelector('#close');
if (typeof menu?.showModal === 'function') {
  trigger.hidden = false;
  trigger.classList.add('is-ready');
  trigger.addEventListener('click', () => {
    menu.showModal();
    trigger.setAttribute('aria-expanded', 'true');
    menu.querySelector('[aria-current="page"]')?.focus();
  });
  close.addEventListener('click', () => menu.close());
  menu.querySelectorAll('nav a').forEach(link => link.addEventListener('click', () => menu.close()));
  menu.addEventListener('close', () => {
    trigger.setAttribute('aria-expanded', 'false');
    if (trigger.getClientRects().length) trigger.focus();
  });
  matchMedia('(min-width: 64rem)').addEventListener('change', e => {
    if (e.matches && menu.open) menu.close();
  });
}
 document.querySelectorAll('[data-copy]').forEach(b=>{if(!navigator.clipboard)return;b.hidden=false;b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(b.dataset.copy);b.nextElementSibling.textContent='Address copied.';}catch{b.nextElementSibling.textContent='Select the written address to copy it.';}})});

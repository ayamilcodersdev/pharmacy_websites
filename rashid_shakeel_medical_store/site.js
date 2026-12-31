(() => {
  'use strict';
  const dialog = document.getElementById('mobile-menu');
  const open = document.getElementById('menu-open');
  const close = document.getElementById('menu-close');
  if (dialog?.showModal && open && close) {
    document.body.classList.add('enhanced');
    open.hidden = false;
    open.addEventListener('click', () => { dialog.showModal(); open.setAttribute('aria-expanded','true'); });
    close.addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => {
      open.setAttribute('aria-expanded','false');
      if (open.getClientRects().length) open.focus();
    });
    window.matchMedia('(min-width: 1051px)').addEventListener('change', e => { if (e.matches && dialog.open) dialog.close(); });
  }
  const copy = document.getElementById('copy');
  if (copy) {
    copy.hidden = false;
    copy.addEventListener('click', async () => {
      const text = [document.querySelector('.record-name').textContent, document.querySelector('.record-text').textContent].join('\n');
      const status = document.getElementById('copy-status');
      try { await navigator.clipboard.writeText(text); status.textContent = 'Recorded address copied.'; }
      catch {
        const temp = document.createElement('textarea');
        temp.value = text; temp.setAttribute('readonly',''); temp.className = 'copy-proxy';
        document.body.append(temp); temp.select();
        let copied = false;
        try { copied = document.execCommand('copy'); } catch {}
        temp.remove(); copy.focus();
        status.textContent = copied ? 'Recorded address copied.' : 'Copy is unavailable here; select the visible address manually.';
      }
    });
  }
  const checks = document.getElementById('checks');
  if (checks) {
    const fields = [...checks.querySelectorAll('input[type=checkbox]')];
    const progress = document.getElementById('progress'), meter = document.getElementById('meter');
    const note = document.getElementById('comparison-note'), reset = document.getElementById('reset'), print = document.getElementById('print');
    function render() {
      const n = fields.filter(f=>f.checked).length;
      progress.textContent = n + ' of ' + fields.length + ' cues reviewed';
      meter.firstElementChild.style.width = (100*n/fields.length)+'%';
    }
    [progress,meter,reset,print].forEach(el=>el.hidden=false);
    checks.addEventListener('change',render);
    reset.addEventListener('click',()=>{fields.forEach(f=>f.checked=false);note.value='';render();fields[0].focus();});
    print.addEventListener('click',()=>window.print());
    render();
  }
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => { for (const e of entries) if (e.isIntersecting) {e.target.classList.add('arrive');observer.unobserve(e.target);} },{threshold:.16});
    document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
  }
})();

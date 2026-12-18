(function(){
  const root=document.documentElement, mode=document.querySelector('.theme');
  mode.hidden=false;
  mode.addEventListener('click',()=>{
    const dark=root.dataset.theme!=='dark';
    root.dataset.theme=dark?'dark':'light';
    mode.title=dark?'Switch to light mode':'Switch to dark mode';
    mode.setAttribute('aria-label',mode.title);
  });
  for(const btn of document.querySelectorAll('button[aria-controls]')){
    btn.hidden=false;
    btn.addEventListener('click',()=>{
      const panel=document.getElementById(btn.getAttribute('aria-controls'));
      panel.hidden=!panel.hidden;
      btn.setAttribute('aria-expanded',String(!panel.hidden));
    });
  }
  for(const btn of document.querySelectorAll('button[data-copy]')){
    btn.hidden=false;
    const label=btn.querySelector('span'), initial=label.textContent;
    let timeout;
    btn.addEventListener('click',async()=>{
      const node=document.getElementById(btn.dataset.copy);
      let message='Copied';
      try {await navigator.clipboard.writeText(node.textContent.trim())}
      catch{
        const selection=window.getSelection(), range=document.createRange();
        range.selectNodeContents(node); selection.removeAllRanges(); selection.addRange(range);
        let ok=false;
        try{ok=document.execCommand('copy')}catch{}
        if(ok)selection.removeAllRanges();
        else message='Selected for copying';
      }
      label.textContent=message;
      document.getElementById('announce').textContent=message;
      clearTimeout(timeout);
      timeout=setTimeout(()=>{label.textContent=initial;document.getElementById('announce').textContent=''},2200);
    });
  }
}());

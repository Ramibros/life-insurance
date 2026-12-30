(() => {
 const root=document.documentElement;
 const saved=localStorage.getItem('nirbhar-admin-theme');
 root.dataset.theme=saved||'light';
 const themeBtn=document.getElementById('themeToggle');
 if(themeBtn){const paint=()=>themeBtn.textContent=root.dataset.theme==='dark'?'☀':'☾';paint();themeBtn.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';localStorage.setItem('nirbhar-admin-theme',root.dataset.theme);paint();});}
 const sidebar=document.querySelector('.sidebar'),overlay=document.querySelector('.mobile-overlay');
 const menu=document.getElementById('menuToggle');
 const close=()=>{sidebar?.classList.remove('open');overlay?.classList.remove('show')};
 menu?.addEventListener('click',()=>{sidebar?.classList.add('open');overlay?.classList.add('show')});overlay?.addEventListener('click',close);
 document.querySelectorAll('[data-toast]').forEach(b=>b.addEventListener('click',()=>showToast(b.dataset.toast)));
 const search=document.getElementById('tableSearch');search?.addEventListener('input',()=>{const q=search.value.toLowerCase();document.querySelectorAll('tbody tr').forEach(r=>r.style.display=r.innerText.toLowerCase().includes(q)?'':'none')});
 document.querySelectorAll('[data-action]').forEach(b=>b.addEventListener('click',()=>showToast(b.dataset.action+' — connect this action to the backend API.')));
 function showToast(msg){let t=document.querySelector('.toast');if(!t){t=document.createElement('div');t.className='toast';document.body.appendChild(t)}t.textContent=msg;t.classList.add('show');clearTimeout(window.__nirbharToast);window.__nirbharToast=setTimeout(()=>t.classList.remove('show'),2600)}
})();

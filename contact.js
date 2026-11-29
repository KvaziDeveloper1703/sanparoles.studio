'use strict';
(()=>{
 const form=document.getElementById('contactForm');
 if(form){const next=form.querySelector('[name="_next"]');if(next&&location.protocol==='https:'){next.value=new URL(location.pathname.replace(/contact\.html$/,'thanks.html'),location.origin).href;}}
 const clear=document.getElementById('clearFavorites');if(clear)clear.addEventListener('click',()=>{try{localStorage.removeItem('sp-favs-v1');window.dispatchEvent(new Event('sp-favorites-cleared'));document.getElementById('clearStatus').textContent=clear.dataset.cleared;}catch{document.getElementById('clearStatus').textContent='—';}});
})();

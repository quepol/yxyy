document.addEventListener('click',function(e){var a=e.target.closest('.scroll-arrow');
if(a){var h=a.closest('.title-desc-wrapper');window.scrollTo({top:h.getBoundingClientRect().bottom+window.scrollY,behavior:'smooth'})}});
document.addEventListener('click',function(e){if(e.target.closest('#mobileMenu')){var n=document.getElementById('mobileNav');
if(n){n.classList.toggle('open');n.classList.toggle('menu-open');window.scrollTo(0,0)}}});
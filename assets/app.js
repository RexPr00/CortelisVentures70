const body=document.body;
const trap=(container)=>{if(!container)return;const get=()=>[...container.querySelectorAll('button,a,input')].filter(el=>!el.disabled&&el.offsetParent!==null);container.addEventListener('keydown',e=>{if(e.key!=='Tab')return;const f=get();if(!f.length)return;const first=f[0],last=f[f.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}});};

document.querySelectorAll('.lang-btn').forEach(btn=>btn.addEventListener('click',()=>{const p=btn.closest('.lang-switch');p.classList.toggle('open');btn.setAttribute('aria-expanded',p.classList.contains('open'));}));
document.addEventListener('click',e=>{if(!e.target.closest('.lang-switch'))document.querySelectorAll('.lang-switch').forEach(x=>{x.classList.remove('open');const b=x.querySelector('.lang-btn');if(b)b.setAttribute('aria-expanded','false');});});

const drawer=document.querySelector('.mobile-drawer');const burger=document.querySelector('.burger');
const closeDrawer=()=>{if(!drawer)return;drawer.classList.remove('open');drawer.setAttribute('aria-hidden','true');body.style.overflow='';if(burger)burger.setAttribute('aria-expanded','false');};
burger?.addEventListener('click',()=>{drawer.classList.add('open');drawer.setAttribute('aria-hidden','false');body.style.overflow='hidden';burger.setAttribute('aria-expanded','true');drawer.querySelector('.drawer-close')?.focus();});
drawer?.querySelector('.drawer-close')?.addEventListener('click',closeDrawer);drawer?.addEventListener('click',e=>{if(e.target===drawer)closeDrawer();});

const modal=document.querySelector('.modal');const openModal=document.querySelector('[data-open-modal]');
const closeModal=()=>{if(!modal)return;modal.classList.remove('open');modal.setAttribute('aria-hidden','true');body.style.overflow='';};
openModal?.addEventListener('click',()=>{modal.classList.add('open');modal.setAttribute('aria-hidden','false');body.style.overflow='hidden';modal.querySelector('.modal-x')?.focus();});
modal?.querySelector('.modal-x')?.addEventListener('click',closeModal);modal?.querySelector('[data-close-modal]')?.addEventListener('click',closeModal);modal?.addEventListener('click',e=>{if(e.target===modal)closeModal();});

document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeDrawer();closeModal();}});
trap(document.querySelector('.drawer-panel'));trap(document.querySelector('.modal-panel'));

document.querySelectorAll('.faq-item').forEach(item=>item.querySelector('button')?.addEventListener('click',()=>{document.querySelectorAll('.faq-item').forEach(i=>i!==item&&i.classList.remove('open'));item.classList.toggle('open');}));

const io=new IntersectionObserver(entries=>entries.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');en.target.style.opacity='1';en.target.style.transform='translateY(0)';io.unobserve(en.target);}}),{threshold:.2});
document.querySelectorAll('section').forEach(s=>{s.style.opacity='0';s.style.transform='translateY(18px)';s.style.transition='opacity .45s ease, transform .45s ease';io.observe(s);});

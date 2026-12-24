const themeButton=document.querySelector('#night');
function applyTheme(night){document.body.classList.toggle('night',night);themeButton.textContent=night?'الوضع النهاري':'الوضع الليلي';themeButton.setAttribute('aria-pressed',String(night))}
try{applyTheme(localStorage.getItem('book-night')==='true')}catch{applyTheme(false)}
themeButton.addEventListener('click',()=>{const night=!document.body.classList.contains('night');applyTheme(night);try{localStorage.setItem('book-night',String(night))}catch{}});
function progress(){const root=document.documentElement;document.querySelector('#progress').style.width=(100*root.scrollTop/Math.max(1,root.scrollHeight-root.clientHeight))+'%'}
addEventListener('scroll',progress,{passive:true});addEventListener('resize',progress);progress();

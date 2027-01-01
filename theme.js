// Light and dark. The choice is remembered on this device.
(()=>{const b=document.querySelector('.mode'),root=document.documentElement;
const label=()=>{const t=root.dataset.theme=='light'?'Use dark colours':'Use light colours';b.title=t;b.setAttribute('aria-label',t)};
b.onclick=()=>{root.dataset.theme=root.dataset.theme=='light'?'dark':'light';try{localStorage.setItem('theme',root.dataset.theme)}catch(e){}label();dispatchEvent(new Event('themechange'))};
label()})();

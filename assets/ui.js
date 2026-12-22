(function(){
if(window.__siteUiV4)return;window.__siteUiV4=true;window.__siteUiReady=true;
var LANGS={uk:'UA',ru:'RU',en:'EN'};
function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);}catch(e){return null;}}
function dict(){try{if(typeof I18N!=='undefined')return I18N;}catch(e){}try{if(typeof translations!=='undefined')return translations;}catch(e){}return window.I18N||window.translations||null;}
function applyLang(lang){
 if(!LANGS[lang])lang='uk';var d=dict();
 if(d&&d[lang]){var t=d[lang];document.querySelectorAll('[data-i18n]').forEach(function(el){var k=el.getAttribute('data-i18n');if(t[k]==null)return;if(el.tagName==='TITLE'){document.title=t[k];}else if(el.tagName==='INPUT'||el.tagName==='TEXTAREA'){el.placeholder=t[k];}else{el.textContent=t[k];}});
  document.querySelectorAll('[data-i18n-placeholder]').forEach(function(el){var k=el.getAttribute('data-i18n-placeholder');if(t[k]!=null)el.placeholder=t[k];});}
 document.documentElement.lang=lang;
 document.querySelectorAll('.lang-current').forEach(function(b){b.textContent=LANGS[lang];b.setAttribute('aria-expanded','false');});
 document.querySelectorAll('.lang-options').forEach(function(o){o.hidden=true;});
 document.querySelectorAll('[data-lang]').forEach(function(b){var on=b.getAttribute('data-lang')===lang;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));});
 store('siteLang',lang);store('lang',lang);
}
function setMenu(open){var m=document.getElementById('sx-mobile');var b=document.querySelector('.sx-burger');if(!m||!b)return;m.hidden=!open;b.setAttribute('aria-expanded',String(open));}
document.addEventListener('click',function(e){
 var t=e.target;if(!t||!t.closest)return;
 var opt=t.closest('[data-lang]');
 if(opt){e.preventDefault();e.stopImmediatePropagation();applyLang(opt.getAttribute('data-lang'));return;}
 var cur=t.closest('.lang-current');
 if(cur){e.preventDefault();e.stopImmediatePropagation();var w=cur.closest('.lang-switch')||cur.parentNode;var o=w&&w.querySelector('.lang-options');if(o){var open=o.hidden;o.hidden=!open;cur.setAttribute('aria-expanded',String(open));}return;}
 var bg=t.closest('.sx-burger');
 if(bg){e.preventDefault();e.stopImmediatePropagation();setMenu(bg.getAttribute('aria-expanded')!=='true');return;}
 document.querySelectorAll('.lang-options').forEach(function(o){if(!o.parentNode.contains(t))o.hidden=true;});
 if(t.closest('#sx-mobile a'))setMenu(false);
},true);
document.addEventListener('keydown',function(e){if(e.key!=='Escape')return;document.querySelectorAll('.lang-options').forEach(function(o){o.hidden=true;});setMenu(false);});
window.addEventListener('resize',function(){if(window.innerWidth>900)setMenu(false);});
function init(){setMenu(false);applyLang(store('siteLang')||store('lang')||(document.documentElement.lang||'uk').slice(0,2));}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',function(){setTimeout(init,0);});}else{setTimeout(init,0);}
})(); (function(){if(window.__sxLb)return;window.__sxLb=true;function box(){var b=document.querySelector('.sx-lightbox');if(b)return b;b=document.createElement('div');b.className='sx-lightbox';b.hidden=true;b.setAttribute('role','dialog');b.setAttribute('aria-modal','true');var x=document.createElement('button');x.type='button';x.className='sx-lightbox-close';x.setAttribute('aria-label','Close');x.textContent=String.fromCharCode(215);b.appendChild(x);b.appendChild(document.createElement('img'));document.body.appendChild(b);return b;}function openLb(src,alt){var b=box();var i=b.querySelector('img');i.src=src;i.alt=alt||'';b.hidden=false;document.body.style.overflow='hidden';}function closeLb(){var b=document.querySelector('.sx-lightbox');if(b&&!b.hidden){b.hidden=true;document.body.style.overflow='';}}document.addEventListener('click',function(e){var t=e.target;if(!t||!t.closest)return;if(t.closest('.sx-lightbox')){e.preventDefault();closeLb();return;}var img=t.closest('main img');if(!img)return;e.preventDefault();openLb(img.currentSrc||img.src,img.alt);});document.addEventListener('keydown',function(e){if(e.key==='Escape')closeLb();});})(); (function(){if(window.__sxTheme)return;window.__sxTheme=true;var K='sx-theme';function get(){try{return localStorage.getItem(K);}catch(e){return null;}}function put(v){try{localStorage.setItem(K,v);}catch(e){}}var cur=get()==='dark'?'dark':'light';function apply(t){cur=t;document.documentElement.setAttribute('data-theme',t);var b=document.querySelector('.sx-theme');if(b){b.textContent=t==='dark'?String.fromCharCode(9728):String.fromCharCode(9790);b.setAttribute('aria-label',t==='dark'?'Light theme':'Dark theme');}}function mount(){if(document.querySelector('.sx-theme'))return;var b=document.createElement('button');b.type='button';b.className='sx-theme';var host=document.querySelector('.sx-tools');if(host){host.insertBefore(b,host.firstChild);}else{b.className+=' sx-float';document.body.appendChild(b);}b.addEventListener('click',function(){var n=cur==='dark'?'light':'dark';put(n);apply(n);});apply(cur);}apply(cur);if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',mount);}else{mount();}Array.prototype.forEach.call(document.querySelectorAll('img'),function(im){im.decoding='async';});var h=document.querySelector('.hero-figure img');if(h){h.loading='eager';h.setAttribute('fetchpriority','high');}})(); 
/* "About the author" popup (Armenian). Styled by CSS variables set on :root of each variant:
   --ab-bg --ab-ink --ab-soft --ab-accent --ab-on-accent --ab-line --ab-radius --ab-head (font for name) */
(function(){
const css=`
.abx,.abfab{box-sizing:border-box;font-family:'Noto Sans Armenian',system-ui,sans-serif;color:var(--ab-ink,#111)}
.abx *{box-sizing:border-box}
.abx{padding:0;border:0;background:transparent;width:100%;max-width:min(540px,calc(100vw - 24px));max-height:calc(100dvh - 24px);overflow:visible}
.abx::backdrop{background:rgba(10,10,12,.55);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}
.abx[open]{animation:abIn .55s cubic-bezier(.2,.8,.2,1)}
@keyframes abIn{from{opacity:0;transform:translateY(32px)}}
.abx__card{position:relative;background:var(--ab-bg,#fff);border:1px solid var(--ab-line,#111);border-radius:var(--ab-radius,0);max-height:calc(100dvh - 24px);overflow-y:auto}
.abx__top{padding:30px 30px 24px;border-bottom:1px solid var(--ab-line,#111)}
.abx__k{display:inline-block;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--ab-soft,#666)}
.abx__name{font-family:var(--ab-head,'Noto Serif Armenian',serif);font-weight:500;font-size:clamp(28px,5vw,38px);line-height:1.1;margin:14px 0 6px;letter-spacing:-.01em}
.abx__role{font-size:14px;color:var(--ab-soft,#666)}
.abx__body{padding:22px 30px 30px}
.abx__body p{margin:0 0 10px;font-size:15px;line-height:1.65}
.abx__small{font-size:13px!important;color:var(--ab-soft,#666)}
.abx__links{display:grid;gap:8px;margin:18px 0}
.abx__links a{display:flex;align-items:center;gap:14px;min-height:56px;padding:8px 14px;border:1px solid var(--ab-line,#111);border-radius:calc(var(--ab-radius,0px) * .5);text-decoration:none;color:inherit;font-size:15px;transition:background .2s,color .2s}
.abx__links a:hover{background:var(--ab-ink,#111);color:var(--ab-bg,#fff)}
.abx__links small{display:block;font-size:11.5px;color:var(--ab-soft,#666)}
.abx__links a:hover small{color:inherit;opacity:.7}
.abx__links svg{width:20px;height:20px;flex:none}
.abx__row{display:grid;grid-template-columns:1fr 56px 56px;gap:8px}
.abx__row a:not(:first-child){justify-content:center;padding:0}
.abx__go{width:100%;height:60px;border:0;border-radius:calc(var(--ab-radius,0px) * .5);background:var(--ab-accent,#111);color:var(--ab-on-accent,#fff);font:600 16px 'Noto Sans Armenian',system-ui,sans-serif;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:10px;transition:opacity .2s}
.abx__go:hover{opacity:.88}
.abx__x{position:absolute;right:14px;top:14px;width:44px;height:44px;border:1px solid var(--ab-line,#111);border-radius:50%;background:var(--ab-bg,#fff);color:inherit;cursor:pointer;display:grid;place-items:center;font-size:20px;line-height:1}
.abfab{position:fixed;left:16px;bottom:16px;z-index:90;display:inline-flex;align-items:center;gap:10px;height:44px;padding:0 16px 0 12px;border:1px solid var(--ab-line,#111);border-radius:999px;background:var(--ab-bg,#fff);font-size:13px;font-weight:500;cursor:pointer;box-shadow:0 6px 24px rgba(0,0,0,.12)}
.abfab i{width:8px;height:8px;border-radius:50%;background:var(--ab-accent,#111)}
@media (max-width:520px){.abx__top,.abx__body{padding-left:20px;padding-right:20px}.abfab{left:12px;bottom:12px}}
`;
const ico={
 tel:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M6.6 3.5h2.6l1.3 4.2-2 1.4a11 11 0 0 0 6.4 6.4l1.4-2 4.2 1.3v2.6c0 1-.8 1.8-1.8 1.8A16.3 16.3 0 0 1 4.8 5.3c0-1 .8-1.8 1.8-1.8Z"/></svg>',
 tg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M20.5 4.5 3.6 11.1c-.9.4-.9 1.6.1 1.9l4.2 1.3 1.6 5c.3.8 1.3 1 1.9.4l2.3-2.2 4.4 3.2c.7.5 1.7.1 1.9-.7l3-13.2c.2-1-.8-1.8-1.7-1.3Z"/><path d="m8 14.2 9-6.2-6.6 7.6"/></svg>',
 wa:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M4 20l1.2-4.1A8.5 8.5 0 1 1 8.4 19L4 20Z"/><path d="M9 8.6c0 3.4 2.9 6.4 6.4 6.4l1.1-1.6-2-1-1 .9c-1-.4-2.2-1.6-2.6-2.6l.9-1-1-2-1.8 1Z" fill="currentColor" stroke="none"/></svg>',
 ig:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor"/></svg>',
 mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="m4 7 8 6 8-6"/></svg>'
};
const html=`<dialog class="abx" id="abx" aria-labelledby="abx-name"><div class="abx__card">
<button class="abx__x" type="button" data-abx-close aria-label="Փակել">×</button>
<div class="abx__top"><span class="abx__k">Կայքի հեղինակ</span>
<h2 class="abx__name" id="abx-name">Էդուարդ Խաչատրյան</h2>
<span class="abx__role">Վեբ դիզայներ · Eduard Khachatryan</span></div>
<div class="abx__body">
<p>Սա Ayvazyan &amp; Partners ընկերության կայքի վերադիզայնի կոնցեպտ է, որը ես ստեղծել եմ իմ պորտֆոլիոյի համար։</p>
<p class="abx__small">Սա ընկերության պաշտոնական կայքը չէ։ Տեքստերի մի մասը օրինակ է և պետք է հաստատվի ընկերության կողմից։</p>
<div class="abx__links">
<div class="abx__row"><a href="tel:+37494925544">${ico.tel}<span><small>Հեռախոս · Telegram · WhatsApp</small>+374 94 925 544</span></a><a href="https://t.me/+37494925544" target="_blank" rel="noopener" aria-label="Telegram">${ico.tg}</a><a href="https://wa.me/37494925544" target="_blank" rel="noopener" aria-label="WhatsApp">${ico.wa}</a></div>
<a href="https://instagram.com/ed_717" target="_blank" rel="noopener">${ico.ig}<span><small>Instagram</small>@ed_717</span></a>
<a href="mailto:edkhachatryan.aghvani@gmail.com">${ico.mail}<span><small>Էլ. փոստ</small>edkhachatryan.aghvani@gmail.com</span></a>
</div>
<button class="abx__go" type="button" data-abx-close>Դիտել կայքը →</button>
</div></div></dialog>
<button class="abfab" type="button" data-abx-open><i></i>Կայքի հեղինակը</button>`;
function init(){
 const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 if(!document.querySelector('link[href*="Noto+Sans+Armenian"]')){const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Noto+Sans+Armenian:wght@400;500;600&family=Noto+Serif+Armenian:wght@500&display=swap';document.head.appendChild(l)}
 document.body.insertAdjacentHTML('beforeend',html);
 const d=document.getElementById('abx');if(!d.showModal)return;
 const open=()=>{if(!d.open)d.showModal()};
 document.querySelectorAll('[data-abx-open]').forEach(b=>b.addEventListener('click',open));
 d.querySelectorAll('[data-abx-close]').forEach(b=>b.addEventListener('click',()=>d.close()));
 d.addEventListener('click',e=>{if(e.target===d)d.close()});
 let seen=false;try{seen=sessionStorage.getItem('abx-seen')==='1';sessionStorage.setItem('abx-seen','1')}catch(e){}
 if(location.hash==='#about')open();else if(!seen&&!navigator.webdriver)setTimeout(open,1200);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

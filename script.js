
const btn=document.querySelector(".menu-toggle"),nav=document.querySelector("nav");
btn?.addEventListener("click",()=>{const o=nav.classList.toggle("open");btn.setAttribute("aria-expanded",o?"true":"false")});
document.querySelectorAll("nav a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
const money=n=>Number(n).toLocaleString("zh-TW");
const esc=x=>String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

function renderMenu(rows){
 const box=document.querySelector("#dynamic-menu"),st=document.querySelector("#menu-status"); if(!box)return;
 const live=rows.filter(r=>Array.isArray(r)&&r[3]==="上架").sort((a,b)=>(+a[4]||999)-(+b[4]||999)),g=Object.create(null);
 live.forEach(r=>(g[r[0]]??=[]).push(r));
 box.innerHTML=Object.entries(g).map(([c,it])=>`<article class="menu-group"><h3>${esc(c)}</h3><ul>${it.map(r=>`<li><span>${esc(r[1])}${r[5]?` <i class="tag">${esc(r[5])}</i>`:""}</span><b>${c==="加購"?"+":""}${money(r[2])}</b></li>`).join("")}</ul></article>`).join("");
 st?.classList.add("hidden");
}
function renderFranchise(rows){
 const box=document.querySelector("#franchise-grid"),st=document.querySelector("#franchise-status"); if(!box)return;
 const live=rows.filter(r=>Array.isArray(r)&&r[5]==="顯示").sort((a,b)=>(+a[6]||999)-(+b[6]||999));
 box.innerHTML=live.map(r=>`<article class="plan"><span class="eyebrow">${esc(r[0])}</span><div class="plan-price">${+r[1]===0?"0 元":"NT$ "+money(r[1])}</div><div class="plan-meta"><span>${esc(r[2])}</span><span>${esc(r[3])}</span></div><p>${esc(r[4]||"")}</p></article>`).join("");
 st?.classList.add("hidden");
}
async function loadData(){
 let d=window.SAVAGE_FALLBACK,u=window.SAVAGE_CONFIG?.apiUrl;
 if(u){try{const r=await fetch(u,{cache:"no-store"});if(!r.ok)throw new Error(r.status);const next=await r.json();if(!next||!Array.isArray(next.menu)||!Array.isArray(next.franchise))throw new Error("資料格式錯誤");d=next}catch(e){console.warn("後台暫時無法讀取，改用備援資料",e)}}
 renderMenu(Array.isArray(d?.menu)?d.menu:[]);renderFranchise(Array.isArray(d?.franchise)?d.franchise:[]);
}
function mountMobileActions(){
 if(document.querySelector(".mobile-actions"))return;
 const bar=document.createElement("div");
 bar.className="mobile-actions";bar.setAttribute("aria-label","快速聯絡");
 bar.innerHTML='<a class="order" href="https://lin.ee/rSnsTqy" target="_blank" rel="noopener">LINE 點餐</a><a class="call" href="tel:+886422070520">立即打電話</a>';
 document.body.appendChild(bar);
}
loadData();
mountMobileActions();

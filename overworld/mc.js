// The Moving Castle, animated like a jellyfish: the dome pulses, the cable legs trail and sway.
// Usage: makeCastle(element, "path/to/assets/castle/")  — the element sets the width.
(function(){
const N=7;
const css=`
.mc{position:relative;width:100%;pointer-events:auto}
.mc .mc-body{animation:mc-bob 3.4s ease-in-out infinite;will-change:transform}
.mc .mc-head{display:block;width:100%;position:relative;z-index:2;transform-origin:50% 92%;animation:mc-pulse 3.4s ease-in-out infinite}
.mc .mc-legs{position:relative;width:100%;aspect-ratio:360/571;margin-top:-1.6%;transform-origin:50% 0;animation:mc-trail 3.4s ease-in-out infinite}
.mc .mc-legs>span{position:absolute;inset:0;transform-origin:50% 0;animation:mc-sway 2.6s ease-in-out infinite;animation-delay:calc(var(--i) * -0.37s)}
.mc .mc-legs>span>img{position:absolute;inset:0;width:100%;height:100%;display:block}
@keyframes mc-bob{0%,100%{transform:translateY(0)}45%{transform:translateY(-7%)}}
@keyframes mc-pulse{0%,100%{transform:scale(1,1)}30%{transform:scale(1.05,.93)}55%{transform:scale(.98,1.03)}}
@keyframes mc-trail{0%,100%{transform:scale(1,1)}30%{transform:scale(.9,1.04)}60%{transform:scale(1.04,.95)}}
@keyframes mc-sway{0%,100%{transform:skewX(5deg) rotate(-1.2deg)}50%{transform:skewX(-5deg) rotate(1.2deg)}}
.mc.rest .mc-body,.mc.rest .mc-head,.mc.rest .mc-legs{animation-duration:5.5s}
@media (prefers-reduced-motion:reduce){.mc *{animation:none!important}}`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
window.makeCastle=function(el,base){
 const w=100/N;let strips="";
 for(let i=0;i<N;i++){const l=Math.max(0,i*w-.6),r=Math.max(0,100-(i+1)*w-.6);
  strips+=`<span style="--i:${i};clip-path:inset(0 ${r}% 0 ${l}%)"><img src="${base}mc-legs.png" alt=""></span>`;}
 el.classList.add("mc");
 el.innerHTML=`<div class="mc-body"><img class="mc-head" src="${base}mc-head.png" alt="The Moving Castle"><div class="mc-legs">${strips}</div></div>`;
 return el;};
})();

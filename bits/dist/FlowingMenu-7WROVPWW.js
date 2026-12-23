"use client";import{a as m1,b as f1}from"./chunk-JTWBZBNQ.js";import{c as Y}from"./chunk-3RNHDNP5.js";var d=Y(f1(),1);var U=Y(f1(),1),o2={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none"},$=(0,U.forwardRef)(({color:h="currentColor",size:g=24,strokeWidth:H,absoluteStrokeWidth:o1=!1,className:r1="",altIcon:q,showAlt:e1=!1,icon:E,primaryColor:w,secondaryColor:S,disableSecondaryOpacity:t1=!1,...n1},O)=>{let B=H!==void 0?o1?Number(H)*24/Number(g):H:void 0,G=B!==void 0?{strokeWidth:B,stroke:"currentColor"}:{},C1={ref:O,...o2,width:g,height:g,color:w||h,className:r1,...G,...n1},s1=[...e1&&q?q:E].sort(([,T],[,y])=>{let V=T.opacity!==void 0;return y.opacity!==void 0?1:V?-1:0}).map(([T,y])=>{let V=y.opacity!==void 0,N=V&&!t1?y.opacity:void 0,k1=S?{...y.stroke!==void 0?{stroke:V?S:w||h}:{fill:V?S:w||h}}:{};return(0,U.createElement)(T,{...y,...G,...k1,opacity:N,key:y.key})});return(0,U.createElement)("svg",C1,s1)});$.displayName="HugeiconsIcon";var A1=[["path",{d:"M9 6.65032C9 6.65032 15.9383 6.10759 16.9154 7.08463C17.8924 8.06167 17.3496 15 17.3496 15M16.5 7.5L6.5 17.5",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.5",key:"0"}]];var w1=document.createElement("style");w1.textContent=`.flowing-menu {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.flowing-menu__list {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  margin: 0;
  padding: 0;
  list-style: none;
}

.flowing-menu__item {
  position: relative;
  flex: 1 1 0;
  min-height: 56px;
  overflow: hidden;
  container-type: size;
}

.flowing-menu__divider {
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  height: 1px;
  background: var(--flowing-menu-border, rgba(255, 255, 255, 0.14));
  transform-origin: left center;
  pointer-events: none;
}

.flowing-menu__link {
  position: relative;
  box-sizing: border-box;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 16px;
  width: 100%;
  height: 100%;
  padding: 0 clamp(16px, 4cqw, 40px);
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
  text-decoration: none;
  outline: none;
  cursor: pointer;
  transition: opacity 0.45s ease;
  -webkit-tap-highlight-color: transparent;
}

.flowing-menu[data-align='left'] .flowing-menu__link {
  grid-template-columns: auto 1fr auto;
}

.flowing-menu__item[data-dimmed] .flowing-menu__link {
  opacity: 0.32;
}

.flowing-menu__link:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: -4px;
}

.flowing-menu__index {
  justify-self: start;
  min-width: 1.6em;
  font-size: clamp(11px, 12cqh, 15px);
  font-variant-numeric: tabular-nums;
  opacity: 0.5;
}

.flowing-menu__label {
  display: flex;
  align-items: center;
  gap: 0.28em;
  justify-self: center;
  overflow: hidden;
  padding: 0.06em 0;
  font-size: clamp(16px, 40cqh, 140px);
  font-weight: 500;
  line-height: 1.1;
  letter-spacing: -0.035em;
  white-space: nowrap;
}

.flowing-menu[data-align='left'] .flowing-menu__label {
  justify-self: start;
}

.flowing-menu__label-text {
  display: block;
}

.flowing-menu__dot {
  display: block;
  width: 0.2em;
  height: 0.2em;
  flex-shrink: 0;
  border-radius: 999px;
  background: currentColor;
}

.flowing-menu__end {
  display: flex;
  align-items: center;
  justify-self: end;
  gap: 14px;
}

.flowing-menu__meta {
  font-size: clamp(11px, 12cqh, 15px);
  font-variant-numeric: tabular-nums;
  opacity: 0.5;
}

.flowing-menu__arrow {
  display: grid;
  place-items: center;
  opacity: 0.55;
}

.flowing-menu__band {
  position: absolute;
  inset: 0;
  z-index: 1;
  overflow: hidden;
  visibility: hidden;
  pointer-events: none;
  clip-path: inset(50% 0 50% 0);
}

.flowing-menu__track {
  display: flex;
  align-items: center;
  width: max-content;
  height: 100%;
  will-change: transform;
}

.flowing-menu__part {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  height: 100%;
}

.flowing-menu__part-text {
  padding: 0 0.4em;
  font-size: clamp(14px, calc(38cqh * var(--flowing-menu-band, 1)), 130px);
  font-weight: 400;
  line-height: 1.1;
  letter-spacing: -0.025em;
  white-space: nowrap;
}

.flowing-menu__image {
  display: block;
  flex-shrink: 0;
  height: calc(56cqh * var(--flowing-menu-band, 1));
  aspect-ratio: 2.2 / 1;
  margin: 0 calc(3.5cqh * var(--flowing-menu-band, 1));
  border-radius: 999px;
  background-position: center;
  background-size: cover;
}

.flowing-menu[data-shape='rounded'] .flowing-menu__image {
  aspect-ratio: 3 / 2;
  border-radius: calc(10cqh * var(--flowing-menu-band, 1));
}

.flowing-menu[data-shape='circle'] .flowing-menu__image {
  aspect-ratio: 1;
  border-radius: 999px;
}

.flowing-menu__float {
  position: absolute;
  inset: 0;
  z-index: 1;
  overflow: hidden;
  visibility: hidden;
  pointer-events: none;
  clip-path: inset(50% 0 50% 0);
}

.flowing-menu__float-layer {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 25%;
  container-type: size;
  will-change: transform, opacity;
}
`;document.head.append(w1);var i=Y(m1(),1),r2="flowing-menu",e2="flowing-menu__list",t2="flowing-menu__item",n2="flowing-menu__divider",B1="flowing-menu__link",C2="flowing-menu__index",s2="flowing-menu__label",k2="flowing-menu__label-text",i2="flowing-menu__dot",d2="flowing-menu__end",c2="flowing-menu__meta",u2="flowing-menu__arrow",a2="flowing-menu__band",T1="flowing-menu__track",P1="flowing-menu__part",R1="flowing-menu__part-text",D1="flowing-menu__image",L2="flowing-menu__float",h2="flowing-menu__float-layer",p2=["left","right","alternate"],M2=["pill","rounded","circle"],b1="cubic-bezier(0.2, 0.9, 0.2, 1)",M1=typeof window>"u"?d.useEffect:d.useLayoutEffect,A=(h,g,H)=>Math.min(H,Math.max(g,h)),x1=()=>typeof window<"u"&&(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1);function l2({items:h=[],speed:g=60,direction:H="left",followCursor:o1=.4,duration:r1=.5,stretch:q=.6,magnet:e1=.25,bandInset:E=0,bandRadius:w=0,carryContent:S=!1,textColor:t1="#ffffff",bgColor:n1="#120F17",marqueeBgColor:O="#ffffff",marqueeTextColor:B="#120F17",borderColor:G="rgba(255, 255, 255, 0.14)",dividers:C1=!0,dimInactive:l1=!1,align:s1="center",showIndex:T=!1,showArrow:y=!1,imageShape:V="pill",intro:N=!0,activeIndex:k1,onItemClick:v1,ariaLabel:U1="Menu",className:q1="",style:E1}){let z=(0,d.useRef)(null),Z=(0,d.useRef)(null),a=(0,d.useRef)([]),P=(0,d.useRef)([]),p=(0,d.useRef)([]),W=(0,d.useRef)({top:0,bottom:0,vTop:0,vBottom:0,toTop:0,toBottom:0,lead:1,shown:!1,index:-1,rest:0}),i1=(0,d.useRef)({x:0,y:null,t:0,vx:0}),R=(0,d.useRef)({raf:0,last:0,timers:[],touched:!1}),[y1,O1]=(0,d.useState)([]),K=(0,d.useRef)(null),W1=(0,d.useRef)([]),j1=(0,d.useRef)([]),d1=(0,d.useRef)({current:0,p:1,dir:1,slots:[-1,-1],fromOpacity:0,fromOffset:0}),[c1,G1]=(0,d.useState)([-1,-1]),I1={speed:Math.max(0,g),direction:p2.includes(H)?H:"left",followCursor:A(o1,0,1),duration:Math.max(.1,r1),stretch:A(q,0,1),magnet:A(e1,0,1),bandInset:Math.max(0,E),bandRadius:Math.max(0,w),carryContent:S,dimInactive:l1,onItemClick:v1},F=(0,d.useRef)(I1);F.current=I1;let u1=r=>(P.current[r]||(P.current[r]={x:0,part:0,spin:0,covered:!1}),P.current[r]),X=r=>Math.min(F.current.bandInset,Math.max(0,r/2-2)),H1=()=>{let r=W.current,e=F.current.dimInactive&&r.index>=0;a.current.forEach((t,o)=>{t?.item&&(o===r.index?t.item.setAttribute("data-current",""):t.item.removeAttribute("data-current"),e&&o!==r.index?t.item.setAttribute("data-dimmed",""):t.item.removeAttribute("data-dimmed"))})},N1=()=>p.current.find(Boolean)?.height??0,z1=()=>{let r=W.current,e=F.current,t=d1.current,o=K.current,C=Z.current;if(!o||!C)return;if(!r.shown||r.bottom-r.top<.25){o.style.visibility="hidden";return}let n=N1(),c=Math.min(e.bandInset,Math.max(0,n/2-2)),k=Math.min(e.bandRadius,(r.bottom-r.top)/2,Math.max(0,C.clientWidth/2-c));o.style.visibility="visible",o.style.clipPath=`inset(${r.top.toFixed(2)}px ${c}px ${(C.clientHeight-r.bottom).toFixed(2)}px ${c}px round ${k.toFixed(2)}px)`;let u=(r.top+r.bottom)/2,L=1-Math.pow(1-t.p,3),s=n*.8*t.dir;[0,1].forEach(j=>{let M=W1.current[j],l=t.slots[j];if(!M)return;let I=j===t.current,b=l>=0&&(I||t.p<1);if(M.style.visibility=b?"visible":"hidden",!b)return;let J=I?(1-L)*s:t.fromOffset-L*s,x=I?L:t.fromOpacity*(1-L);M.style.height=`${n}px`,M.style.opacity=x.toFixed(3),M.style.transform=`translate3d(0, ${(u-n/2+J).toFixed(2)}px, 0)`;let f=u1(l);f.covered=!0;let v=j1.current[j];v&&(v.style.transform=`translate3d(${f.x.toFixed(2)}px, 0, 0)`)})},a1=()=>{let r=W.current,e=F.current,t=Math.max(0,r.bottom-r.top);a.current.forEach((o,C)=>{let n=p.current[C];if(!o?.band||!n)return;let c=u1(C);c.covered=!1;let k=Math.max(r.top,n.top),u=Math.min(r.bottom,n.top+n.height);if(e.carryContent||!r.shown||u-k<.25)o.band.style.visibility="hidden";else{let L=Math.min(e.bandInset,Math.max(0,n.height/2-2)),s=Math.min(e.bandRadius,t/2,Math.max(0,(o.item?.clientWidth??0)/2-L));o.band.style.visibility="visible",o.band.style.clipPath=`inset(${(r.top-n.top).toFixed(2)}px ${L}px ${(n.top+n.height-r.bottom).toFixed(2)}px ${L}px round ${s.toFixed(2)}px)`,c.covered=(u-k)/n.height>.04}o.track&&(o.track.style.transform=`translate3d(${c.x.toFixed(2)}px, 0, 0)`)}),e.carryContent?z1():K.current&&(K.current.style.visibility="hidden")},V1=r=>{let e=R.current;e.raf=0;let t=F.current,o=W.current,C=i1.current,n=x1(),c=A((r-e.last)/1e3,0,1/20);e.last=r;let k=!1;if(o.shown){let s=o.index>=0?p.current[o.index]:null;if(s){let l=X(s.height),I=C.y===null||n?0:A((C.y-(s.top+s.height/2))*t.magnet,-s.height*.3,s.height*.3);o.toTop=s.top+l+I,o.toBottom=s.top+s.height-l+I}else o.index<0&&(o.toTop=o.toBottom=o.rest);let j=(o.toTop+o.toBottom)/2-(o.top+o.bottom)/2;if(Math.abs(j)>2&&(o.lead=j>0?1:-1),n)o.top=o.toTop,o.bottom=o.toBottom,o.vTop=o.vBottom=0;else{let l=Math.PI*2/t.duration,I=l*(1+1.1*t.stretch),b=l*(1-.4*t.stretch),J=1-.3*t.stretch,x=o.lead>0?b:I,f=o.lead>0?I:b,v=Math.max(1,Math.ceil(c/(1/240))),_=c/v;for(let S1=0;S1<v;S1++)if(o.vTop+=(-x*x*(o.top-o.toTop)-2*J*x*o.vTop)*_,o.vBottom+=(-f*f*(o.bottom-o.toBottom)-2*J*f*o.vBottom)*_,o.top+=o.vTop*_,o.bottom+=o.vBottom*_,o.bottom<o.top){let Y1=(o.top+o.bottom)/2,$1=(o.vTop+o.vBottom)/2;o.top=o.bottom=Y1,o.vTop=o.vBottom=$1}}Math.abs(o.top-o.toTop)<.1&&Math.abs(o.bottom-o.toBottom)<.1&&Math.abs(o.vTop)<2&&Math.abs(o.vBottom)<2?(o.top=o.toTop,o.bottom=o.toBottom,o.vTop=o.vBottom=0,o.index<0&&o.bottom-o.top<.5&&(o.shown=!1)):k=!0}let u=d1.current;u.p<1&&(u.p=n?1:Math.min(1,u.p+c/(t.duration*.8)),k=!0),C.vx*=Math.exp(-c/.3);let L=A(C.vx*t.followCursor*.55,-1600,1600);P.current.forEach((s,j)=>{if(!s)return;let M=s.covered?1:0;if(s.spin+=(M-s.spin)*(1-Math.exp(-c/.35)),Math.abs(M-s.spin)<.002&&(s.spin=M),!s.covered&&s.spin===0||(k=!0,s.part<=0||n))return;let l=t.direction==="alternate"?j%2?1:-1:t.direction==="right"?1:-1;s.x+=(l*t.speed+L)*s.spin*c,s.x=(s.x%s.part+s.part)%s.part-s.part}),a1(),k&&(e.raf=requestAnimationFrame(V1))},Q=()=>{let r=R.current;r.raf||typeof window>"u"||(r.last=performance.now(),r.raf=requestAnimationFrame(V1))},D=(r,e)=>{let t=p.current[r];if(!t)return;let o=W.current,C=X(t.height),n=t.top+C,c=t.top+t.height-C,k=d1.current,u=k.slots[k.current];if(F.current.carryContent&&u!==r){if(!o.shown||u<0)k.slots[k.current]=r,k.p=1;else{let s=1-Math.pow(1-k.p,3);k.fromOpacity=s,k.fromOffset=(1-s)*t.height*.8*k.dir,k.dir=r>u?1:-1,k.current=1-k.current,k.slots[k.current]=r,k.p=0}G1([...k.slots])}if(!o.shown){let s=e==="bottom"?c:e==="center"?(n+c)/2:n;o.top=o.bottom=s,o.vTop=o.vBottom=0,o.shown=!0}let L=(n+c)/2-(o.top+o.bottom)/2;Math.abs(L)>.5?o.lead=L>0?1:-1:o.lead=e==="bottom"?-1:1,o.toTop=n,o.toBottom=c,o.index=r,H1(),Q()},m=r=>{let e=W.current;if(!e.shown)return;let t=r==="top"?e.toTop:r==="bottom"?e.toBottom:(e.toTop+e.toBottom)/2;e.lead=r==="top"?-1:1,e.rest=t,e.toTop=e.toBottom=t,e.index=-1,i1.current.y=null,H1(),Q()},K1=r=>{let e=Z.current;if(!e)return-1;let t=r-e.getBoundingClientRect().top;return p.current.findIndex(o=>o&&t>=o.top&&t<o.top+o.height)},L1=(r,e)=>{let t=Z.current,o=p.current[e];return!t||!o||r-t.getBoundingClientRect().top-o.top<o.height/2?"top":"bottom"},h1=()=>{let r=R.current;r.touched=!0,r.timers.forEach(clearTimeout),r.timers=[]},Z1=()=>{let r=Z.current;if(p.current=a.current.map(o=>o?.item?{top:o.item.offsetTop,height:o.item.offsetHeight}:null),r&&p.current[0]){let o=p.current[0].height,C=X(o);z.current?.style.setProperty("--flowing-menu-band",String(o?(o-C*2)/o:1))}let e=a.current.map((o,C)=>{let n=u1(C),k=o?.track?.firstElementChild?.getBoundingClientRect().width??0,u=o?.item?.getBoundingClientRect().width??0;return k>0&&(n.part=k,n.x=(n.x%k+k)%k-k),k>0?Math.max(2,Math.ceil(u/k)+1):3});O1(o=>o.length===e.length&&o.every((C,n)=>C===e[n])?o:e);let t=W.current;if(t.shown&&t.index>=0){let o=p.current[t.index];if(o){let C=X(o.height);t.toTop=o.top+C,t.toBottom=o.top+o.height-C}}a1(),Q()},p1=(0,d.useRef)(Z1);p1.current=Z1,M1(()=>{p1.current();let r=z.current;if(!r||typeof ResizeObserver>"u")return;let e=new ResizeObserver(()=>p1.current());return e.observe(r),a.current.forEach(t=>{let o=t?.track?.firstElementChild;o&&e.observe(o)}),()=>e.disconnect()},[h,E]),M1(()=>{a.current.length=h.length,P.current.length=h.length,a1()});let F1=(0,d.useRef)(D);F1.current=D;let g1=(0,d.useRef)(m);g1.current=m,M1(()=>{if(!N||x1())return;let r=z.current;if(!r)return;r.querySelectorAll("[data-intro-line]").forEach((C,n)=>{C.animate([{transform:"translateY(110%)"},{transform:"none"}],{duration:900,delay:n*70,easing:b1,fill:"backwards"})}),r.querySelectorAll("[data-intro-fade]").forEach((C,n)=>{C.animate([{opacity:0},{opacity:1}],{duration:700,delay:200+n*40,easing:"ease",fill:"backwards"})}),r.querySelectorAll("[data-intro-rule]").forEach((C,n)=>{C.animate([{transform:"scaleX(0)"},{transform:"none"}],{duration:1100,delay:n*70,easing:b1,fill:"backwards"})});let e=R.current,t=a.current.filter(Boolean).length,o=650+t*70;for(let C=0;C<t;C++)e.timers.push(setTimeout(()=>{e.touched||F1.current(C,"top")},o+C*170));return e.timers.push(setTimeout(()=>{e.touched||g1.current("bottom")},o+t*170+120)),()=>{e.timers.forEach(clearTimeout),e.timers=[]}},[]),(0,d.useEffect)(()=>{let r=R.current;return()=>cancelAnimationFrame(r.raf)},[]);let X1=r=>{if(r.pointerType==="touch")return;h1();let e=i1.current,t=performance.now(),o=(t-e.t)/1e3;if(o>0&&o<.1){let c=(r.clientX-e.x)/o;e.vx+=(c-e.vx)*(1-Math.exp(-o/.08))}e.x=r.clientX,e.t=t;let C=Z.current;C&&(e.y=r.clientY-C.getBoundingClientRect().top);let n=K1(r.clientY);n>=0&&n!==W.current.index?D(n,L1(r.clientY,n)):Q()},Q1=r=>{if(r.pointerType==="touch")return;let e=Z.current,t=W.current;if(!e||t.index<0)return;let o=e.getBoundingClientRect();r.clientY<=o.top?m("top"):r.clientY>=o.bottom?m("bottom"):m(L1(r.clientY,t.index))},J1=(r,e)=>({onPointerDown:t=>{t.pointerType==="touch"&&(h1(),D(e,L1(t.clientY,e)))},onFocus:t=>{t.currentTarget.matches(":focus-visible")&&(h1(),D(e,"top"))},onBlur:t=>{let o=t.relatedTarget;o&&Z.current?.contains(o)||m("bottom")},onClick:t=>F.current.onItemClick?.(r,e,t)}),_1=M2.includes(V)?V:"pill";return(0,i.jsxs)("nav",{ref:z,className:[r2,q1].filter(Boolean).join(" "),style:{backgroundColor:n1,color:t1,"--flowing-menu-border":G,...E1},"aria-label":U1,"data-align":s1==="left"?"left":"center","data-shape":_1,children:[(0,i.jsx)("ul",{ref:Z,className:e2,onPointerMove:X1,onPointerLeave:Q1,children:h.map((r,e)=>{let t=e===k1,o=J1(r,e),C=(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)("span",{className:C2,"data-intro-fade":"","aria-hidden":"true",children:T?String(e+1).padStart(2,"0"):null}),(0,i.jsxs)("span",{className:s2,children:[(0,i.jsx)("span",{className:k2,"data-intro-line":"",children:r.text}),t&&(0,i.jsx)("span",{className:i2,"aria-hidden":"true"})]}),(0,i.jsxs)("span",{className:d2,"data-intro-fade":"","aria-hidden":"true",children:[r.meta?(0,i.jsx)("span",{className:c2,children:r.meta}):null,y?(0,i.jsx)("span",{className:u2,children:(0,i.jsx)($,{icon:A1,size:22,strokeWidth:1.75})}):null]})]});return(0,i.jsxs)("li",{ref:n=>{a.current[e]={...a.current[e],item:n}},className:t2,children:[C1&&e>0&&(0,i.jsx)("span",{className:n2,"data-intro-rule":"","aria-hidden":"true"}),r.link?(0,i.jsx)("a",{className:B1,href:r.link,"aria-current":t?"page":void 0,...o,children:C}):(0,i.jsx)("button",{type:"button",className:B1,"aria-current":t?"page":void 0,...o,children:C}),(0,i.jsx)("div",{className:a2,"aria-hidden":"true",style:{backgroundColor:O,color:B},ref:n=>{a.current[e]={...a.current[e],band:n}},children:(0,i.jsx)("div",{className:T1,ref:n=>{a.current[e]={...a.current[e],track:n}},children:Array.from({length:y1[e]??3},(n,c)=>(0,i.jsxs)("div",{className:P1,children:[(0,i.jsx)("span",{className:R1,children:r.marquee??r.text}),r.image&&(0,i.jsx)("span",{className:D1,style:{backgroundImage:`url(${r.image})`}})]},c))})})]},`${r.text}-${e}`)})}),S&&(0,i.jsx)("div",{className:L2,"aria-hidden":"true",ref:K,style:{backgroundColor:O,color:B},children:[0,1].map(r=>{let e=c1[r]>=0?h[c1[r]]:null;return(0,i.jsx)("div",{className:h2,ref:t=>{W1.current[r]=t},children:(0,i.jsx)("div",{className:T1,ref:t=>{j1.current[r]=t},children:e&&Array.from({length:y1[c1[r]]??3},(t,o)=>(0,i.jsxs)("div",{className:P1,children:[(0,i.jsx)("span",{className:R1,children:e.marquee??e.text}),e.image&&(0,i.jsx)("span",{className:D1,style:{backgroundImage:`url(${e.image})`}})]},o))})},r)})})]})}var F2=l2;export{F2 as default};

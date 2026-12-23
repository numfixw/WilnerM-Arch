"use client";import{a as re,b as he}from"./chunk-JTWBZBNQ.js";import{c as H}from"./chunk-3RNHDNP5.js";var g=H(he(),1);var ie=document.createElement("style");ie.textContent=`.spotlight-card {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  padding: 2rem;
  border-radius: 1.5rem;
  background-color: var(--spotlight-card-surface);
  box-shadow: var(--spotlight-card-shadow);
}

.spotlight-card__light,
.spotlight-card__grain,
.spotlight-card__border,
.spotlight-card__edge {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
}

.spotlight-card__light,
.spotlight-card__grain {
  z-index: -1;
  opacity: 0;
}

.spotlight-card__grain {
  background-size: 160px 160px;
  mix-blend-mode: overlay;
}

.spotlight-card__border,
.spotlight-card__edge {
  z-index: 1;
  padding: 1px;
  -webkit-mask:
    linear-gradient(#000 0 0) content-box,
    linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask:
    linear-gradient(#000 0 0) content-box exclude,
    linear-gradient(#000 0 0);
}

.spotlight-card__border {
  background: var(--spotlight-card-border);
}

.spotlight-card__edge {
  opacity: 0;
}
`;document.head.append(ie);var m=H(re(),1),oe={dark:{surface:"#111111",border:"rgba(255, 255, 255, 0.08)",shadow:"0 24px 48px -24px rgba(0, 0, 0, 0.6)",light:"#ffffff",fill:1,edge:1},light:{surface:"#ffffff",border:"rgba(24, 24, 27, 0.1)",shadow:"0 1px 2px rgba(24, 24, 27, 0.04), 0 18px 40px -20px rgba(24, 24, 27, 0.16)",light:"#18181b",fill:.28,edge:.7}},ue=["circle","beam"],me=`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,F=(E,x,b)=>Math.min(b,Math.max(x,E)),se=(E,x)=>{let b=F(x,0,1),v=(1-b)**1.5*.85,$=(h,u)=>`color-mix(in srgb, ${E} ${(h*100).toFixed(2)}%, transparent) ${(u*100).toFixed(2)}%`,C=[$(1,0)];for(let h=0;h<=14;h++){let u=v+(1-v)*h/14,f=(u-v)/(1-v),R=1-f*f*(3-2*f),T=Math.exp(-4.6*f*f)*(1-f**6);C.push($(R+(T-R)*b,u))}return C.join(", ")},xe=({children:E,className:x="",style:b,spotlightColor:v,intensity:$=.15,spotlightSize:C=240,softness:h=.7,shape:u="circle",borderGlow:f=.6,proximity:R=80,smoothing:T=.3,ambient:ae=!1,flare:ce=!0,grain:le=0,theme:de="dark",...pe})=>{let X=(0,g.useRef)(null),Y=(0,g.useRef)(null),D=(0,g.useRef)(null),P=(0,g.useRef)(null),N=(0,g.useRef)(null),w=oe[de]??oe.dark,U=v??w.light,j={shape:ue.includes(u)?u:"circle",fill:se(U,h),edge:se(U,1),size:Math.max(20,C),intensity:F($,0,1)*w.fill,borderGlow:F(f,0,1)*w.edge,proximity:Math.max(0,R),smoothing:F(T,0,1),ambient:ae,flare:ce,grain:F(le,0,1)},O=(0,g.useRef)(j);return O.current=j,(0,g.useEffect)(()=>{N.current?.()}),(0,g.useEffect)(()=>{let s=X.current,A=Y.current,S=D.current,q=P.current;if(!s||!A||!S||!q)return;let _=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,e={x:0,y:0,presence:0,flare:0,time:Math.random()*60,pressed:!1,visible:!0},a={x:0,y:0,active:!1},y={light:"",edge:"",noise:""},M=null,k=0,z=0,B=!0,G=(t,n,d,o,r)=>{if(t.shape==="beam"){let i=Math.max(n*.6,o+n*.55);return`radial-gradient(${(n*.55).toFixed(1)}px ${i.toFixed(1)}px at ${d.toFixed(1)}px 0px, ${r})`}return`radial-gradient(circle ${n.toFixed(1)}px at ${d.toFixed(1)}px ${o.toFixed(1)}px, ${r})`},ge=t=>{let n=t.size*(1+.2*e.flare),d=1+.7*e.flare,o=G(t,n,e.x,e.y,t.fill),r=G(t,n*.6,e.x,t.shape==="beam"?0:e.y,t.edge);o!==y.light&&(y.light=o,A.style.background=o),r!==y.edge&&(y.edge=r,q.style.background=r),A.style.opacity=String(Math.min(1,e.presence*t.intensity*d)),q.style.opacity=String(Math.min(1,e.presence*t.borderGlow*d));let i=t.grain>0?G(t,n,e.x,e.y,"#000 0%, transparent 100%"):"none";i!==y.noise&&(y.noise=i,S.style.webkitMaskImage=i,S.style.maskImage=i),S.style.opacity=String(e.presence*t.grain)},J=t=>{if(k=0,!B)return;let n=O.current,d=Math.min(.05,Math.max(.001,(t-z)/1e3));z=t;let o=s.getBoundingClientRect(),r=e.x,i=e.y,c=0;if(M&&s.contains(M)){let p=M.getBoundingClientRect();r=p.left+p.width/2-o.left,i=p.top+p.height/2-o.top,c=1}else if(a.active){r=a.x-o.left,i=a.y-o.top;let p=Math.hypot(Math.max(0,-r,r-o.width),Math.max(0,-i,i-o.height));p===0?c=1:n.proximity>0&&(c=Math.max(0,1-p/n.proximity)**2)}if(c<.6&&n.ambient&&e.visible){_||(e.time+=d);let p=.6-c;r+=(o.width*(.5+.34*Math.sin(e.time*.43))-r)*(p/.6),i+=(o.height*(.5+.3*Math.sin(e.time*.61+1.3))-i)*(p/.6),c=.6}e.presence<.02&&c>0&&!n.ambient&&(e.x=r,e.y=i);let ne=_||n.smoothing===0?1:1-Math.exp(-d/(.015+n.smoothing*.22));e.x+=(r-e.x)*ne,e.y+=(i-e.y)*ne;let fe=_?1:1-Math.exp(-d/(c>e.presence?.1:.32));e.presence+=(c-e.presence)*fe,Math.abs(c-e.presence)<.002&&(e.presence=c);let L=e.pressed&&n.flare&&!_?1:0;e.flare+=(L-e.flare)*(1-Math.exp(-d/(L?.05:.28))),Math.abs(L-e.flare)<.002&&(e.flare=L),ge(n),(!(!(Math.abs(r-e.x)>.1||Math.abs(i-e.y)>.1)&&e.presence===c&&e.flare===L)||n.ambient&&e.visible&&!_)&&(k=requestAnimationFrame(J))},l=()=>{k||!B||(z=performance.now(),k=requestAnimationFrame(J))};N.current=l;let K=t=>{a.x=t.clientX,a.y=t.clientY,a.active=!0,(e.presence>0||O.current.proximity>0||s.contains(t.target))&&l()},Q=t=>{t.relatedTarget||(a.active=!1,l())},V=t=>{a.x=t.clientX,a.y=t.clientY,a.active=!0,e.pressed=!0,l()},I=t=>{t.pointerType!=="mouse"&&(a.active=!1),!(!e.pressed&&t.pointerType==="mouse")&&(e.pressed=!1,l())},W=t=>{!(t.target instanceof Element)||!t.target.matches(":focus-visible")||(M=t.target,l())},Z=t=>{s.contains(t.relatedTarget)||(M=null,l())},ee=()=>{(a.active||e.presence>0)&&l()},te=new IntersectionObserver(t=>{e.visible=t.some(n=>n.isIntersecting),e.visible&&l()});return te.observe(s),window.addEventListener("pointermove",K),window.addEventListener("pointerup",I),window.addEventListener("pointercancel",I),window.addEventListener("scroll",ee,{capture:!0,passive:!0}),document.addEventListener("pointerout",Q),s.addEventListener("pointerdown",V),s.addEventListener("focusin",W),s.addEventListener("focusout",Z),l(),()=>{B=!1,cancelAnimationFrame(k),te.disconnect(),window.removeEventListener("pointermove",K),window.removeEventListener("pointerup",I),window.removeEventListener("pointercancel",I),window.removeEventListener("scroll",ee,{capture:!0}),document.removeEventListener("pointerout",Q),s.removeEventListener("pointerdown",V),s.removeEventListener("focusin",W),s.removeEventListener("focusout",Z),N.current=null}},[]),(0,m.jsxs)("div",{ref:X,className:`spotlight-card${x?` ${x}`:""}`,style:{"--spotlight-card-surface":w.surface,"--spotlight-card-border":w.border,"--spotlight-card-shadow":w.shadow,...b},...pe,children:[(0,m.jsx)("span",{ref:Y,className:"spotlight-card__light","aria-hidden":"true"}),(0,m.jsx)("span",{ref:D,className:"spotlight-card__grain",style:{backgroundImage:me},"aria-hidden":"true"}),E,(0,m.jsx)("span",{className:"spotlight-card__border","aria-hidden":"true"}),(0,m.jsx)("span",{ref:P,className:"spotlight-card__edge","aria-hidden":"true"})]})},Ee=xe;export{Ee as default};

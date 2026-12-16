const C=window.VELTRIX_CONFIG||{},EM="veltrixtechnologies7@gmail.com";
const P=[["index","Home"],["about","About"],["services","Services"],["work","Our Work"],["contact","Contact"]],cur=document.body.dataset.p;
const bk=C.bookingUrl||"mailto:"+EM+"?subject=Book%20a%20call";
document.getElementById("hd").innerHTML='<div class="w bar"><a class="logo" href="index.html"><img src="logo.png" alt="">VELTRIX</a><button id="mb" aria-expanded="false" aria-controls="nv">Menu</button><nav id="nv">'+P.map(p=>'<a href="'+p[0]+'.html"'+(p[0]==cur?' aria-current="page"':'')+'>'+p[1]+'</a>').join("")+'<a class="btn" href="'+bk+'">Book a call</a></nav></div>';
document.getElementById("ft").innerHTML='<div class="w"><p><b>Veltrix Technologies</b> — Innovate. Automate. Scale.<br>Harare, Zimbabwe</p><p><a href="mailto:'+EM+'">'+EM+'</a> · <a href="https://wa.me/263785066092">WhatsApp 078 506 6092</a> · <a href="https://instagram.com/_veltrix__hq">Instagram @_veltrix__hq</a> · <a href="https://www.facebook.com/profile.php?id=61596503780101">Facebook: Veltrix Sterling</a></p><p>'+P.map(p=>'<a href="'+p[0]+'.html">'+p[1]+'</a>').join(" · ")+'</p><p><a href="privacy.html">Privacy notice</a></p><p>© '+new Date().getFullYear()+' Veltrix Technologies</p></div>';
const mb=document.getElementById("mb"),nv=document.getElementById("nv");
mb.onclick=()=>mb.setAttribute("aria-expanded",nv.classList.toggle("on"));
const o=document.getElementById("orbit");
if(o)addEventListener("pointermove",e=>{o.style.transform="rotate("+((e.clientX/innerWidth-.5)*40)+"deg) translateY("+((e.clientY/innerHeight-.5)*30)+"px)"});
document.querySelectorAll("[data-tabs]").forEach(g=>{const bs=[...g.querySelectorAll("[role=tab]")],ps=[...g.querySelectorAll(".pn")];
const s=b=>{bs.forEach(x=>x.setAttribute("aria-selected",x===b));ps.forEach(p=>p.hidden=p.id!==b.dataset.for)};bs.forEach(b=>b.onclick=()=>s(b));s(bs[0])});
document.querySelectorAll("[data-filter]").forEach(b=>b.onclick=()=>{document.querySelectorAll("[data-filter]").forEach(x=>x.setAttribute("aria-selected",x===b));
document.querySelectorAll(".pj").forEach(p=>p.hidden=b.dataset.filter!="all"&&p.dataset.c!=b.dataset.filter)});
const f=document.getElementById("f");
if(f){const st=[...f.querySelectorAll(".st")],pg=[...document.querySelectorAll(".prog span")],ms=document.getElementById("ms");let i=0;
const q=new URLSearchParams(location.search).get("tier");if(q){f.service.value="Website";f.tier.value=q}
const show=()=>{st.forEach((s,n)=>s.hidden=n!=i);pg.forEach((p,n)=>p.classList.toggle("on",n<=i));
if(i==2)document.getElementById("rv").innerHTML=[...new FormData(f)].filter(e=>e[1]).map(e=>"<p><b>"+e[0]+":</b> "+String(e[1]).replace(/[<>&]/g,"")+"</p>").join("")};
f.addEventListener("change",()=>{document.getElementById("tw").hidden=f.service.value!="Website"});
document.querySelectorAll("[data-n]").forEach(b=>b.onclick=()=>{const d=+b.dataset.n;
if(d>0){const bad=[...st[i].querySelectorAll("input,select,textarea")].find(x=>!x.hidden&&!x.closest("[hidden]")&&!x.checkValidity());if(bad){bad.reportValidity();return}}i+=d;show()});
f.onsubmit=async e=>{e.preventDefault();const d=Object.fromEntries(new FormData(f)),sb=f.querySelector("[type=submit]");sb.disabled=true;ms.textContent="Sending…";
try{if(C.supabaseUrl&&C.supabaseAnonKey){const r=await fetch(C.supabaseUrl+"/rest/v1/enquiries",{method:"POST",headers:{apikey:C.supabaseAnonKey,Authorization:"Bearer "+C.supabaseAnonKey,"Content-Type":"application/json",Prefer:"return=minimal"},body:JSON.stringify(d)});if(!r.ok)throw 0;ms.textContent="Thank you. Your enquiry was received."}
else if(C.formEndpoint){const r=await fetch(C.formEndpoint,{method:"POST",headers:{Accept:"application/json","Content-Type":"application/json"},body:JSON.stringify(Object.assign({_subject:"New Veltrix enquiry: "+d.service},d))});if(!r.ok)throw 0;f.innerHTML='<h2>Thank you</h2><p class="m">Your enquiry was sent. We will reply by email.</p>'}else{location.href="mailto:"+EM+"?subject="+encodeURIComponent("Enquiry: "+d.service)+"&body="+encodeURIComponent(Object.entries(d).map(x=>x.join(": ")).join("\n"));ms.textContent="Your email app should open with the enquiry filled in. It is only sent once you press Send there."}}
catch{ms.textContent="Something went wrong. Email us at "+EM+" instead."}sb.disabled=false};show()}
/* futuristic layer */
const rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
document.addEventListener("pointermove",e=>{const t=e.target.closest&&e.target.closest(".row,.pj");if(t){const r=t.getBoundingClientRect();t.style.setProperty("--x",e.clientX-r.left+"px");t.style.setProperty("--y",e.clientY-r.top+"px")}});
document.querySelectorAll(".mk").forEach(m=>{m.addEventListener("pointermove",e=>{const r=m.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;m.style.transform="perspective(600px) rotateY("+px*14+"deg) rotateX("+-py*14+"deg)"});m.addEventListener("pointerleave",()=>m.style.transform="")});
if(!rm){
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll("section h2,.row,.pj,.lt p,.cta").forEach(el=>{el.classList.add("rv");io.observe(el)});
if(matchMedia("(pointer:fine)").matches){const g=document.createElement("div");g.id="cg";document.body.append(g);addEventListener("pointermove",e=>g.style.transform="translate("+(e.clientX-200)+"px,"+(e.clientY-200)+"px)")}
const rw=document.getElementById("rw");
if(rw){const W=["Innovate.","Automate.","Scale."];let wi=0,ci=0,dl=0;(function t(){const w=W[wi];ci+=dl?-1:1;rw.textContent=w.slice(0,ci);let s=dl?40:90;if(!dl&&ci==w.length){dl=1;s=1400}else if(dl&&ci==0){dl=0;wi=(wi+1)%3;s=300}setTimeout(t,s)})()}
const cv=document.getElementById("net");
if(cv){const x=cv.getContext("2d"),m={x:-999,y:-999};let W,H,pts=[];
const rs=()=>{W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight;pts=Array.from({length:Math.min(80,Math.floor(W*H/12000))},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.5,vy:(Math.random()-.5)*.5}))};
rs();addEventListener("resize",rs);
const hr=cv.parentElement;hr.addEventListener("pointermove",e=>{const r=cv.getBoundingClientRect();m.x=e.clientX-r.left;m.y=e.clientY-r.top});hr.addEventListener("pointerleave",()=>m.x=-999);
(function f(){x.clearRect(0,0,W,H);pts.forEach((p,i)=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
const dm=Math.hypot(p.x-m.x,p.y-m.y);x.fillStyle="#c9a8ff";x.beginPath();x.arc(p.x,p.y,1.7,0,7);x.fill();
for(let j=i+1;j<pts.length;j++){const q=pts[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<120){x.strokeStyle="rgba(138,63,252,"+(1-d/120)*.6+")";x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}}
if(dm<170){x.strokeStyle="rgba(201,168,255,"+(1-dm/170)+")";x.beginPath();x.moveTo(p.x,p.y);x.lineTo(m.x,m.y);x.stroke();p.x+=(m.x-p.x)*.012;p.y+=(m.y-p.y)*.012}});requestAnimationFrame(f)})()}
}
const rg=document.querySelector(".ring");
if(rg&&!rm){const hw=rg.parentElement;hw.addEventListener("pointermove",e=>{const r=rg.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;rg.style.transform="perspective(900px) rotateY("+px*10+"deg) rotateX("+-py*10+"deg)"});hw.addEventListener("pointerleave",()=>rg.style.transform="")}

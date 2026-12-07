const C=window.VELTRIX_CONFIG||{},EM="veltrixtechnologies7@gmail.com";
const P=[["index","Home"],["about","About"],["services","Services"],["work","Our Work"],["contact","Contact"]],cur=document.body.dataset.p;
const bk=C.bookingUrl||"mailto:"+EM+"?subject=Book%20a%20call";
document.getElementById("hd").innerHTML='<div class="w bar"><a class="logo" href="index.html"><img src="logo.png" alt="">VELTRIX</a><button id="mb" aria-expanded="false" aria-controls="nv">Menu</button><nav id="nv">'+P.map(p=>'<a href="'+p[0]+'.html"'+(p[0]==cur?' aria-current="page"':'')+'>'+p[1]+'</a>').join("")+'<a class="btn" href="'+bk+'">Book a call</a></nav></div>';
document.getElementById("ft").innerHTML='<div class="w"><p><b>Veltrix Technologies</b> — Innovate. Automate. Scale.<br>Harare, Zimbabwe · <a href="mailto:'+EM+'">'+EM+'</a></p><p>'+P.map(p=>'<a href="'+p[0]+'.html">'+p[1]+'</a>').join(" · ")+'</p><p><a href="privacy.html">Privacy notice</a></p><p>© '+new Date().getFullYear()+' Veltrix Technologies</p></div>';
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
else{location.href="mailto:"+EM+"?subject="+encodeURIComponent("Enquiry: "+d.service)+"&body="+encodeURIComponent(Object.entries(d).map(x=>x.join(": ")).join("\n"));ms.textContent="Your email app should open with the enquiry filled in. It is only sent once you press Send there."}}
catch{ms.textContent="Something went wrong. Email us at "+EM+" instead."}sb.disabled=false};show()}

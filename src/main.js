document.querySelector("#year").textContent=new Date().getFullYear();
const menu=document.querySelector(".menu"),nav=document.querySelector(".nav");
menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));menu.textContent=open?"✕":"☰"});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu.textContent="☰";menu.setAttribute("aria-expanded","false")}));
window.addEventListener("load",()=>setTimeout(()=>document.querySelector(".loader")?.classList.add("done"),450));
const revealObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("shown");revealObserver.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".section-kicker,.intro-grid,.intro-stats,.about-layout,.work-heading,.project,.moments-head,.video-card,.journey-grid,.contact-head,.contact-grid").forEach(el=>{el.classList.add("reveal");revealObserver.observe(el)});
const form=document.querySelector(".contact-form");
form.addEventListener("submit",e=>{e.preventDefault();const d=new FormData(form);const subject=encodeURIComponent("Portfolio enquiry from "+d.get("YOUR NAME"));const body=encodeURIComponent("Name: "+d.get("YOUR NAME")+"\nEmail: "+d.get("YOUR EMAIL")+"\n\n"+d.get("YOUR MESSAGE"));window.location.href="mailto:hello@example.com?subject="+subject+"&body="+body});

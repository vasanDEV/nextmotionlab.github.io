const sections=[...document.querySelectorAll("[data-section]")];
const links=[...document.querySelectorAll(".nav-link")];
const sidebar=document.querySelector(".sidebar");
const toggle=document.querySelector(".menu-toggle");

toggle.addEventListener("click",()=>{
  const open=toggle.getAttribute("aria-expanded")!=="true";
  toggle.setAttribute("aria-expanded",String(open));
  toggle.setAttribute("aria-label",open?"Close navigation":"Open navigation");
  sidebar.classList.toggle("open",open);
});

links.forEach(link=>link.addEventListener("click",()=>{
  sidebar.classList.remove("open");
  toggle.setAttribute("aria-expanded","false");
  toggle.setAttribute("aria-label","Open navigation");
}));

const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(!entry.isIntersecting)return;
    links.forEach(link=>link.classList.toggle("active",link.getAttribute("href")===`#${entry.target.id}`));
  });
},{rootMargin:"-42% 0px -48% 0px",threshold:0});
sections.forEach(section=>observer.observe(section));
document.querySelector("#year").textContent=new Date().getFullYear();

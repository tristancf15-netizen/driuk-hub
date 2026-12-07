const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const toast = (message) => { const el=$("#toast"); el.textContent=message; el.classList.add("show"); clearTimeout(window.__toastTimer); window.__toastTimer=setTimeout(()=>el.classList.remove("show"),3200); };
$("#year").textContent = new Date().getFullYear();

$("#mobileMenu").addEventListener("click",()=>$("#nav").classList.toggle("open"));
$$(".nav-link").forEach(link=>link.addEventListener("click",()=>{$$(".nav-link").forEach(a=>a.classList.remove("active"));link.classList.add("active");$("#nav").classList.remove("open");}));

let activeFilter="all";
function filterServers(){
  const q=$("#serverSearch").value.trim().toLowerCase();
  $$(".server-row").forEach(row=>{
    const category=row.dataset.category;
    const matchFilter=activeFilter==="all" || category===activeFilter;
    const matchText=row.dataset.name.toLowerCase().includes(q);
    row.style.display=matchFilter&&matchText?"grid":"none";
  });
}
$$(".filter").forEach(btn=>btn.addEventListener("click",()=>{
  $$(".filter").forEach(b=>b.classList.remove("active"));
  btn.classList.add("active");activeFilter=btn.dataset.filter;filterServers();
}));
$("#serverSearch").addEventListener("input",filterServers);

$$(".connect").forEach(btn=>btn.addEventListener("click",()=>{
  const ip=btn.dataset.ip;
  if(!ip){toast("Este servidor es una demostración. Primero hay que contratarlo y configurar su IP.");return;}
  location.href=`steam://connect/${ip}`;
}));

$("#lobbyForm").addEventListener("submit",e=>{
  e.preventDefault();
  $("#lobbyFeedback").textContent=`Formato ${$("#lobbyFormat").value} seleccionado. La creación real requiere un servidor y un backend conectados.`;
  toast("Configuración de lobby preparada (modo demostración).");
});

function steamNotice(){toast("El inicio de sesión Steam se activará al desplegar el backend seguro. Nunca introduzcas tu contraseña de Steam en esta web.");}
$("#steamLogin").addEventListener("click",steamNotice);
$("#steamLogin2").addEventListener("click",steamNotice);

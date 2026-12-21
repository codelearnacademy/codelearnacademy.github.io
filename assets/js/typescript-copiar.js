document.addEventListener("DOMContentLoaded", () => {
  for (const pre of document.querySelectorAll(".cla-lesson-content pre, main pre")) {
    if(pre.dataset.ppCopy) continue;
    const code=pre.querySelector("code"); if(!code)continue; pre.dataset.ppCopy="1";
    const bar=document.createElement("div");bar.className="cla-badges";
    const boton=document.createElement("button");boton.type="button";boton.className="cla-badge";boton.textContent="Copiar código";
    const estado=document.createElement("span");estado.setAttribute("aria-live","polite");bar.append(boton,estado);pre.before(bar);
    boton.addEventListener("click",async()=>{
      try{
        if(navigator.clipboard&&window.isSecureContext)await navigator.clipboard.writeText(code.textContent);
        else{const campo=document.createElement("textarea");campo.value=code.textContent;campo.style.position="fixed";campo.style.left="-9999px";document.body.append(campo);campo.select();const ok=document.execCommand("copy");campo.remove();if(!ok)throw new Error("No disponible");}
        estado.textContent="Copiado";
      }catch{const sel=window.getSelection();const r=document.createRange();r.selectNodeContents(code);sel.removeAllRanges();sel.addRange(r);estado.textContent="Código seleccionado. Pulsa Ctrl+C o Cmd+C.";}
    });
  }
  for(const caja of document.querySelectorAll("input[data-pp-progress]")){
    const clave="pixel-play-curricular:"+caja.dataset.ppProgress;
    try{caja.checked=localStorage.getItem(clave)==="1";}catch{}
    caja.addEventListener("change",()=>{try{localStorage.setItem(clave,caja.checked?"1":"0");}catch{}});
  }
});

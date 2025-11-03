
// ====== Adiciona o vídeo "Documentário" no final da página ======
window.addEventListener("DOMContentLoaded", () => {
  const section = document.createElement("section");
  section.id = "documentario";
  section.innerHTML = `
    <h2 style="text-align:center;font-family:Poppins,sans-serif;margin-top:2rem;">
      🎬 Documentário – Construindo Sorrisos
    </h2>
    <div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;max-width:100%;background:#000;margin:2rem auto;border-radius:12px;box-shadow:0 4px 20px rgba(0,0,0,0.3);">
      <iframe 
        src="https://www.youtube.com/embed/cny5-dGNoow"
        title="Documentário - Construindo Sorrisos"
        style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowfullscreen
      ></iframe>
    </div>
  `;
  document.body.appendChild(section);
});

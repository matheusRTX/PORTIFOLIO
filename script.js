// ===== MODO CLARO/ESCURO =====
const switchTema = document.getElementById("switchTema");
const body = document.body;

switchTema.addEventListener("click", () => {
  const temaAtual = body.getAttribute("data-tema");
  if (temaAtual === "claro") {
    body.setAttribute("data-tema", "escuro");
    switchTema.classList.add("ativo");
  } else {
    body.setAttribute("data-tema", "claro");
    switchTema.classList.remove("ativo");
  }
});
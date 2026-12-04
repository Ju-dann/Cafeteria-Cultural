
/* =================================
   NAVEGAÇÃO ENTRE AS TELAS
================================= */

function mostrarPagina(nome) {
  const paginas = document.querySelectorAll(".pagina");
  const paginaSelecionada = document.getElementById(nome);

  if (!paginaSelecionada) return;

  // Esconde todas as páginas.
  paginas.forEach((pagina) => {
    pagina.classList.remove("ativa");
  });

  // Mostra a página escolhida.
  paginaSelecionada.classList.add("ativa");

  // Atualiza o destaque do menu principal.
  document.querySelectorAll("nav a").forEach((link) => {
    link.classList.remove("ativo");

    const destino = link.getAttribute("href");

    if (destino === `#${nome}`) {
      link.classList.add("ativo");
    }
  });

  // Atualiza o endereço e volta ao topo.
  history.replaceState(null, "", `#${nome}`);
  window.scrollTo({ top: 0, behavior: "smooth" });
}


/* =================================
   ENVIO DEMONSTRATIVO DO FORMULÁRIO
================================= */

function enviarFormulario(event) {
  event.preventDefault();

  const formulario = document.getElementById("formulario");
  const mensagem = document.getElementById("mensagem");

  if (!formulario.checkValidity()) {
    formulario.reportValidity();
    return;
  }

  mensagem.style.display = "block";

  // Limpa os campos depois do envio.
  formulario.reset();

  mensagem.scrollIntoView({
    behavior: "smooth",
    block: "nearest"
  });
}


/* =================================
   ABRE A TELA CORRETA PELO LINK
================================= */

document.addEventListener("DOMContentLoaded", () => {
  const telaInicial = window.location.hash.replace("#", "");

  const telasValidas = [
    "inicio",
    "evento",
    "divulgar"
  ];

  if (telasValidas.includes(telaInicial)) {
    mostrarPagina(telaInicial);
  } else {
    mostrarPagina("inicio");
  }
});

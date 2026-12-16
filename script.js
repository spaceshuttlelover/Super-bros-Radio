/*
  CONFIGURAÇÃO DA SUPER BROS RADIO
  1) O player oficial do Caster.fm já está incorporado no index.html.
  2) REQUEST_EMAIL: e-mail que receberá os pedidos musicais.
  3) Edite PROGRAMS, NEWS e HISTORY para atualizar o conteúdo.
*/
const CONFIG = {
  REQUEST_EMAIL: "", // Ex.: contato@seudominio.com
};

const PROGRAMS = [
  ["Segunda a sexta", "—", "Programação musical", "Super Bros Radio"],
  ["Quinta-feira", "—", "Especial de rock brasileiro", "Em breve"],
  ["Sábado e domingo", "—", "Seleção da semana", "Super Bros Radio"],
];

const NEWS = [
  ["SUPER BROS", "Novidades em breve", "Este espaço será atualizado com notícias e novidades da emissora."],
  ["MÚSICA", "Em sintonia", "Conteúdos especiais, lançamentos e histórias da música."],
  ["PROGRAMAÇÃO", "Fique ligado", "Acompanhe os próximos programas e especiais."],
];

const HISTORY = []; // Ex.: [["Nome da música — Artista", "15:42"], ...]

document.querySelector("#year").textContent = new Date().getFullYear();

function renderRows() {
  document.querySelector("#schedule-body").innerHTML = PROGRAMS.map(row =>
    `<tr>${row.map(cell => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`
  ).join("");
  document.querySelector("#news-cards").innerHTML = NEWS.map(item =>
    `<article class="card"><span class="tag">${escapeHtml(item[0])}</span><h3>${escapeHtml(item[1])}</h3><p>${escapeHtml(item[2])}</p></article>`
  ).join("");
  if (HISTORY.length) {
    document.querySelector("#history-list").innerHTML = HISTORY.map(item =>
      `<div class="history-item"><span>${escapeHtml(item[0])}</span><small>${escapeHtml(item[1] || "")}</small></div>`
    ).join("");
  }
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
document.querySelector("#request-form").addEventListener("submit", event => {
  event.preventDefault();
  if (!CONFIG.REQUEST_EMAIL) {
    document.querySelector("#form-note").textContent = "Configure REQUEST_EMAIL no arquivo script.js antes de receber pedidos.";
    return;
  }
  const name = document.querySelector("#listener").value.trim();
  const song = document.querySelector("#song").value.trim();
  const message = document.querySelector("#message").value.trim();
  const subject = encodeURIComponent("Pedido musical — Super Bros Radio");
  const body = encodeURIComponent(`Nome: ${name}\nMúsica: ${song}\nMensagem: ${message}`);
  window.location.href = `mailto:${CONFIG.REQUEST_EMAIL}?subject=${subject}&body=${body}`;
});
renderRows();

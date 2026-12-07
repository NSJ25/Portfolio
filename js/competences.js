/* =========================================================
   Page Compétences (competences.html)
   ========================================================= */

function init() {
    console.log("Hello World!");
    compterCompetences();
}

// Écrit le nombre de compétences listées sur la page
function compterCompetences() {
    let nb = document.querySelectorAll(".competences .etiquettes li").length;
    getId("nb-competences").innerText = nb;
}

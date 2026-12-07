/* =========================================================
   Fonctions communes à toutes les pages
   Chaque page charge ce fichier PUIS son propre fichier JS,
   qui contient sa fonction init() appelée au onload.
   ========================================================= */

function getId(id) {
    return document.getElementById(id);
}

function OnPopup(id) {
    return getId(id).showModal();
}

function OffPopup(id) {
    return getId(id).close();
}

/* ---------- Menu sur téléphone ---------- */

// Ouvre ou ferme le menu quand on clique sur le bouton ☰
function ouvrirMenu() {
    let menu = getId("menu");
    let bouton = getId("menu-bouton");

    menu.classList.toggle("ouvert");

    if (menu.classList.contains("ouvert")) {
        bouton.querySelector("img").src = "media/icones/fermer.svg";
        bouton.setAttribute("aria-expanded", "true");
    } else {
        bouton.querySelector("img").src = "media/icones/menu.svg";
        bouton.setAttribute("aria-expanded", "false");
    }
}

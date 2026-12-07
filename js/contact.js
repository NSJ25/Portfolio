/* =========================================================
   Page Contact (contact.html)
   ========================================================= */

function init() {
    console.log("Hello World!");
}

// Copie l'adresse mail et affiche le pop-up de confirmation
function copierMail() {
    navigator.clipboard.writeText("j.nsenda@students.ephec.be");
    OnPopup("popup-copie");
}

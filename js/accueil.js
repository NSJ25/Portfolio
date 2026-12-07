/* =========================================================
   Page Accueil (index.html)
   ========================================================= */

function init() {
    console.log("Hello World!");
    slt();
}

// Écrit Bonjour, Bon après-midi ou Bonsoir selon l'heure
function slt() {
    let msg = getId("slt");
    let hours = new Date().getHours();

    if (hours >= 5 && hours < 12) {
        msg.innerText = "Bonjour";
    } else if (hours >= 12 && hours < 18) {
        msg.innerText = "Bon après-midi";
    } else {
        msg.innerText = "Bonsoir";
    }
}

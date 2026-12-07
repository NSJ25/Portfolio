function init() {
    console.log("Hello World!");
    slt();
    remplirListeActivites();
    compterHeures();
}

/* ---------- Fonctions utilitaires ---------- */

function getId(id) {
    return document.getElementById(id);
}

function OnPopup(id) {
    return getId(id).showModal();
}

function OffPopup(id) {
    return getId(id).close();
}

/* ---------- Message d'accueil (page Accueil) ---------- */

function slt() {
    let msg = getId("slt");

    // La fonction ne fait rien sur les pages qui n'ont pas de <span id="slt">
    if (msg == null) {
        return;
    }

    let hours = new Date().getHours();

    if (hours >= 5 && hours < 12) {
        msg.innerText = "Bonjour";
    } else if (hours >= 12 && hours < 18) {
        msg.innerText = "Bon après-midi";
    } else {
        msg.innerText = "Bonsoir";
    }
}

/* ---------- Activités (page Activités) ---------- */

// Remplit la <datalist> avec le nom de chaque <article class="activite">.
// Pour ajouter une activité, il suffit d'ajouter un <article> : elle apparaît toute seule dans la liste.
function remplirListeActivites() {
    let liste = getId("liste-activites");

    if (liste == null) {
        return;
    }

    let activites = document.querySelectorAll(".activite");

    for (let activite of activites) {
        let option = document.createElement("option");
        option.value = activite.dataset.nom;
        liste.appendChild(option);
    }

    getId("nb-activites").innerText = activites.length;
}

// Additionne les data-heures de toutes les activités,
// écrit les heures sur chaque carte et remplit la barre des 60 heures.
function compterHeures() {
    let total = getId("total-heures");

    if (total == null) {
        return;
    }

    let objectif = Number(getId("objectif-heures").innerText);
    let activites = document.querySelectorAll(".activite");
    let somme = 0;
    let aCompleter = [];

    for (let activite of activites) {
        let heures = activite.dataset.heures;
        let etiquette = activite.querySelector(".activite-heures");

        if (heures == "") {
            etiquette.innerText = "Heures à confirmer";
            etiquette.classList.add("a-completer");
            aCompleter.push(activite.dataset.nom);
        } else {
            etiquette.innerText = heures + " h valorisées";
            somme += Number(heures);
        }
    }

    total.innerText = somme;
    getId("barre-heures").style.width = Math.min(somme / objectif * 100, 100) + "%";

    let note = getId("note-heures");

    if (somme >= objectif) {
        note.innerText = "Objectif atteint !";
    } else {
        note.innerText = "Heures valorisées. Encore " + (objectif - somme) + " h pour atteindre l'objectif.";
    }

    if (aCompleter.length > 0) {
        note.innerText += " Heures à confirmer : " + aCompleter.join(", ") + ".";
    }
}

// Appelée à chaque fois que l'utilisateur écrit ou choisit dans la barre de recherche
function choisirActivite() {
    let choix = getId("recherche").value.trim().toLowerCase();
    let activites = document.querySelectorAll(".activite");
    let trouves = 0;

    for (let activite of activites) {
        let nom = activite.dataset.nom.toLowerCase();

        if (choix == "" || nom.includes(choix)) {
            activite.hidden = false;
            trouves++;
        } else {
            activite.hidden = true;
        }
    }

    getId("aucune-activite").hidden = (trouves > 0);
}

// Vide la recherche et réaffiche toutes les activités
function toutAfficher() {
    getId("recherche").value = "";
    choisirActivite();
}

/* ---------- Contact ---------- */

function copierMail() {
    navigator.clipboard.writeText("j.nsenda@students.ephec.be");
    OnPopup("popup-copie");
}

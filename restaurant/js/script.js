// ===== 1. Menu hamburger (ouverture / fermeture) =====
var boutonMenu = document.getElementById("bouton-menu");
var menu = document.getElementById("menu");
var liensMenu = menu.getElementsByTagName("a");

function ouvrirFermerMenu() {
  if (menu.classList.contains("ouvert")) {
    menu.classList.remove("ouvert");
    boutonMenu.setAttribute("aria-expanded", "false");
  } else {
    menu.classList.add("ouvert");
    boutonMenu.setAttribute("aria-expanded", "true");
  }
}

function fermerMenu() {
  menu.classList.remove("ouvert");
  boutonMenu.setAttribute("aria-expanded", "false");
}

boutonMenu.addEventListener("click", ouvrirFermerMenu);

// Le menu se ferme quand on clique sur un lien
for (let i = 0; i < liensMenu.length; i++) {
  liensMenu[i].addEventListener("click", fermerMenu);
}

// ===== 2. Formulaire de réservation =====
var formulaire = document.getElementById("formulaire");
var champDate = document.getElementById("date");
var message = document.getElementById("message");

// Ajoute un 0 devant les nombres < 10 (5 devient "05")
function deuxChiffres(nombre) {
  if (nombre < 10) {
    return "0" + nombre;
  }
  return String(nombre);
}

// Date d'aujourd'hui au format AAAA-MM-JJ
var maintenant = new Date();
var aujourdhui = maintenant.getFullYear() + "-" +
  deuxChiffres(maintenant.getMonth() + 1) + "-" +
  deuxChiffres(maintenant.getDate());
champDate.min = aujourdhui;

function verifierReservation(evenement) {
  evenement.preventDefault();

  let nom = document.getElementById("nom").value.trim();
  let date = champDate.value;
  let personnes = parseInt(document.getElementById("personnes").value, 10);

  if (nom.length < 3) {
    message.textContent = "Le nom doit contenir au moins 3 caractères.";
  } else if (date === "" || date < aujourdhui) {
    message.textContent = "Choisissez une date à partir d'aujourd'hui.";
  } else if (isNaN(personnes) || personnes < 1 || personnes > 12) {
    message.textContent = "Le nombre de personnes doit être entre 1 et 12.";
  } else {
    message.textContent = "Merci " + nom + " ! Table pour " + personnes + " le " + date + ". (démonstration)";
    formulaire.reset();
  }
}

formulaire.addEventListener("submit", verifierReservation);

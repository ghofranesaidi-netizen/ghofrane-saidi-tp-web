// ===== 1. Mode sombre / clair (le choix est gardé dans localStorage) =====
var boutonTheme = document.getElementById("bouton-theme");

function appliquerTheme(theme) {
  if (theme === "sombre") {
    document.body.classList.add("sombre");
    boutonTheme.textContent = "Mode clair";
  } else {
    document.body.classList.remove("sombre");
    boutonTheme.textContent = "Mode sombre";
  }
}

function changerTheme() {
  let theme;
  if (document.body.classList.contains("sombre")) {
    theme = "clair";
  } else {
    theme = "sombre";
  }
  localStorage.setItem("theme", theme);
  appliquerTheme(theme);
}

appliquerTheme(localStorage.getItem("theme"));
boutonTheme.addEventListener("click", changerTheme);

// ===== 2. Bouton "retour en haut" =====
var boutonHaut = document.getElementById("bouton-haut");

function retourEnHaut() {
  window.scrollTo(0, 0); // le défilement est doux grâce au CSS
}

boutonHaut.addEventListener("click", retourEnHaut);

// ===== 3. Barres de compétences animées =====
var barres = document.getElementsByTagName("progress");
var competences = document.getElementById("competences");
var dejaAnime = false;

function animerBarre(barre) {
  let niveau = Number(barre.dataset.niveau);
  let minuteur = setInterval(function () {
    barre.value = barre.value + 1;
    if (barre.value >= niveau) {
      clearInterval(minuteur);
    }
  }, 15);
}

function surScroll() {
  // Bouton "retour en haut" visible seulement après 300 px
  boutonHaut.hidden = window.scrollY < 300;

  // Les barres démarrent quand la section apparaît (une seule fois)
  let haut = competences.getBoundingClientRect().top;
  if (dejaAnime === false && haut < window.innerHeight) {
    dejaAnime = true;
    for (let i = 0; i < barres.length; i++) {
      animerBarre(barres[i]);
    }
  }
}

window.addEventListener("scroll", surScroll);
surScroll();

// ===== 4. Validation du formulaire de contact =====
var formulaire = document.getElementById("formulaire");
var retour = document.getElementById("retour-formulaire");

function emailValide(email) {
  let arobase = email.indexOf("@");
  let point = email.lastIndexOf(".");
  return arobase > 0 && point > arobase + 1 && point < email.length - 1;
}

function verifierFormulaire(evenement) {
  evenement.preventDefault(); // la page ne se recharge pas

  let nom = document.getElementById("nom").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = document.getElementById("message").value.trim();

  if (nom === "") {
    retour.textContent = "Veuillez saisir votre nom.";
  } else if (emailValide(email) === false) {
    retour.textContent = "Veuillez saisir un e-mail valide.";
  } else if (message.length < 10) {
    retour.textContent = "Le message doit contenir au moins 10 caractères.";
  } else {
    retour.textContent = "Formulaire valide, merci ! (démonstration : aucun message n'est envoyé)";
    formulaire.reset();
  }
}

formulaire.addEventListener("submit", verifierFormulaire);

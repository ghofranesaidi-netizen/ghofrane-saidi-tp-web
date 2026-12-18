// Longueur et masse : valeur de chaque unité dans l'unité de base (mètre ou kilogramme)
var unites = {
  longueur: { "Mètre": 1, "Kilomètre": 1000, "Centimètre": 0.01, "Mile": 1609.344 },
  masse: { "Kilogramme": 1, "Gramme": 0.001, "Tonne": 1000, "Livre": 0.45359237 },
  temperature: { "Celsius": 0, "Fahrenheit": 0, "Kelvin": 0 } // calcul spécial plus bas
};

var formulaire = document.getElementById("formulaire");
var categorie = document.getElementById("categorie");
var valeur = document.getElementById("valeur");
var depart = document.getElementById("depart");
var arrivee = document.getElementById("arrivee");
var resultat = document.getElementById("resultat");
var boutonInverser = document.getElementById("inverser");

// Remplit les deux listes d'unités selon la catégorie choisie
function remplirListes() {
  let noms = Object.keys(unites[categorie.value]);
  depart.textContent = "";
  arrivee.textContent = "";

  for (let i = 0; i < noms.length; i++) {
    depart.add(new Option(noms[i], noms[i]));
    arrivee.add(new Option(noms[i], noms[i]));
  }
  arrivee.selectedIndex = 1; // l'unité d'arrivée est différente au départ
}

// La température passe d'abord par les degrés Celsius
function convertirTemperature(nombre, de, vers) {
  let celsius = nombre;
  if (de === "Fahrenheit") {
    celsius = (nombre - 32) * 5 / 9;
  } else if (de === "Kelvin") {
    celsius = nombre - 273.15;
  }

  if (vers === "Fahrenheit") {
    return celsius * 9 / 5 + 32;
  } else if (vers === "Kelvin") {
    return celsius + 273.15;
  }
  return celsius;
}

function afficherMessage(texte, estErreur) {
  resultat.textContent = texte;
  if (estErreur) {
    resultat.classList.add("erreur");
  } else {
    resultat.classList.remove("erreur");
  }
}

function convertir() {
  let texte = valeur.value.trim().replace(",", "."); // accepte 2,5
  let nombre = Number(texte);
  let conversion;

  if (texte === "") {
    afficherMessage("Saisissez une valeur.", true);
    return;
  }
  if (isNaN(nombre)) {
    afficherMessage("La valeur doit être un nombre.", true);
    return;
  }

  if (categorie.value === "temperature") {
    conversion = convertirTemperature(nombre, depart.value, arrivee.value);
  } else {
    let facteurs = unites[categorie.value];
    conversion = nombre * facteurs[depart.value] / facteurs[arrivee.value];
  }

  // Résultat arrondi (6 décimales au maximum) et écrit à la française
  let lisible = conversion.toLocaleString("fr-FR", { maximumFractionDigits: 6 });
  afficherMessage(lisible + " (" + arrivee.value + ")", false);
}

function changerCategorie() {
  remplirListes();
  convertir();
}

function inverserUnites() {
  let ancien = depart.value;
  depart.value = arrivee.value;
  arrivee.value = ancien;
  convertir();
}

// La touche Entrée ne recharge pas la page
function bloquerEnvoi(evenement) {
  evenement.preventDefault();
}

categorie.addEventListener("change", changerCategorie);
valeur.addEventListener("input", convertir);
depart.addEventListener("change", convertir);
arrivee.addEventListener("change", convertir);
boutonInverser.addEventListener("click", inverserUnites);
formulaire.addEventListener("submit", bloquerEnvoi);

remplirListes();

// Les éléments de la page
var formulaire = document.getElementById("formulaire");
var saisie = document.getElementById("saisie");
var erreur = document.getElementById("erreur");
var liste = document.getElementById("liste");
var compteur = document.getElementById("compteur");
var boutonsFiltre = document.querySelectorAll("[data-filtre]");

// Les tâches sont lues dans localStorage (tableau vide la première fois)
var taches = JSON.parse(localStorage.getItem("taches"));
if (taches === null) {
  taches = [];
}

// Filtre actuel : "toutes", "actives" ou "terminees"
var filtre = "toutes";

function sauvegarder() {
  localStorage.setItem("taches", JSON.stringify(taches));
}

// Fabrique un bouton avec son texte et la fonction à exécuter au clic
function creerBouton(texte, action) {
  let bouton = document.createElement("button");
  bouton.type = "button";
  bouton.textContent = texte;
  bouton.addEventListener("click", action);
  return bouton;
}

function supprimerTache(index) {
  taches.splice(index, 1); // enlève 1 élément à la position index
  sauvegarder();
  afficher();
}

function modifierTache(index) {
  let nouveau = prompt("Modifier la tâche :", taches[index].texte);
  if (nouveau !== null && nouveau.trim() !== "") {
    taches[index].texte = nouveau.trim();
    sauvegarder();
    afficher();
  }
}

function changerEtat(index, etat) {
  taches[index].terminee = etat;
  sauvegarder();
  afficher();
}

// Reconstruit toute la liste à partir du tableau
function afficher() {
  let restantes = 0;
  liste.textContent = "";

  for (let i = 0; i < taches.length; i++) {
    let tache = taches[i];

    if (tache.terminee === false) {
      restantes++;
    }

    // On saute les tâches qui ne correspondent pas au filtre
    if (filtre === "actives" && tache.terminee) {
      continue;
    }
    if (filtre === "terminees" && tache.terminee === false) {
      continue;
    }

    let element = document.createElement("li");
    if (tache.terminee) {
      element.classList.add("terminee");
    }

    let caseACocher = document.createElement("input");
    caseACocher.type = "checkbox";
    caseACocher.checked = tache.terminee;
    caseACocher.setAttribute("aria-label", "Terminer : " + tache.texte);
    caseACocher.addEventListener("change", function () {
      changerEtat(i, caseACocher.checked);
    });

    let texte = document.createElement("span");
    texte.textContent = tache.texte;

    let boutonModifier = creerBouton("Modifier", function () {
      modifierTache(i);
    });
    let boutonSupprimer = creerBouton("Supprimer", function () {
      supprimerTache(i);
    });

    element.append(caseACocher, texte, boutonModifier, boutonSupprimer);
    liste.append(element);
  }

  compteur.textContent = "Tâches restantes : " + restantes;
}

// Ajout avec le bouton ou la touche Entrée (les deux envoient le formulaire)
function ajouterTache(evenement) {
  evenement.preventDefault();
  let texte = saisie.value.trim();

  if (texte === "") {
    erreur.textContent = "La tâche ne peut pas être vide.";
    return;
  }

  taches.push({ texte: texte, terminee: false });
  erreur.textContent = "";
  saisie.value = "";
  sauvegarder();
  afficher();
}

function changerFiltre(boutonClique) {
  filtre = boutonClique.dataset.filtre;
  for (let i = 0; i < boutonsFiltre.length; i++) {
    if (boutonsFiltre[i] === boutonClique) {
      boutonsFiltre[i].classList.add("actif");
    } else {
      boutonsFiltre[i].classList.remove("actif");
    }
  }
  afficher();
}

formulaire.addEventListener("submit", ajouterTache);

for (let i = 0; i < boutonsFiltre.length; i++) {
  boutonsFiltre[i].addEventListener("click", function () {
    changerFiltre(boutonsFiltre[i]);
  });
}

afficher();

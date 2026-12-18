var choixPossibles = ["pierre", "feuille", "ciseaux"];

// Chaque choix bat celui qui est indiqué à droite
var bat = { pierre: "ciseaux", feuille: "pierre", ciseaux: "feuille" };

var SCORE_GAGNANT = 5;

var boutonsChoix = document.querySelectorAll("[data-choix]");
var resultat = document.getElementById("resultat");
var affichageJoueur = document.getElementById("score-joueur");
var affichageOrdinateur = document.getElementById("score-ordinateur");
var historique = document.getElementById("historique");
var boutonRejouer = document.getElementById("rejouer");

var scoreJoueur = 0;
var scoreOrdinateur = 0;

function afficherScores() {
  affichageJoueur.textContent = scoreJoueur;
  affichageOrdinateur.textContent = scoreOrdinateur;
}

// Active ou désactive les 3 boutons de choix
function activerBoutons(actif) {
  for (let i = 0; i < boutonsChoix.length; i++) {
    boutonsChoix[i].disabled = !actif;
  }
}

// Choix au hasard de l'ordinateur : indice 0, 1 ou 2
function choisirOrdinateur() {
  let indice = Math.floor(Math.random() * 3);
  return choixPossibles[indice];
}

function jouer(joueur) {
  let ordinateur = choisirOrdinateur();
  let issue;

  if (joueur === ordinateur) {
    issue = "Égalité";
  } else if (bat[joueur] === ordinateur) {
    issue = "Gagné";
    scoreJoueur++;
  } else {
    issue = "Perdu";
    scoreOrdinateur++;
  }

  // Ajoute la manche dans l'historique
  let manche = joueur + " contre " + ordinateur + " : " + issue;
  let ligne = document.createElement("li");
  ligne.textContent = manche;
  historique.append(ligne);

  afficherScores();

  // Première équipe à 5 points
  if (scoreJoueur === SCORE_GAGNANT) {
    resultat.textContent = "Bravo, vous remportez la partie !";
    activerBoutons(false);
  } else if (scoreOrdinateur === SCORE_GAGNANT) {
    resultat.textContent = "L'ordinateur remporte la partie.";
    activerBoutons(false);
  } else {
    resultat.textContent = manche;
  }
}

function reinitialiser() {
  scoreJoueur = 0;
  scoreOrdinateur = 0;
  historique.textContent = "";
  resultat.textContent = "Faites votre choix.";
  activerBoutons(true);
  afficherScores();
}

for (let i = 0; i < boutonsChoix.length; i++) {
  boutonsChoix[i].addEventListener("click", function () {
    jouer(boutonsChoix[i].dataset.choix);
  });
}

boutonRejouer.addEventListener("click", reinitialiser);

/**
 * Cette fonction permet d'afficher le score.
 */
function afficherResultat(score, nombreMots) {
  let spanZoneScore = document.querySelector(".zoneScore span");
  let affichageScore = `${score} / ${nombreMots}`;
  spanZoneScore.innerText = affichageScore;
}

/**
 * Cette fonction permet d'afficher le mot ou le texte à saisir.
 */
function afficherProposition(motAfficher) {
  let zoneProposition = document.querySelector(".zoneProposition");
  zoneProposition.innerText = motAfficher;
}

function afficherEmail(nom, email, score) {
  let mailto = `mailto:${email}?subject=Partage du score Azertype&  body=Salut, je suis ${nom} et je viens de réaliser le score ${score} sur le site d'Azertype !`;
  location.href = mailto;
}


/**
 * Cette fonction permet de valider le nom.
 */
function validerNom(nom) {
  if (nom.length < 2) {
    throw new Error("Le nom est trop court.");
  }
}

/**
 * Cette fonction permet de valider l'email.
 */
function validerEmail(email) {
  let emailRegexp = new RegExp("[a-z0-9._-]+@[a-z0-9._-]+\\.[a-z0-9._-]+");
  if (!emailRegexp.test(email)) {
    throw new Error("L'email n'est pas valide.");
  }
}

/**
 * Cette fonction permet d'afficher un message d'erreur si l'amail et/ou le nom sont incorrectes
 */
function afficherMessageErreur(message) {
  let spanErreur = document.getElementById("messageErreur");
  if (!spanErreur) {
    let zoneMessage = document.querySelector(".popup");
    let spanErreur = document.createElement("span");
    spanErreur.id = "messageErreur";
    zoneMessage.append(spanErreur);
  }
  spanErreur.innerText = message;
}

/**
 * Cette fonction permet de gerer tout le formulaire de partage de score.
 */
function gererFormulaire(scoreEmail) {
  try {
    let baliseNom = document.getElementById("nom");
    let nom = baliseNom.value;
    validerNom(nom);

    let baliseEmail = document.getElementById("email");
    let email = baliseEmail.value;
    validerEmail(email);

    afficherMessageErreur("");
    afficherEmail(nom, email, scoreEmail);

  } catch (erreur) {
    afficherMessageErreur(erreur.message);
  }
}

function lancerJeu() {
  initAddEventListenerPopup();
  let score = 0;
  let listeProposition = listeMots;
  let nombreMots = listeProposition.length;

  let btnValiderMot = document.getElementById("btnValiderMot");
  let inputEcriture = document.getElementById("inputEcriture");

  //Affichages des propositions
  let i = 0;
  afficherProposition(listeProposition[i]);
  btnValiderMot.addEventListener("click", () => {
    if (inputEcriture.value === listeProposition[i]) {
      score++;
    }
    i++;

    afficherResultat(score, nombreMots);
    inputEcriture.value = "";

    if (listeProposition[i] === undefined) {
      afficherProposition("Vous êtes a la fin du jeu");
      btnValiderMot.disabled = true;
    } else {
      afficherProposition(listeProposition[i]);
    }
  });

  // Choix entre "mots" et "phrases"
  let listeBtnRadio = document.querySelectorAll(".optionSource input");
  for (let a = 0; a < listeBtnRadio.length; a++) {
    listeBtnRadio[a].addEventListener("change", (event) => {
      if (event.target.value === "1") {
        listeProposition = listeMots;
      } else if (event.target.value === "2") {
        listeProposition = listePhrases;
      }
      afficherProposition(listeProposition[i]);
    });
  }

  //Envoie du formulaire au submit
  let form = document.querySelector("form");
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    let scoreEmail = `${score} \ ${nombreMots}`;
    gererFormulaire(scoreEmail);
  });
}

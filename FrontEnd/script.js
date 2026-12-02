let tousLesProjets = [];

function afficherProjets(projets) {
  const galerie = document.querySelector(".gallery");

  galerie.innerHTML = "";

  projets.forEach((article) => {
    const figure = document.createElement("figure");
    const img = document.createElement("img");
    img.src = article.imageUrl;
    img.alt = article.title;

    const figcaption = document.createElement("figcaption");
    figcaption.textContent = article.title;
    figure.appendChild(img);
    figure.appendChild(figcaption);
    galerie.appendChild(figure);
  });
}

// Afficher les projets dans la modale
function afficherProjetsModale(projets) {
  const galerieModale = document.querySelector("#galerie-modale");

  galerieModale.innerHTML = "";

  projets.forEach((article) => {
    const figure = document.createElement("figure");
    const img = document.createElement("img");

    img.src = article.imageUrl;
    img.alt = article.title;

    // Créer le bouton de suppression
    const boutonSupprimer = document.createElement("button");
    boutonSupprimer.type = "button";
    boutonSupprimer.setAttribute("aria-label", "Supprimer " + article.title);

    const iconePoubelle = document.createElement("i");
    iconePoubelle.classList.add("fa-solid", "fa-trash-can");

    // Au clic sur la poubelle
    boutonSupprimer.addEventListener("click", () => {
      supprimerProjet(article.id);
    });

    boutonSupprimer.appendChild(iconePoubelle);

    figure.appendChild(img);
    figure.appendChild(boutonSupprimer);

    galerieModale.appendChild(figure);
  });
}

// Supprimer un projet
function supprimerProjet(id) {
  fetch(`http://localhost:5678/api/works/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${connexion}`,
    },
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error("La suppression a échoué");
      }

      tousLesProjets = tousLesProjets.filter((projet) => {
        return projet.id !== id;
      });

      afficherProjets(tousLesProjets);
      afficherProjetsModale(tousLesProjets);
    })
    .catch((error) => {
      console.error(error);
    });
}

// Récupérer les projets
fetch("http://localhost:5678/api/works")
  .then((response) => response.json())
  .then((data) => {
    tousLesProjets = data;
    afficherProjets(tousLesProjets);
    afficherProjetsModale(tousLesProjets);
  });

// Récupérer les catégories
fetch("http://localhost:5678/api/categories")
  .then((response) => response.json())
  .then((categories) => {
    const filtres = document.querySelector(".filtres");

    const filtreTous = document.createElement("button");
    filtreTous.textContent = "Tous";
    filtres.appendChild(filtreTous);
    filtreTous.classList.add("active");
    filtreTous.addEventListener("click", () => {
      document.querySelectorAll(".filtres button").forEach((bouton) => {
        bouton.classList.remove("active");
      });

      filtreTous.classList.add("active");
      afficherProjets(tousLesProjets);
    });

    categories.forEach((categorie) => {
      const filtre = document.createElement("button");
      filtre.textContent = categorie.name;
      filtres.appendChild(filtre);

      filtre.addEventListener("click", () => {
        const projetsFiltres = tousLesProjets.filter((article) => {
          return article.categoryId === categorie.id;
        });

        afficherProjets(projetsFiltres);
        document.querySelectorAll(".filtres button").forEach((bouton) => {
          bouton.classList.remove("active");
        });

        filtre.classList.add("active");
      });
    });
  });

// CONNEXION
const formulaire = document.querySelector("#login-form");

if (formulaire) {
  const email = document.querySelector("#email");
  const motDePasse = document.querySelector("#mdp");
  const erreurConnexion = document.querySelector("#erreur-connexion");

  formulaire.addEventListener("submit", (event) => {
    event.preventDefault();

    const emailSaisi = email.value;
    const motDePasseSaisi = motDePasse.value;

    fetch("http://localhost:5678/api/users/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: emailSaisi,
        password: motDePasseSaisi,
      }),
    })
      .then((response) => {
        return response.json().then((data) => {
          if (!response.ok) {
            throw new Error(data.message || "Identifiants incorrects");
          }

          return data;
        });
      })
      .then((data) => {
        localStorage.setItem("connexion", data.token);
        window.location.href = "index.html";
      })
      .catch((error) => {
        erreurConnexion.textContent = error.message;
      });
  });
}

//ACCUEIL CONNECTE
const connexion = localStorage.getItem("connexion");

if (connexion) {
  document.querySelector("#edition").hidden = false;
  document.querySelector("#modifier-projets").hidden = false;
  document.querySelector("#lien-connexion").textContent = "logout";
  document.querySelector(".filtres").hidden = true;

  const lienConnexion = document.querySelector("#lien-connexion");

  lienConnexion.addEventListener("click", (event) => {
    event.preventDefault();
    localStorage.removeItem("connexion");
    window.location.href = "index.html";
  });
}

// OUVERTURE ET FERMETURE DE LA MODALE

const boutonModifier = document.querySelector("#modifier-projets");
const fenetreModale = document.querySelector("#fenetre-modale");
const fermerGalerie = document.querySelector("#fermer-galerie");
const fermerAjout = document.querySelector("#fermer-ajout");

const boutonAjouterPhoto = document.querySelector("#ajouter-photo");
const vueGalerie = document.querySelector("#vue-galerie");
const vueAjoutPhoto = document.querySelector("#vue-ajout-photo");
const boutonRetourGalerie = document.querySelector("#retour-galerie");

// Ouvrir la modale
function ouvrirModale() {
  fenetreModale.hidden = false;
  fenetreModale.setAttribute("aria-hidden", "false");
  vueGalerie.hidden = false;
  vueAjoutPhoto.hidden = true;
}

// Fermer la modale
function fermerModale() {
  fenetreModale.hidden = true;
  fenetreModale.setAttribute("aria-hidden", "true");
}

// Cliquer sur Modifier
if (boutonModifier && fenetreModale) {
  boutonModifier.addEventListener("click", ouvrirModale);

  // Cliquer sur les croix
  fermerGalerie.addEventListener("click", fermerModale);
  fermerAjout.addEventListener("click", fermerModale);

  // Cliquer en dehors de la fenêtre blanche
  fenetreModale.addEventListener("click", (event) => {
    if (event.target === fenetreModale) {
      fermerModale();
    }
  });

  // Afficher le formulaire d'ajout
  boutonAjouterPhoto.addEventListener("click", () => {
    vueGalerie.hidden = true;
    vueAjoutPhoto.hidden = false;
  });

  // Revenir à la galerie
  boutonRetourGalerie.addEventListener("click", () => {
    vueAjoutPhoto.hidden = true;
    vueGalerie.hidden = false;
  });
}

// PREVISUALISATION DE LA PHOTO

const champPhoto = document.querySelector("#photo");
const apercuImage = document.querySelector("#apercu-image");
const contenuZoneImage = document.querySelector("#contenu-zone-image");

champPhoto.addEventListener("change", () => {
  const fichier = champPhoto.files[0];

  if (fichier) {
    const lecteurImage = new FileReader();

    lecteurImage.onload = (event) => {
      apercuImage.src = event.target.result;

      apercuImage.hidden = false;
      contenuZoneImage.hidden = true;
    };

    lecteurImage.readAsDataURL(fichier);
  }
});

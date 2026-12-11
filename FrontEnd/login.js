// ÉTAPE 5.2 - AUTHENTIFICATION DE L’UTILISATEUR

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

    if (emailSaisi === "" || motDePasseSaisi === "") {
      erreurConnexion.textContent = "Tous les champs sont obligatoires.";
      return;
    }

    erreurConnexion.textContent = "";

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

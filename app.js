
function afficherMessage() {
    document.getElementById("message").textContent =
        "Application prête à être utilisée !";
}

// Fonction de recherche
function rechercherApprenant() {

    // Récupérer le texte saisi
    let recherche = document.getElementById("search").value.toLowerCase();

    // Récupérer la liste des apprenants
    let apprenants = document.querySelectorAll("#liste li");

    // Parcourir chaque apprenant
    apprenants.forEach(function(apprenant) {

        let nom = apprenant.textContent.toLowerCase();

        // Vérifier si le nom contient le texte recherché
        if (nom.includes(recherche)) {
            apprenant.style.display = "";
        } else {
            apprenant.style.display = "none";
        }

    });
}

// Détecter chaque saisie dans la recherche
document.getElementById("search").addEventListener("input", rechercherApprenant);

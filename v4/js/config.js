/*
 * GARDIAN'S ASSISTANCE v4 - configuration des formulaires (Formspree)
 *
 * formspree.devis / formspree.candidature : identifiant du formulaire Formspree
 * (la partie après https://formspree.io/f/). Le destinataire des e-mails
 * se règle dans le tableau de bord Formspree, pas dans ce fichier.
 * Identifiant vide = envoi désactivé, un message l'indique à l'utilisateur.
 */
window.GA_CONFIG = {
  formspree: {
    devis: "",
    candidature: ""
  },
  cv: {
    maxSizeMb: 5,
    extensions: [".pdf", ".doc", ".docx"]
  },
  // Carte Google Maps (page Contact) : recherche de la fiche Google de l'entreprise
  // (5.3057, -4.0170225, soit 5°18'21" N, 4°01'01" O, coordonnées reportées
  // sur le visuel "Localisation du siège" qui portait par erreur 4°11'1" W).
  map: {
    query: "GARDIAN'S ASSISTANCE Treichville Abidjan",
    zoom: 16
  }
};

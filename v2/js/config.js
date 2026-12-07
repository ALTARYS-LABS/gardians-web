/*
 * GARDIAN'S ASSISTANCE v2 - configuration des formulaires (Formspree)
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
  }
};

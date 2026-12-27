// Configuration du projet Firebase "famille-noel".
// Ces valeurs ne sont pas secrètes : la sécurité repose sur les règles Firestore.
export const firebaseConfig = {
  apiKey: "AIzaSyC1g7PpgFeTiMA5wQ0FfLfvlbgDFoY4FY8",
  authDomain: "famille-noel.firebaseapp.com",
  projectId: "famille-noel",
  storageBucket: "famille-noel.firebasestorage.app",
  messagingSenderId: "64261132544",
  appId: "1:64261132544:web:21ebe3fda5ed880fcd23e5"
};

// Domaine "technique" utilisé en interne par Firebase (jamais affiché ni utilisé pour envoyer des e-mails).
export const DOMAINE_LOGIN = "example.com";

// Identifiant de l'organisateur : le seul compte qu'on peut créer depuis la page de connexion.
// Doit être identique à organisateur() dans firestore.rules.
export const ORGANISATEUR = "romain";

// Tout ce qui a été noté avant cette date est rangé dans les Souvenirs (« Noël 2026 »).
export const ARCHIVE_AVANT = "2026-12-27";

// Anniversaires de la famille (jour-mois), retrouvés d'après le prénom affiché.
// Une date choisie dans « Gérer la famille » passe avant celle-ci.
export const ANNIVERSAIRES = {
  "papy": "02-13", "leo": "03-31", "enzo": "05-03", "elena": "03-11", "anna": "08-20",
  "tiffany": "09-02", "pedro": "07-01", "alexandre": "10-27", "mickael": "02-20", "romain": "12-06", "elodie": "09-22"
};

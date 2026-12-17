// Wklej tu konfigurację z Firebase Console → Project settings → Your apps → Web app (SDK setup → Config).
// Te wartości są publiczne z założenia – dostęp chronią reguły z pliku firestore.rules.
// Dopóki apiKey jest pusty, strona działa w trybie demo (dane tylko w przeglądarce).
window.FIREBASE_CONFIG = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};

// firebase-config.js
// Importation des modules Firebase nécessaires
import { initializeApp }
    from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore }
    from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
 
const firebaseConfig = {
  apiKey: "AIzaSyBDNYvX4x_3V0qbIMS3UPDAdVPgwQiI07I",
  authDomain: "portfolio-awa-djiba.firebaseapp.com",
  databaseURL: "https://portfolio-awa-djiba-default-rtdb.firebaseio.com",
  projectId: "portfolio-awa-djiba",
  storageBucket: "portfolio-awa-djiba.firebasestorage.app",
  messagingSenderId: "452255484613",
  appId: "1:452255484613:web:8316b41fdd27439333feac"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
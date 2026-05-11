// formulaire-contact.js
import { db } from "./firebase-config.js";
import { collection, addDoc, serverTimestamp }
    from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
 
// Récupérer les éléments du formulaire
const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

if (!form || !status) {
    console.warn("[Contact] #contact-form ou #form-status introuvable — Firestore non branché sur ce DOM.");
} else {
    const projectId = db?.app?.options?.projectId ?? "(inconnu)";
    console.log("[Contact] Module prêt — projet Firebase:", projectId, "| collection: messages");

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const nom = document.getElementById("nom").value;
        const email = document.getElementById("email").value;
        const message = document.getElementById("message").value;

        console.log("[Contact] Soumission — nom:", nom, "| email:", email, "| message (longueur):", message.length);

        status.textContent = "Envoi en cours...";
        status.style.color = "gray";

        const payload = {
            nom,
            email,
            message,
            date: serverTimestamp()
        };

        try {
            console.log("[Contact] Envoi Firestore addDoc…", { nom, email, message });
            const docRef = await addDoc(collection(db, "messages"), payload);
            console.log("[Contact] OK — document créé | id:", docRef.id, "| chemin:", docRef.path);
            status.textContent = "✓ Message envoyé avec succès !";
            status.style.color = "green";
            form.reset();
        } catch (error) {
            console.error("[Contact] Erreur Firestore — code:", error?.code, "| message:", error?.message, "| détail:", error);
            status.textContent = "✗ Erreur, réessaie plus tard.";
            status.style.color = "red";
        }
    });
}


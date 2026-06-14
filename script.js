
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore, collection, addDoc, onSnapshot } 
from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
const firebaseConfig = { 
   apiKey: "AIzaSyAzHxlK1NaY3Q7uzrkx4Xguv7_pF3cOfJA",
  authDomain: "sms-anonymous.firebaseapp.com",
  projectId: "sms-anonymous",
  storageBucket: "sms-anonymous.firebasestorage.app",
  messagingSenderId: "297220910642",
  appId: "1:297220910642:web:5f6058292345541e67d62b",
  measurementId: "G-4JBVFQGYGZ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
  

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
// 📩 ENVIAR MENSAGEM
window.enviar = async function () {
  const msg = document.getElementById("msg").value;

  if (msg.trim() === "") return;

  await addDoc(collection(db, "mensagens"), {
    texto: msg,
    data: new Date()
  });

  document.getElementById("msg").value = "";
};
// ESCUTAR MENSAGENS AO VIVO
onSnapshot(collection(db, "mensagens"), (snapshot) => {
  let lista = document.getElementById("lista");
  lista.innerHTML = "";

  snapshot.forEach((doc) => {
    let msg = doc.data().texto;

    lista.innerHTML += `
      <div class="card">${msg}</div>
    `;
  });
});

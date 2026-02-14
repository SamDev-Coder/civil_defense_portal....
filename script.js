// ================= FIREBASE SETUP =================
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-app.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-firestore.js";

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyB6yll80nKbJYvOTg_4Lex7qRVXhsAgW4g",
  authDomain: "civil-defence-replacemen-9679f.firebaseapp.com",
  projectId: "civil-defence-replacemen-9679f",
  storageBucket: "civil-defence-replacemen-9679f.appspot.com",
  messagingSenderId: "22015373164",
  appId: "1:22015373164:web:096ce29d16fc9a85890d49"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// ================= STATES =================
const states = [
  "Abia","Adamawa","Akwa Ibom","Anambra","Bauchi","Bayelsa","Benue",
  "Borno","Cross River","Delta","Ebonyi","Edo","Ekiti","Enugu",
  "Gombe","Imo","Jigawa","Kaduna","Kano","Katsina","Kebbi","Kogi",
  "Kwara","Lagos","Nasarawa","Niger","Ogun","Ondo","Osun","Oyo",
  "Plateau","Rivers","Sokoto","Taraba","Yobe","Zamfara","FCT - Abuja"
];

window.addEventListener("DOMContentLoaded", () => {
  const stateSelect = document.getElementById("state");

  states.forEach((state) => {
    const option = document.createElement("option");
    option.value = state;
    option.textContent = state;
    stateSelect.appendChild(option);
  });
});

// ================= FORM SUBMISSION =================
const regForm = document.getElementById("regForm");

if (regForm) {
  regForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = {
      fullname: document.getElementById("fullname").value,
      replacementNo: document.getElementById("replacementNo").value,
      nin: document.getElementById("nin").value,
      state: document.getElementById("state").value,
      lga: document.getElementById("lga").value,
      nextOfKin: document.getElementById("nok").value,
      email: document.getElementById("email").value,
      address: document.getElementById("address").value,
      qualification: document.getElementById("qualification").value,
      maritalStatus: document.getElementById("marital").value,
      status: "Pending",
      timestamp: new Date()
    };

    try {
      await addDoc(collection(db, "nscdc_replacements"), data);

      const popup = document.getElementById("successPopup");
      popup.classList.add("show");
      setTimeout(() => popup.classList.remove("show"), 3000);

      document.getElementById("msg").innerText =
        "Application submitted successfully!";

      regForm.reset();

    } catch (error) {
      console.error("Submission error:", error);
      alert("Error submitting application.");
    }
  });
}

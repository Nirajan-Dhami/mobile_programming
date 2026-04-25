// Import Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.12.0/firebase-app.js";
import { getDatabase, ref, push, set } from "https://www.gstatic.com/firebasejs/12.12.0/firebase-database.js";

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyBZtmA5hG9eVjV_VwFIhPG6fbc8WG-c56o",
  authDomain: "marketx-3898c.firebaseapp.com",
  databaseURL: "https://marketx-3898c-default-rtdb.firebaseio.com",
  projectId: "marketx-3898c",
  storageBucket: "marketx-3898c.firebasestorage.app",
  messagingSenderId: "459847008986",
  appId: "1:459847008986:web:77f5454bfd8fc97cd15be3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// Handle form submission
document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const firstname = document.getElementById('firstname').value.trim();
  const lastname  = document.getElementById('lastname').value.trim();
  const phone     = document.getElementById('phone').value.trim();
  const email     = document.getElementById('email').value.trim();
  const address   = document.getElementById('address').value.trim();

  const msgEl = document.getElementById('message');

  // Create auto ID
  const newRef = push(ref(db, 'contacts'));

  set(newRef, {
    firstname,
    lastname,
    phone,
    email,
    address
  })
  .then(() => {
    msgEl.textContent = "Message sent successfully!";
    msgEl.className = "success";
    document.getElementById('contactForm').reset();
  })
  .catch((error) => {
    msgEl.textContent = "Error: " + error.message;
    msgEl.className = "error";
  });
});
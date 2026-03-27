// firebase-config.js

// TODO: Replace this with your actual Firebase Project Configuration snippet!!
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abcdef"
};

// Initialize Firebase SDKs directly (since this is a pure frontend without bundler, we use compat versions or modules depending on index.html)
// We will assume the script tags for firebase-app and firebase-firestore are loaded from CDN before this file.

if (typeof firebase !== 'undefined') {
    firebase.initializeApp(firebaseConfig);
    window.db = firebase.firestore();
    
    // Enable offline persistence for better resilience
    window.db.enablePersistence().catch(err => {
        console.warn("Persistence could not be enabled:", err);
    });

    console.log("Firebase App Initialized successfully!");
} else {
    console.error("Firebase SDK script tags are missing. Ensure firebase-app.js and firebase-firestore.js are loaded before firebase-config.js.");
}

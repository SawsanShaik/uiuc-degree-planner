// Which Firebase project the planner's accounts live in. These values aren't secrets: they only
// name the project, and every visitor's browser gets them. The Firestore security rules
// (firestore.rules) are what keep each person's data to themselves.
const firebaseConfig = {
  apiKey: "AIzaSyBPPFp1AIIJvyAXjMHJNYrrwFzQej8RgJM",
  authDomain: "uiuc-degree-planner.firebaseapp.com",
  projectId: "uiuc-degree-planner",
  storageBucket: "uiuc-degree-planner.firebasestorage.app",
  messagingSenderId: "854126021214",
  appId: "1:854126021214:web:0bd0494d0b22a9f7a402cf",
};

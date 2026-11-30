// Optional Google sign-in, shown at the end of the nav bar. Signed out, the planner keeps everything
// in this browser only, as it always has. Signed in, it also keeps a copy in Firestore, at
// users/<account id>, so the same plans and AP scores show up on every device:
// - the first sign-in copies this browser's plans and AP scores up to the empty account;
// - after that, signing in replaces this browser's copy with the account's (the account wins);
// - every change saved in the browser is then saved to the account too.
const signInArea = document.createElement("span");
signInArea.className = "account-area";
document.querySelector("nav").appendChild(signInArea);
const accountStatusText = document.createElement("span");
accountStatusText.className = "account-status";
accountStatusText.setAttribute("aria-live", "polite");

// The account document's fields, and the localStorage keys they copy.
const accountFields = { plans: "uiucDegreePlanner.plans", apExams: "uiucDegreePlanner.apExams" };

// Firebase's sign-in service, or null when the Firebase library couldn't load (no internet, or
// gstatic.com blocked): then there is no sign-in button and the planner works as before.
const auth = typeof firebase === "object" ? (firebase.initializeApp(firebaseConfig), firebase.auth()) : null;

// Who is signed in, but only once their account's data is in this browser. Until then nothing is
// saved to the account, so this browser's older copy can't overwrite it.
let syncedUser = null;

const signInProblems = {
  "auth/popup-blocked": "Your browser blocked the sign-in window. Allow pop-ups for this site and try again.",
  "auth/network-request-failed": "Couldn't reach Google. Check your internet connection and try again.",
  "auth/unauthorized-domain": "Sign-in isn't set up for this web address yet.",
};

function accountStatus(message) {
  accountStatusText.textContent = message;
}

function accountDocument(user) {
  return firebase.firestore().collection("users").doc(user.uid);
}

// This browser's plans and AP scores, as the text localStorage keeps (null when there are none).
function browserData() {
  return Object.fromEntries(Object.entries(accountFields).map(([field, key]) => [field, localStorage.getItem(key)]));
}

// Puts the account's plans and AP scores in this browser. Returns true if anything changed.
function writeToBrowser(accountData) {
  let changed = false;
  for (const [field, key] of Object.entries(accountFields)) {
    const text = accountData[field] ?? null;
    if (text !== localStorage.getItem(key)) {
      if (text === null) {
        localStorage.removeItem(key);
      } else {
        localStorage.setItem(key, text);
      }
      changed = true;
    }
  }
  return changed;
}

// Called by plan-storage.js and ap-credits.js after each save to the browser.
function saveToAccount() {
  if (!syncedUser) {
    return;
  }
  accountDocument(syncedUser).set(browserData())
    .then(() => accountStatus("Saved to your account."))
    .catch(() => accountStatus("Couldn't save to your account. Your changes are still saved in this browser."));
}

async function loadAccount(user) {
  accountStatus("Loading your plans…");
  try {
    const snapshot = await accountDocument(user).get();
    if (!snapshot.exists) {
      syncedUser = user;
      saveToAccount();
    } else if (writeToBrowser(snapshot.data())) {
      location.reload();
    } else {
      syncedUser = user;
      accountStatus("Your plans are saved to your account.");
    }
  } catch {
    accountStatus("Couldn't load your account. Changes are only saved in this browser for now.");
  }
}

// "Signed in as Sawsan [Sign out]", or a "Sign in with Google" button.
function showAccount(user) {
  signInArea.textContent = "";
  const button = document.createElement("button");
  button.type = "button";
  if (user) {
    signInArea.append(`Signed in as ${user.displayName ?? user.email} `);
    button.textContent = "Sign out";
    button.addEventListener("click", () => auth.signOut());
  } else {
    button.textContent = "Sign in with Google";
    button.addEventListener("click", signIn);
  }
  signInArea.append(button, " ", accountStatusText);
}

async function signIn() {
  try {
    await auth.signInWithPopup(new firebase.auth.GoogleAuthProvider());
  } catch (error) {
    if (error.code !== "auth/popup-closed-by-user" && error.code !== "auth/cancelled-popup-request") {
      accountStatus(signInProblems[error.code] ?? `Couldn't sign in (${error.code}).`);
    }
  }
}

// Runs when the page opens, and again on every sign-in and sign-out. Signing out leaves the plans
// in this browser, and stops saving them to the account.
auth?.onAuthStateChanged((user) => {
  syncedUser = null;
  accountStatus("");
  showAccount(user);
  if (user) {
    loadAccount(user);
  }
});

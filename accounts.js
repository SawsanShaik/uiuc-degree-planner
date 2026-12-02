// Optional Google sign-in, shown at the end of the nav bar. Signed out, the planner keeps everything
// in this browser only, as it always has. Signed in, it also keeps a copy in Firestore, at
// users/<account id>, so the same plans and AP scores show up on every device:
// - the first sign-in copies this browser's plans and AP scores up to the empty account;
// - after that, signing in replaces this browser's copy with the account's (the account wins);
// - every change saved in the browser is then saved to the account too.
const signInArea = document.createElement("span");
signInArea.className = "account-area";
document.querySelector("nav").appendChild(signInArea);
// Routine news ("Saved to your account.") goes in the account menu; problems ("Couldn't save…") show
// right in the nav bar, where they can't be missed.
const accountStatusText = document.createElement("p");
accountStatusText.className = "account-status";
accountStatusText.setAttribute("aria-live", "polite");
const accountProblemText = document.createElement("span");
accountProblemText.className = "account-problem";
accountProblemText.setAttribute("aria-live", "polite");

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
  accountProblemText.textContent = "";
}

function accountProblem(message) {
  accountProblemText.textContent = message;
  accountStatusText.textContent = "";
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
    .catch(() => accountProblem("Couldn't save to your account. Your changes are still saved in this browser."));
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
    accountProblem("Couldn't load your account. Changes are only saved in this browser for now.");
  }
}

// The menu the initial circle opens, or null when signed out.
let accountMenu = null;

// Signed out: a short "Sign in" button. Signed in: a circle with the person's initial, which opens a
// small menu with their name, how saving is going, and Sign out.
function showAccount(user) {
  signInArea.textContent = "";
  accountMenu = null;
  const button = document.createElement("button");
  button.type = "button";
  if (!user) {
    button.className = "sign-in";
    button.textContent = "Sign in";
    button.setAttribute("aria-label", "Sign in with Google");
    button.addEventListener("click", signIn);
    signInArea.append(accountProblemText, button);
    return;
  }
  const name = user.displayName ?? user.email;
  button.className = "account-initial";
  button.textContent = name.trim().charAt(0).toUpperCase();
  button.setAttribute("aria-label", `Account: ${name}`);
  button.setAttribute("aria-controls", "account-menu");
  button.setAttribute("aria-expanded", "false");

  accountMenu = document.createElement("div");
  accountMenu.id = "account-menu";
  accountMenu.className = "account-menu";
  accountMenu.hidden = true;
  const signedInAs = document.createElement("p");
  signedInAs.textContent = `Signed in as ${name}`;
  const signOut = document.createElement("button");
  signOut.type = "button";
  signOut.textContent = "Sign out";
  signOut.addEventListener("click", () => auth.signOut());
  accountMenu.append(signedInAs, accountStatusText, signOut);

  button.addEventListener("click", (event) => {
    event.stopPropagation(); // Otherwise the page's "clicked somewhere else" listener would close it right away.
    setAccountMenuOpen(accountMenu.hidden);
  });
  signInArea.append(accountProblemText, button, accountMenu);
}

function setAccountMenuOpen(open) {
  if (!accountMenu) {
    return;
  }
  accountMenu.hidden = !open;
  signInArea.querySelector(".account-initial").setAttribute("aria-expanded", String(open));
}

// The menu closes on a click anywhere outside it, or Esc.
document.addEventListener("click", (event) => {
  if (accountMenu && !accountMenu.contains(event.target)) {
    setAccountMenuOpen(false);
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setAccountMenuOpen(false);
  }
});

async function signIn() {
  try {
    await auth.signInWithPopup(new firebase.auth.GoogleAuthProvider());
  } catch (error) {
    if (error.code !== "auth/popup-closed-by-user" && error.code !== "auth/cancelled-popup-request") {
      accountProblem(signInProblems[error.code] ?? `Couldn't sign in (${error.code}).`);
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

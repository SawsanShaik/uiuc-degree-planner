// Keeps the student's AP exam scores in this browser's localStorage, shared by every plan, and
// works out the credit they earn from apExams (ap-exams.js). Saved as text, for example:
// {"tookNone":false,"exams":[{"name":"Calculus BC","score":"5"},{"name":"Physics C: Mechanics","score":"4"}]}
// "tookNone" is true when the student said they took no AP exams, so the tracker can tell that
// apart from not having entered any yet.
const apStorageKey = "uiucDegreePlanner.apExams";

// The score saved for a 1 or 2, which earns nothing.
const noCreditScores = ["1-2"];

// The saved AP exams, keeping only exams and scores apExams knows, each exam once.
// Returns null when nothing was ever saved, or it can't be read.
function loadApExams() {
  try {
    const saved = JSON.parse(localStorage.getItem(apStorageKey));
    if (saved === null || typeof saved !== "object") {
      return null;
    }
    const exams = [];
    for (const exam of Array.isArray(saved.exams) ? saved.exams : []) {
      const known = apExams.find((apExam) => apExam.name === exam?.name);
      const scoreKnown = known?.scores.some((score) => score.score === exam.score) || noCreditScores.includes(exam?.score);
      if (known && scoreKnown && !exams.some((kept) => kept.name === exam.name)) {
        exams.push({ name: exam.name, score: exam.score });
      }
    }
    return { tookNone: saved.tookNone === true && exams.length === 0, exams };
  } catch {
    return null;
  }
}

// Saves the AP exams. Returns false when the browser won't allow it, as some private windows do.
function storeApExams(saved) {
  try {
    localStorage.setItem(apStorageKey, JSON.stringify(saved));
    saveToAccount();
    return true;
  } catch {
    return false;
  }
}

// The courses one exam score earns, as [course, hours] pairs, or [] for no credit
// (a score of 1 or 2).
function apCredit(exam) {
  const apExam = apExams.find((known) => known.name === exam.name);
  return apExam?.scores.find((score) => score.score === exam.score)?.credit ?? [];
}

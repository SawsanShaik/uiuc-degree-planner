// The AP Credits page: add AP exams with their scores, see the credit each earns, remove them,
// or say you took none. Every change is saved right away (ap-credits.js), for every plan.
const apExamList = document.getElementById("ap-exam-list");
const apExamPicker = document.getElementById("ap-exam-picker");
const apScorePicker = document.getElementById("ap-score-picker");
const tookNoneButton = document.getElementById("took-no-ap-exams");
const tookNoneLine = document.getElementById("took-none-line");
const apStatus = document.getElementById("ap-status");

const savedAp = loadApExams() ?? { tookNone: false, exams: [] };

// "MATH 220 (5 hours), MATH 231 (3 hours)", or "No credit".
function describeCredit(credit) {
  if (credit.length === 0) {
    return "No credit";
  }
  return credit.map(([courseId, hours]) => `${courseId} (${hours} ${hours === 1 ? "hour" : "hours"})`).join(", ");
}

function saveAp(message) {
  apStatus.textContent = storeApExams(savedAp) ? message : "Couldn't save: your browser is blocking saving.";
  showApExams();
}

function makeExamItem(exam) {
  const item = document.createElement("li");
  item.className = "ap-exam";
  item.dataset.exam = exam.name;
  const name = document.createElement("span");
  name.className = "ap-exam-name";
  name.textContent = exam.name;
  const credit = document.createElement("span");
  credit.className = "ap-credit";
  credit.textContent = `→ ${describeCredit(apCredit(exam))}`;
  const remove = document.createElement("button");
  remove.type = "button";
  remove.textContent = "✕";
  remove.setAttribute("aria-label", `Remove ${exam.name}`);
  remove.addEventListener("click", () => {
    savedAp.exams = savedAp.exams.filter((kept) => kept !== exam);
    saveAp(`Removed ${exam.name}.`);
  });
  // To change a score, remove the exam with ✕ and add it again.
  const score = document.createElement("span");
  score.className = "ap-score";
  score.textContent = `Score: ${exam.score === "1-2" ? "1 or 2" : exam.score}`;
  item.append(name, score, credit, remove);
  return item;
}

// Redraws the list of exams, the exam dropdown (only exams not added yet), and the "none" button.
// An exam and score the student has picked but not added yet stay picked.
function showApExams() {
  const pickedExam = apExamPicker.value;
  const pickedScore = apScorePicker.value;
  apExamList.textContent = "";
  for (const exam of savedAp.exams) {
    apExamList.appendChild(makeExamItem(exam));
  }
  if (savedAp.exams.length === 0) {
    const empty = document.createElement("li");
    empty.className = "hint";
    empty.textContent = savedAp.tookNone ? "You said you took no AP exams." : "No AP exams added yet.";
    apExamList.appendChild(empty);
  }

  apExamPicker.textContent = "";
  const prompt = document.createElement("option");
  prompt.value = "";
  prompt.textContent = "Choose an exam";
  apExamPicker.appendChild(prompt);
  for (const apExam of apExams.filter((known) => !savedAp.exams.some((exam) => exam.name === known.name))) {
    const option = document.createElement("option");
    option.value = apExam.name;
    option.textContent = apExam.name;
    apExamPicker.appendChild(option);
  }
  tookNoneLine.hidden = savedAp.exams.length > 0 || savedAp.tookNone;
  if (!savedAp.exams.some((exam) => exam.name === pickedExam)) {
    apExamPicker.value = pickedExam;
  }
  showScoreChoices();
  if (apExamPicker.value === pickedExam) {
    apScorePicker.value = pickedScore;
  }
}

// Fills the score dropdown with the chosen exam's scores (Calculus BC's include its subscores),
// or leaves it empty and greyed out until an exam is chosen.
function showScoreChoices() {
  apScorePicker.textContent = "";
  const apExam = apExams.find((known) => known.name === apExamPicker.value);
  apScorePicker.disabled = !apExam;
  if (!apExam) {
    return;
  }
  const choices = [["", "Choose a score"], ...apExam.scores.map((score) => [score.score, score.score]), ["1-2", "1 or 2"]];
  for (const [value, label] of choices) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = label;
    apScorePicker.appendChild(option);
  }
}

apExamPicker.addEventListener("change", showScoreChoices);

document.getElementById("add-ap-exam").addEventListener("click", () => {
  if (apExamPicker.value === "" || apScorePicker.value === "") {
    apStatus.textContent = apExamPicker.value === "" ? "Choose an exam first." : "Choose your score first.";
    return;
  }
  savedAp.exams.push({ name: apExamPicker.value, score: apScorePicker.value });
  savedAp.tookNone = false;
  saveAp(`Added ${apExamPicker.value}.`);
});

tookNoneButton.addEventListener("click", () => {
  savedAp.tookNone = true;
  saveAp("Saved: no AP exams.");
});

showApExams();

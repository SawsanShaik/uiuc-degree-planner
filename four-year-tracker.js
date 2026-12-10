// Lets a student plan their four years: pick CS required courses and technical electives
// (from courses.js) in the "Add courses" box to put them in a plan's course bank, then drag
// them into semesters: 6, 8, or 10, for a plan 3, 4, or 5 years long.
const semesterNames = [
  "Year 1 Fall", "Year 1 Spring",
  "Year 2 Fall", "Year 2 Spring",
  "Year 3 Fall", "Year 3 Spring",
  "Year 4 Fall", "Year 4 Spring",
  "Year 5 Fall", "Year 5 Spring",
];

// How many years a plan can be ("Plan options" > Length), and the length a plan starts with.
const planLengths = [3, 4, 5];
const defaultYears = 4;

// How many semesters a plan has: two a year (Fall and Spring; no summers yet).
function semesterCount(plan = currentPlan()) {
  return plan.years * 2;
}

// The bank's columns, left to right: one per subject in courses.js (AE, BIOE, ..., TE) in
// alphabetical order, then the CS technical electives (a CS student picks at least 6 of them).
// Only the columns with courses waiting in them are shown.
const bankGroups = [
  ...[...new Set(courses.map((course) => course.id.split(" ")[0]))].sort()
    .map((subject) => ({ key: subject, name: subject })),
  { key: "tech-elective", name: "CS Tech Electives" },
];

// The search shows at most this many matching courses at once.
const maxSearchMatches = 5;

// Each course's prerequisite rules, read once from its sentence, like { "CS 128": [{ courseIds: ["CS 124", "CS 125"], ... }] }.
const prerequisitesByCourse = Object.fromEntries(
  courses.map((course) => [course.id, parsePrerequisites(course.prerequisiteText)]));

// The student's plans, as saved by plan-storage.js. Each plan has an id, a name, when it
// was last saved, and its placements: every course in the plan and where it is, either "bank"
// or a semester (a position in semesterNames), like { "CS 124": 0, "CS 425": "bank" }.
const savedPlans = loadSavedPlans() ?? { currentPlanId: null, plans: [] };
let lastSaveWorked = true;

function currentPlan() {
  return savedPlans.plans.find((plan) => plan.id === savedPlans.currentPlanId);
}

function planHasCourse(courseId) {
  return Object.hasOwn(currentPlan().placements, courseId);
}

// The prerequisite rules a course in this semester doesn't meet in the open plan. A rule is met by
// one of its courses in an earlier semester, or in the same semester when the rule allows it.
function unmetPrerequisites(courseId, semester) {
  const placements = currentPlan().placements;
  return prerequisitesByCourse[courseId].filter((rule) => !rule.courseIds.some((otherId) => {
    if (apCourseIds().includes(otherId)) {
      return true; // Earned by AP credit, before every semester.
    }
    const otherSemester = placements[otherId];
    return Number.isInteger(otherSemester) &&
      (otherSemester < semester || (rule.sameSemester && otherSemester === semester));
  }));
}

// Adds a line to a semester's course card for each prerequisite it is missing: red "Needs ..." for a
// requirement, grey "Recommended ..." for advice. Names the options already in the plan ("first"),
// or else the ones that could be added. Only a missing requirement makes the card's border red.
function addPrerequisiteWarnings(card, course, semester) {
  const unmet = unmetPrerequisites(course.id, semester);
  for (const rule of unmet) {
    const inPlan = rule.courseIds.filter((courseId) => planHasCourse(courseId));
    const addable = rule.courseIds.filter((courseId) => courses.some((known) => known.id === courseId));
    const line = document.createElement("p");
    line.className = rule.recommended ? "prerequisite-recommendation" : "prerequisite-warning";
    const start = rule.recommended ? "Recommended:" : "Needs";
    line.textContent = inPlan.length > 0
      ? `${start} ${inPlan.join(" or ")} first`
      : `${start} ${(addable.length > 0 ? addable : rule.courseIds).join(" or ")} (not in this plan)`;
    card.appendChild(line);
  }
  card.classList.toggle("missing-prerequisite", unmet.some((rule) => !rule.recommended));
}

// A plan saved before plans had a major, or with a major that no longer exists, is Computer Science.
const defaultMajorId = "computer-science";

// A new visitor's first plan assumes no major; later new plans copy the open plan's major.
const firstPlanMajorId = "undecided";

function currentMajor() {
  return majors.find((major) => major.id === currentPlan().majorId);
}

// The open plan's major's sample sequence: what "Select all default courses" selects. Where the
// sequence allows a choice, like MATH 221 or MATH 220, every option, so the student picks. Each course once.
function defaultCourseIds() {
  return [...new Set(currentMajor().semesters.flat(2))];
}

// Keeps only saved placements that still make sense: a course in courses.js, in the bank or
// in one of the plan's semesterTotal semesters. A plan saved in an older format, without
// placements, starts empty.
function cleanPlacements(placements, semesterTotal) {
  const cleaned = {};
  for (const course of courses) {
    const place = placements?.[course.id];
    const isSemester = Number.isInteger(place) && place >= 0 && place < semesterTotal;
    if (place === "bank" || isSemester) {
      cleaned[course.id] = place;
    }
  }
  return cleaned;
}

// Saves every plan, including which one is open, and updates the "Last saved" label.
function savePlans() {
  lastSaveWorked = storeSavedPlans(savedPlans);
  showPlanBar();
}

// Marks the open plan as just changed, then saves.
function saveCurrentPlan() {
  currentPlan().savedAt = new Date().toISOString();
  savePlans();
}

// Starts a new, empty plan and opens it. A blank name becomes "Plan 1", "Plan 2", ...
function createPlan(name) {
  const id = Math.max(0, ...savedPlans.plans.map((plan) => plan.id)) + 1;
  const majorId = savedPlans.plans.length > 0 ? currentPlan().majorId : firstPlanMajorId;
  savedPlans.plans.push({ id, name: name || nextDefaultPlanName(savedPlans.plans), majorId, years: defaultYears, placements: {} });
  savedPlans.currentPlanId = id;
  saveCurrentPlan();
}

// "1 hour", "3 hours", or "3–4 hours" for a course (or semester) whose hours can vary.
function describeHours(minHours, maxHours = minHours) {
  if (maxHours !== minHours) {
    return `${minHours}–${maxHours} hours`;
  }
  return minHours === 1 ? "1 hour" : minHours + " hours";
}

// Which bank column a course belongs in: its subject ("CS" for CS 124, "MATH" for MATH 221),
// or "tech-elective" for a CS technical elective like CS 411.
function bankGroupKey(course) {
  if (course.requirement === "technical elective") {
    return "tech-elective";
  }
  return course.id.split(" ")[0];
}

// What decides the hours of a course whose hours vary, from its Course Explorer description
// and the Class Schedule (where each section of a course lists its own hours).
function hoursExplanation(course) {
  const hours = describeHours(course.creditHours, course.maxCreditHours);
  if (course.id === "CS 397") {
    return `Individual study, ${hours}. You set it up with an instructor (it needs their consent), ` +
      "including how many hours it is worth.";
  }
  if (course.id === "CS 498") {
    return `Special topics, ${hours}. Each topic is its own section, and each section lists its own hours ` +
      "in that term's Class Schedule.";
  }
  return `${hours}, depending on the section you register for: each section lists its own hours in ` +
    "that term's Class Schedule. Ask your advisor which fits your plan.";
}

// The student's AP exams, as saved on the AP Credits page (null if never entered), read when the
// page opens or is shown again.
let savedAp = loadApExams();

// Every course the AP exams earn, as [course, hours] pairs, each course once.
function apCourses() {
  const earned = new Map();
  for (const exam of savedAp?.exams ?? []) {
    for (const [courseId, hours] of apCredit(exam)) {
      earned.set(courseId, (earned.get(courseId) ?? 0) + hours);
    }
  }
  return [...earned];
}

function apCourseIds() {
  return apCourses().map(([courseId]) => courseId);
}

// Fills the AP credit column: one line per course earned, its total hours, or what to do when
// there are none: add exams on the AP Credits page, or "No AP credit" if the student took none.
function showApCredit() {
  apList.textContent = "";
  const earned = apCourses();
  for (const [courseId, hours] of earned) {
    const item = document.createElement("li");
    item.className = "ap-course";
    item.dataset.apCourseId = courseId;
    const title = courses.find((course) => course.id === courseId)?.title;
    item.textContent = `${courseId} · ${describeHours(hours)}${title ? ` (${title})` : ""}`;
    apList.appendChild(item);
  }
  apHours.textContent = describeHours(earned.reduce((total, [, hours]) => total + hours, 0));
  if (earned.length === 0) {
    const hint = document.createElement("li");
    hint.className = "hint";
    if (savedAp?.tookNone) {
      hint.textContent = "No AP credit.";
    } else {
      const link = document.createElement("a");
      link.href = "ap-credits.html";
      link.textContent = "Add your AP exams";
      hint.append(link, " to count their credit here.");
    }
    apList.appendChild(hint);
  }
}

function makeHint(text) {
  const hint = document.createElement("li");
  hint.className = "hint";
  hint.textContent = text;
  return hint;
}

// A course card: "CS 124 · 3 hours" (or "CS 425 · 3–4 hours") in bold, with the title underneath.
// Which color a course card gets, by its subject: blue computing, green math and statistics,
// amber sciences, purple engineering. Any other subject (ECON, PSYC) stays grey.
const subjectKinds = {
  CS: "computing", IS: "computing",
  MATH: "math", STAT: "math",
  PHYS: "science", CHEM: "science", MCB: "science", ATMS: "science",
  ECE: "engineering", AE: "engineering", BIOE: "engineering", CEE: "engineering", IE: "engineering",
  ME: "engineering", MSE: "engineering", NE: "engineering", NPRE: "engineering", SE: "engineering",
  TAM: "engineering", ENG: "engineering", CHBE: "engineering",
};

function makeCourseItem(course) {
  const item = document.createElement("li");
  item.className = "course";
  const kind = subjectKinds[course.id.split(" ")[0]];
  if (kind) {
    item.classList.add(`kind-${kind}`);
  }
  item.draggable = true;
  item.dataset.courseId = course.id;
  const idAndHours = document.createElement("strong");
  idAndHours.textContent = `${course.id} · ${describeHours(course.creditHours, course.maxCreditHours)}`;
  const title = document.createElement("div");
  title.textContent = course.title;
  item.append(idAndHours, title);
  if (course.maxCreditHours !== course.creditHours) {
    item.append(makeHoursInfoButton(course));
  }
  item.append(makeDifficultyBadge(course));
  item.addEventListener("dragstart", (event) => {
    event.dataTransfer.setData("text/plain", course.id);
  });
  // Clicking a card (or pressing Enter on it) turns it red with a trash can; clicking it again undoes that.
  item.tabIndex = 0;
  item.addEventListener("click", () => toggleRemoveMode(item, course));
  item.addEventListener("keydown", (event) => {
    if (event.target === item && event.key === "Enter") {
      toggleRemoveMode(item, course);
    }
  });
  return item;
}

// The card currently showing its trash can, or null.
let cardInRemoveMode = null;

function toggleRemoveMode(card, course) {
  if (cardInRemoveMode === card) {
    leaveRemoveMode();
  } else {
    leaveRemoveMode();
    card.classList.add("remove-mode");
    card.appendChild(makeRemoveButton(course));
    cardInRemoveMode = card;
  }
}

function leaveRemoveMode() {
  if (cardInRemoveMode) {
    cardInRemoveMode.classList.remove("remove-mode");
    cardInRemoveMode.querySelector(".remove-course").remove();
    cardInRemoveMode = null;
  }
}

// The big trash can in the middle of a red card. Clicking it takes the course out of the plan.
function makeRemoveButton(course) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "remove-course";
  button.textContent = "🗑";
  button.setAttribute("aria-label", `Remove ${course.id} from this plan`);
  button.addEventListener("click", (event) => {
    event.stopPropagation(); // Otherwise the card would also see the click.
    removeCourse(course.id);
    showPlan();
    bankStatus.textContent = `Removed ${course.id} from this plan.`;
  });
  return button;
}

// The pill at the bottom of every card with the course's 1-10 difficulty (from grades.js): green
// for 1-3, amber for 4-7, red for 8-10, grey for a course with no grades since gradesFromYear.
function makeDifficultyBadge(course) {
  const difficulty = grades[course.id]?.difficulty ?? null;
  const badge = document.createElement("button");
  badge.type = "button";
  badge.className = "difficulty-badge";
  if (difficulty === null) {
    badge.textContent = "No grade data";
    badge.classList.add("no-data");
  } else {
    badge.textContent = `Difficulty ${difficulty}/10`;
    badge.classList.add(difficulty <= 3 ? "easier" : difficulty <= 7 ? "medium" : "harder");
  }
  badge.setAttribute("aria-label", `${badge.textContent}: show ${course.id} grades`);
  badge.setAttribute("aria-controls", "grades-box");
  badge.setAttribute("aria-expanded", "false");
  badge.addEventListener("click", (event) => {
    event.stopPropagation(); // Otherwise the card would turn red with its trash can.
    if (openGradesBadge === badge) {
      closeGradesBox();
    } else {
      openGradesBox(badge, course);
    }
  });
  return badge;
}

// An instructor or course with fewer students than this gets "may not be reliable".
const fewestReliableStudents = 100;
const pastInstructorsShown = 3;

// "2024-sp" -> "Spring 2024".
const termSeasons = { sp: "Spring", su: "Summer", fa: "Fall", wi: "Winter" };
function describeTerm(term) {
  const [year, season] = term.split("-");
  return `${termSeasons[season]} ${year}`;
}

function addLine(parent, text, className) {
  const line = document.createElement("p");
  line.textContent = text;
  if (className) {
    line.className = className;
  }
  parent.appendChild(line);
  return line;
}

// One instructor: "Pascaleff, James: 10/10 · 2.81 avg GPA · 909 students", then (when they apply)
// "Older data: taught it 2016-2018" and "Few students, may not be reliable" underneath.
// showLastTerm adds " · last Spring 2024", for past instructors.
function addInstructor(parent, summary, showLastTerm) {
  const item = document.createElement("li");
  const rating = summary.difficulty === null ? "" : `${summary.difficulty}/10 · `;
  const lastTerm = showLastTerm ? ` · last ${describeTerm(summary.lastTerm)}` : "";
  addLine(item, `${summary.name}: ${rating}${summary.averageGpa} avg GPA · ${summary.students.toLocaleString()} students${lastTerm}`);
  if (summary.older) {
    addLine(item, `Older data: taught it ${summary.firstTerm.slice(0, 4)}–${summary.lastTerm.slice(0, 4)}`, "grades-older");
  }
  if (summary.students < fewestReliableStudents) {
    addLine(item, "Few students, may not be reliable", "grades-warning");
  }
  parent.appendChild(item);
}

// Fills the grades box for a course: its difficulty and grades overall, everyone teaching it next
// term (all of them, the box scrolls), and past instructors (the top few, with "Show all").
function fillGradesBox(course, showAllPast) {
  gradesBox.textContent = "";
  const courseGrades = grades[course.id];
  const heading = document.createElement("h3");
  heading.textContent = `${course.id} · ${course.title}`;
  gradesBox.appendChild(heading);
  if (!courseGrades || courseGrades.students === 0) {
    addLine(gradesBox, `No grades since ${gradesFromYear} for this course.`, "hint");
  } else {
    addLine(gradesBox, `Difficulty ${courseGrades.difficulty}/10 · ${Math.round(courseGrades.aShare * 100)}% A's · ` +
      `${courseGrades.averageGpa} avg GPA · ${courseGrades.students.toLocaleString()} students since ${gradesFromYear}`);
    if (courseGrades.students < fewestReliableStudents) {
      addLine(gradesBox, "Few students, may not be reliable", "grades-warning");
    }
  }
  if (!courseGrades) {
    return;
  }

  const nextTermHeading = document.createElement("h4");
  nextTermHeading.textContent = `Teaching ${nextTermName}`;
  gradesBox.appendChild(nextTermHeading);
  const nextTerm = courseGrades.nextTerm;
  if (!nextTerm.offered) {
    addLine(gradesBox, `Not offered in ${nextTermName}.`, "hint");
  } else if (nextTerm.instructors.length === 0) {
    addLine(gradesBox, "Instructors not announced yet.", "hint");
  } else {
    const list = document.createElement("ul");
    for (const instructor of nextTerm.instructors) {
      if (instructor.grades) {
        addInstructor(list, instructor.grades, false);
      } else {
        const item = document.createElement("li");
        addLine(item, `${instructor.name}: new to this course, no grades yet`);
        list.appendChild(item);
      }
    }
    gradesBox.appendChild(list);
  }

  if (courseGrades.instructors.length > 0) {
    const pastHeading = document.createElement("h4");
    pastHeading.textContent = `Past instructors since ${gradesFromYear}`;
    gradesBox.appendChild(pastHeading);
    const list = document.createElement("ul");
    const shown = showAllPast ? courseGrades.instructors : courseGrades.instructors.slice(0, pastInstructorsShown);
    for (const instructor of shown) {
      addInstructor(list, instructor, true);
    }
    gradesBox.appendChild(list);
    if (shown.length < courseGrades.instructors.length) {
      const showAll = document.createElement("button");
      showAll.type = "button";
      showAll.className = "show-all-instructors";
      showAll.textContent = `Show all ${courseGrades.instructors.length} instructors`;
      showAll.addEventListener("click", (event) => {
        event.stopPropagation(); // The button is gone after the redraw, so the page would think the click was outside.
        fillGradesBox(course, true);
      });
      gradesBox.appendChild(showAll);
    }
  }
  addLine(gradesBox, "Average GPA is a hint, not a ranking. Averages include honors and online sections. " +
    "Grades: UIUC's public grade dataset.", "grades-note");
}

function openGradesBox(badge, course) {
  closeGradesBox();
  closeHoursInfo();
  fillGradesBox(course, false);
  gradesBox.hidden = false;
  const page = document.documentElement;
  const { left, top } = placeInfoBox(badge.getBoundingClientRect(),
    gradesBox.offsetWidth, gradesBox.offsetHeight, page.clientWidth, page.clientHeight);
  // placeInfoBox measures from the window's corner; the box is placed on the page, so add how far
  // the page is scrolled. Then it moves with the page and stays beside its course.
  gradesBox.style.left = left + window.scrollX + "px";
  gradesBox.style.top = top + window.scrollY + "px";
  badge.setAttribute("aria-expanded", "true");
  openGradesBadge = badge;
}

function closeGradesBox() {
  gradesBox.hidden = true;
  if (openGradesBadge) {
    openGradesBadge.setAttribute("aria-expanded", "false");
    openGradesBadge = null;
  }
}

// The small "i" in the top-right corner of a card whose hours vary. Clicking it opens the
// box that explains the hours; clicking it again closes it.
function makeHoursInfoButton(course) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "hours-info";
  button.textContent = "i";
  button.setAttribute("aria-label", `Why ${course.id} is ${describeHours(course.creditHours, course.maxCreditHours)}`);
  button.setAttribute("aria-controls", "hours-info-box");
  button.setAttribute("aria-expanded", "false");
  button.addEventListener("click", (event) => {
    event.stopPropagation(); // Otherwise the page's "clicked somewhere else" listener would close it right away.
    if (openHoursInfoButton === button) {
      closeHoursInfo();
    } else {
      openHoursInfo(button, course);
    }
  });
  return button;
}

// Where to put the info box, in pixels from the window's top-left corner, so it sits beside
// the "i" and never goes off the page: to the right if it fits, otherwise to the left, and
// moved up if it would run off the bottom.
function placeInfoBox(buttonRect, boxWidth, boxHeight, windowWidth, windowHeight) {
  const margin = 8;
  let left = buttonRect.right + margin;
  if (left + boxWidth > windowWidth - margin) {
    left = buttonRect.left - margin - boxWidth;
  }
  left = Math.max(margin, Math.min(left, windowWidth - margin - boxWidth));
  const top = Math.max(margin, Math.min(buttonRect.top, windowHeight - margin - boxHeight));
  return { left, top };
}

function openHoursInfo(button, course) {
  closeHoursInfo();
  hoursInfoBox.textContent = hoursExplanation(course);
  hoursInfoBox.hidden = false;
  const page = document.documentElement;
  const { left, top } = placeInfoBox(button.getBoundingClientRect(),
    hoursInfoBox.offsetWidth, hoursInfoBox.offsetHeight, page.clientWidth, page.clientHeight);
  hoursInfoBox.style.left = left + "px";
  hoursInfoBox.style.top = top + "px";
  button.setAttribute("aria-expanded", "true");
  openHoursInfoButton = button;
}

function closeHoursInfo() {
  hoursInfoBox.hidden = true;
  if (openHoursInfoButton) {
    openHoursInfoButton.setAttribute("aria-expanded", "false");
    openHoursInfoButton = null;
  }
}

// The courses whose number or title contains what the student typed, number matches first.
// "425", "cs 425", and "CS425" all find CS 425; "database" finds CS 411 Database Systems.
function searchCourses(query) {
  const typed = query.trim().toLowerCase();
  if (!typed) {
    return [];
  }
  const typedWithoutSpaces = typed.replaceAll(" ", "");
  const numberMatches = courses.filter((course) => course.id.toLowerCase().replace(" ", "").includes(typedWithoutSpaces));
  const titleMatches = courses.filter((course) => !numberMatches.includes(course) && course.title.toLowerCase().includes(typed));
  return [...numberMatches, ...titleMatches];
}

// Adds courses to the open plan's bank, skipping any it already has, and saves.
// Returns how many were added.
function addCourses(courseIds) {
  const newCourseIds = courseIds.filter((courseId) => !planHasCourse(courseId));
  if (newCourseIds.length > 0) {
    const placements = currentPlan().placements;
    for (const courseId of newCourseIds) {
      placements[courseId] = "bank";
    }
    saveCurrentPlan();
  }
  return newCourseIds.length;
}

// Takes a course out of the open plan, from the bank or from its semester, and saves.
function removeCourse(courseId) {
  delete currentPlan().placements[courseId];
  saveCurrentPlan();
}

// Moves a course to a semester (a position in semesterNames), or back to "bank", and saves.
// Only a course in the open plan can move.
function moveCourse(courseId, destination) {
  if (!planHasCourse(courseId)) {
    return;
  }
  currentPlan().placements[courseId] = destination;
  saveCurrentPlan();
  showPlan();
}

// Lets courses be dropped onto an area of the page.
function makeDropZone(area, destination) {
  area.addEventListener("dragover", (event) => event.preventDefault());
  area.addEventListener("drop", (event) => {
    event.preventDefault();
    moveCourse(event.dataTransfer.getData("text/plain"), destination);
  });
}

const semestersArea = document.getElementById("semesters");
// The AP credit column, left of Year 1 Fall: the courses the student's AP exams earn (from the
// AP Credits page). They count as taken before every semester. Filled by showApCredit.
const apBox = document.createElement("section");
apBox.className = "semester ap-credit-box";
const apHeading = document.createElement("h2");
apHeading.textContent = "AP Credit";
const apHours = document.createElement("p");
apHours.className = "semester-hours";
const apList = document.createElement("ul");
apBox.append(apHeading, apHours, apList);
semestersArea.appendChild(apBox);

const semesterBoxes = semesterNames.map((name, index) => {
  const box = document.createElement("section");
  box.className = "semester";
  box.dataset.semester = index;
  const heading = document.createElement("h2");
  heading.textContent = name;
  const hours = document.createElement("p");
  hours.className = "semester-hours";
  const difficulty = document.createElement("p");
  difficulty.className = "semester-difficulty";
  const list = document.createElement("ul");
  box.append(heading, hours, difficulty, list);
  semestersArea.appendChild(box);
  makeDropZone(box, index);
  return { box, hours, difficulty, list };
});

makeDropZone(document.getElementById("course-bank"), "bank");
const bankGroupsArea = document.getElementById("bank-groups");
bankGroupsArea.textContent = "";
const bankEmptyHint = document.getElementById("bank-empty");
const bankStatus = document.getElementById("bank-status");
const bankColumns = {};
const bankLists = {};
for (const group of bankGroups) {
  const column = document.createElement("div");
  column.className = "bank-group";
  column.dataset.group = group.key;
  const heading = document.createElement("h3");
  heading.textContent = group.name;
  const list = document.createElement("ul");
  column.append(heading, list);
  bankGroupsArea.appendChild(column);
  bankColumns[group.key] = column;
  bankLists[group.key] = list;
}

// The "Add courses" box. It covers the whole page, with the page dimmed around it. The student
// picks courses (they go in the Selected list at the top), then adds them all to the bank at once.
const addCoursesDialog = document.getElementById("add-courses-dialog");
const courseSearch = document.getElementById("course-search");
const searchMatchesList = document.getElementById("search-matches");
const selectedHeading = document.getElementById("selected-heading");
const selectedList = document.getElementById("selected-list");
const addSelectedButton = document.getElementById("add-selected");
const addStatus = document.getElementById("add-status");

// Courses picked in the box but not added to the bank yet, in the order they were picked.
// They stay picked if the box is closed and opened again.
let selectedCourseIds = [];

function selectCourses(courseIds) {
  const newCourseIds = courseIds.filter((courseId) => !planHasCourse(courseId) && !selectedCourseIds.includes(courseId));
  selectedCourseIds.push(...newCourseIds);
  return newCourseIds.length;
}

function unselectCourse(courseId) {
  selectedCourseIds = selectedCourseIds.filter((selectedId) => selectedId !== courseId);
}

// Redraws the Selected list and the Add button from selectedCourseIds.
function showSelectedCourses() {
  selectedList.textContent = "";
  selectedHeading.textContent = `Selected (${selectedCourseIds.length})`;
  if (selectedCourseIds.length === 0) {
    selectedList.appendChild(makeHint("Nothing selected yet. Search below and click a course to select it."));
  }
  for (const courseId of selectedCourseIds) {
    const item = document.createElement("li");
    item.className = "selected-course";
    item.textContent = courseId;
    const unselectButton = document.createElement("button");
    unselectButton.type = "button";
    unselectButton.textContent = "✕";
    unselectButton.setAttribute("aria-label", `Unselect ${courseId}`);
    unselectButton.addEventListener("click", () => {
      unselectCourse(courseId);
      addStatus.textContent = "";
      showAddCoursesDialog();
    });
    item.appendChild(unselectButton);
    selectedList.appendChild(item);
  }
  const count = selectedCourseIds.length;
  addSelectedButton.disabled = count === 0;
  addSelectedButton.textContent = count === 0 ? "Add to course bank" : `Add ${count} ${count === 1 ? "course" : "courses"} to course bank`;
}

// One search result: a button that selects the course (or unselects it, if it is selected
// already), or a greyed-out one if the plan has it.
function makeSearchMatch(course) {
  const item = document.createElement("li");
  const button = document.createElement("button");
  button.type = "button";
  button.dataset.matchId = course.id;
  button.textContent = `${course.id} · ${course.title} · ${describeHours(course.creditHours, course.maxCreditHours)}`;
  if (planHasCourse(course.id)) {
    button.disabled = true;
    button.textContent += " (already in this plan)";
  } else {
    const isSelected = selectedCourseIds.includes(course.id);
    button.setAttribute("aria-pressed", String(isSelected));
    if (isSelected) {
      button.textContent = "✓ " + button.textContent;
    }
  }
  button.addEventListener("click", () => toggleSelected(course.id));
  item.appendChild(button);
  return item;
}

function toggleSelected(courseId) {
  if (selectedCourseIds.includes(courseId)) {
    unselectCourse(courseId);
  } else {
    selectCourses([courseId]);
  }
  addStatus.textContent = "";
  showAddCoursesDialog();
}

// Redraws the list under the search box from what is typed in it.
function showSearchMatches() {
  searchMatchesList.textContent = "";
  const query = courseSearch.value.trim();
  if (!query) {
    return;
  }
  const matches = searchCourses(query);
  if (matches.length === 0) {
    searchMatchesList.appendChild(makeHint(`No courses match "${query}".`));
    return;
  }
  for (const course of matches.slice(0, maxSearchMatches)) {
    searchMatchesList.appendChild(makeSearchMatch(course));
  }
  const moreCount = matches.length - maxSearchMatches;
  if (moreCount > 0) {
    searchMatchesList.appendChild(makeHint(`${moreCount} more: keep typing to narrow it down.`));
  }
}

function showAddCoursesDialog() {
  selectedCourseIds = selectedCourseIds.filter((courseId) => !planHasCourse(courseId));
  showSelectedCourses();
  showSearchMatches();
}

document.getElementById("open-add-courses").addEventListener("click", () => {
  addStatus.textContent = "";
  showAddCoursesDialog();
  addCoursesDialog.showModal();
  courseSearch.focus();
});
document.getElementById("close-add-courses").addEventListener("click", () => addCoursesDialog.close());
// A click on the dimmed area around the box lands on the dialog itself, not on anything inside it.
addCoursesDialog.addEventListener("click", (event) => {
  if (event.target === addCoursesDialog) {
    addCoursesDialog.close();
  }
});

courseSearch.addEventListener("input", showSearchMatches);
// Enter selects the first match that isn't in the plan or selected yet.
courseSearch.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    const firstNewMatch = searchCourses(courseSearch.value)
      .slice(0, maxSearchMatches)
      .find((course) => !planHasCourse(course.id) && !selectedCourseIds.includes(course.id));
    if (firstNewMatch) {
      toggleSelected(firstNewMatch.id);
    }
  }
});

const selectDefaultButton = document.getElementById("select-default-courses");
selectDefaultButton.addEventListener("click", () => {
  const selectedCount = selectCourses(defaultCourseIds());
  const majorName = currentMajor().name;
  showAddCoursesDialog();
  if (selectedCount === 0) {
    addStatus.textContent = `All the default ${majorName} courses are already in this plan or selected.`;
  } else {
    addStatus.textContent = `Selected ${selectedCount} default ${majorName} ${selectedCount === 1 ? "course" : "courses"}.`;
  }
});

addSelectedButton.addEventListener("click", () => {
  const addedCount = addCourses(selectedCourseIds);
  selectedCourseIds = [];
  showPlan();
  addStatus.textContent = `Added ${addedCount} ${addedCount === 1 ? "course" : "courses"} to the course bank.`;
  courseSearch.focus();
});

// One info box, shared by every "i". It is drawn on top of the whole page (not inside a
// column), so the scrolling electives column can't cut it off.
const hoursInfoBox = document.createElement("div");
hoursInfoBox.id = "hours-info-box";
hoursInfoBox.className = "hours-info-box";
hoursInfoBox.hidden = true;
document.body.appendChild(hoursInfoBox);
let openHoursInfoButton = null;

// One grades box, shared by every difficulty badge, drawn on top of the page and moving with it,
// so scrolling the page keeps it beside its course. It scrolls inside when a course has many instructors.
const gradesBox = document.createElement("div");
gradesBox.id = "grades-box";
gradesBox.className = "grades-box";
gradesBox.hidden = true;
document.body.appendChild(gradesBox);
let openGradesBadge = null;

// The box closes when the student clicks anywhere else, presses Esc, scrolls (the page or
// a column, so it never floats away from its card), or resizes the window.
// A red card goes back to normal the same way, on a click anywhere else or Esc.
document.addEventListener("click", (event) => {
  if (!hoursInfoBox.contains(event.target)) {
    closeHoursInfo();
  }
  if (!gradesBox.contains(event.target)) {
    closeGradesBox();
  }
  if (cardInRemoveMode && !cardInRemoveMode.contains(event.target)) {
    leaveRemoveMode();
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && openGradesBadge) {
    const badge = openGradesBadge;
    closeGradesBox();
    badge.focus();
  } else if (event.key === "Escape" && openHoursInfoButton) {
    const button = openHoursInfoButton;
    closeHoursInfo();
    button.focus();
  } else if (event.key === "Escape" && cardInRemoveMode) {
    const card = cardInRemoveMode;
    leaveRemoveMode();
    card.focus();
  }
});
// The grades box stays open while the page scrolls (it moves with the page) and while scrolling inside it,
// but closes when a column scrolls on its own (like CS Tech Electives), which slides its card away.
document.addEventListener("scroll", (event) => {
  closeHoursInfo();
  if (event.target !== document && !gradesBox.contains(event.target)) {
    closeGradesBox();
  }
}, true);
window.addEventListener("resize", () => {
  closeHoursInfo();
  closeGradesBox();
});

const planPicker = document.getElementById("plan-picker");
const saveStatus = document.getElementById("save-status");
const planNameForm = document.getElementById("plan-name-form");
const planNameLabel = document.getElementById("plan-name-label");
const planNameInput = document.getElementById("plan-name");
const planNameSubmit = document.getElementById("plan-name-submit");
let planNameFormIsForRename = false;

// "2:41 PM" for today, "Nov 8, 2:41 PM" for an earlier day.
function describeSaveTime(savedAt) {
  const time = savedAt.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  if (savedAt.toDateString() === new Date().toDateString()) {
    return time;
  }
  return `${savedAt.toLocaleDateString([], { month: "short", day: "numeric" })}, ${time}`;
}

// Redraws the plan dropdown and the "Last saved" label.
function showPlanBar() {
  planPicker.textContent = "";
  for (const plan of savedPlans.plans) {
    const option = document.createElement("option");
    option.value = plan.id;
    option.textContent = plan.name;
    planPicker.appendChild(option);
  }
  planPicker.value = savedPlans.currentPlanId;
  majorPicker.value = currentPlan().majorId;
  selectDefaultButton.textContent = `Select all default ${currentMajor().name} courses`;
  // A major with no sample sequence (Undecided) gets a hint instead of the button.
  const hasSampleSequence = currentMajor().semesters.length > 0;
  document.getElementById("default-courses-row").hidden = !hasSampleSequence;
  document.getElementById("undecided-hint").hidden = hasSampleSequence;

  const savedAt = new Date(currentPlan().savedAt);
  if (!lastSaveWorked) {
    saveStatus.textContent = "Couldn't save: changes will be lost when you leave this page.";
  } else if (isNaN(savedAt)) {
    saveStatus.textContent = "Not saved yet";
  } else {
    saveStatus.textContent = `Last saved ${describeSaveTime(savedAt)}`;
  }
}

function showPlanNameForm(forRename) {
  planNameFormIsForRename = forRename;
  planNameLabel.textContent = forRename ? "New name:" : "Name (optional):";
  planNameSubmit.textContent = forRename ? "Rename" : "Create";
  planNameInput.value = forRename ? currentPlan().name : "";
  planNameForm.hidden = false;
  planNameInput.focus();
}

function hidePlanNameForm() {
  planNameForm.hidden = true;
}

// "Clear semesters": every course in a semester goes back to the Course Bank (none are deleted),
// with an Undo that puts each one back where it was.
const clearStatus = document.getElementById("clear-status");
document.getElementById("clear-semesters").addEventListener("click", () => {
  const plan = currentPlan();
  const where = Object.entries(plan.placements).filter(([, semester]) => semester !== "bank");
  if (where.length === 0) {
    clearStatus.textContent = "The semesters are already empty.";
    return;
  }
  for (const [courseId] of where) {
    plan.placements[courseId] = "bank";
  }
  saveCurrentPlan();
  showPlan();
  clearStatus.textContent = `Moved ${where.length} ${where.length === 1 ? "course" : "courses"} back to the Course Bank. `;
  const undo = document.createElement("button");
  undo.type = "button";
  undo.className = "pill";
  undo.textContent = "Undo";
  undo.addEventListener("click", () => {
    // Only courses still in the plan's bank go back (one removed or moved since stays where it is).
    for (const [courseId, semester] of where) {
      if (plan.placements[courseId] === "bank") {
        plan.placements[courseId] = semester;
      }
    }
    saveCurrentPlan();
    showPlan();
    clearStatus.textContent = "Put the courses back in their semesters.";
  });
  clearStatus.appendChild(undo);
});

// "Clear course bank": after an "Are you sure?" box, takes every course waiting in the Course Bank
// out of the plan. Courses in semesters stay. They can be added back with "+ Add courses".
const clearBankDialog = document.getElementById("clear-bank-dialog");

// The open plan's courses that are in the bank, not in a semester.
function bankCourseIdsInPlan() {
  const placements = currentPlan().placements;
  return Object.keys(placements).filter((courseId) => placements[courseId] === "bank");
}

// "1 course", "2 courses".
function courseCount(number) {
  return `${number} ${number === 1 ? "course" : "courses"}`;
}

document.getElementById("clear-bank").addEventListener("click", () => {
  const count = bankCourseIdsInPlan().length;
  if (count === 0) {
    bankStatus.textContent = "The Course Bank is already empty.";
    return;
  }
  document.getElementById("clear-bank-question").textContent =
    `Remove ${courseCount(count)}? Courses in semesters stay.`;
  clearBankDialog.showModal();
});

document.getElementById("cancel-clear-bank").addEventListener("click", () => clearBankDialog.close());

document.getElementById("confirm-clear-bank").addEventListener("click", () => {
  const bankCourseIds = bankCourseIdsInPlan();
  for (const courseId of bankCourseIds) {
    delete currentPlan().placements[courseId];
  }
  saveCurrentPlan();
  showPlan();
  bankStatus.textContent = `Removed ${courseCount(bankCourseIds.length)} from the Course Bank.`;
  clearBankDialog.close();
});

document.getElementById("new-plan").addEventListener("click", () => showPlanNameForm(false));
// "Plan options ▾" opens a small menu (Rename plan, Clear semesters, Clear course bank). Picking
// an item, clicking anywhere else, or pressing Esc closes it.
const planOptionsButton = document.getElementById("plan-options-button");
const planOptionsMenu = document.getElementById("plan-options-menu");

function setPlanOptionsOpen(open) {
  planOptionsMenu.hidden = !open;
  planOptionsButton.setAttribute("aria-expanded", String(open));
}

planOptionsButton.addEventListener("click", (event) => {
  event.stopPropagation(); // Otherwise the "clicked somewhere else" listener below would close it right away.
  setPlanOptionsOpen(planOptionsMenu.hidden);
});
// Picking one of the menu's buttons closes it; clicking the Length dropdown keeps it open.
planOptionsMenu.addEventListener("click", (event) => {
  if (event.target.closest("button")) {
    setPlanOptionsOpen(false);
  }
});
document.addEventListener("click", (event) => {
  if (!planOptionsMenu.contains(event.target)) {
    setPlanOptionsOpen(false);
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !planOptionsMenu.hidden) {
    setPlanOptionsOpen(false);
    planOptionsButton.focus();
  }
});

// "Length: [4 years ▾]" in the Plan options menu. A shorter plan sends the courses in its
// removed semesters back to the Course Bank, so nothing is lost.
const planLengthPicker = document.getElementById("plan-length");

function setPlanLength(years) {
  const plan = currentPlan();
  if (plan.years === years) {
    return;
  }
  plan.years = years;
  const moved = Object.keys(plan.placements)
    .filter((courseId) => plan.placements[courseId] !== "bank" && plan.placements[courseId] >= semesterCount());
  for (const courseId of moved) {
    plan.placements[courseId] = "bank";
  }
  saveCurrentPlan();
  showPlan();
  clearStatus.textContent = `This plan is now ${years} years (${semesterCount()} semesters).`;
  if (moved.length > 0) {
    clearStatus.textContent += ` Moved ${courseCount(moved.length)} back to the Course Bank.`;
  }
}

planLengthPicker.addEventListener("change", () => {
  setPlanLength(Number(planLengthPicker.value));
  setPlanOptionsOpen(false);
});

document.getElementById("rename-plan").addEventListener("click", () => showPlanNameForm(true));
document.getElementById("cancel-plan-name").addEventListener("click", hidePlanNameForm);

planNameForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = planNameInput.value.trim();
  if (!planNameFormIsForRename) {
    createPlan(name);
    showPlan();
  } else if (name) {
    currentPlan().name = name;
    saveCurrentPlan();
  }
  hidePlanNameForm();
});

// The major dropdown lists every major; choosing one changes only the open plan's major
// (what "Select all default courses" adds), not the courses already in the plan.
const majorPicker = document.getElementById("major-picker");
for (const major of majors) {
  const option = document.createElement("option");
  option.value = major.id;
  option.textContent = major.name;
  majorPicker.appendChild(option);
}

majorPicker.addEventListener("change", () => {
  currentPlan().majorId = majorPicker.value;
  saveCurrentPlan();
});

planPicker.addEventListener("change", () => {
  clearStatus.textContent = ""; // Its Undo belongs to the plan being left.
  savedPlans.currentPlanId = Number(planPicker.value);
  hidePlanNameForm();
  savePlans();
  showPlan();
});

// A semester's 1-10 difficulty from its points (each rated course's difficulty times its hours,
// added up), by where they fall among the majors' sample semesters: 10 is as heavy as the heaviest
// tenth of them, 1 as light as the lightest tenth. null for a semester with no rated courses.
function semesterDifficulty(points) {
  if (points === 0) {
    return null;
  }
  const heavier = sampleSemesterPoints.filter((samplePoints) => samplePoints > points).length;
  return Math.max(1, 10 - Math.floor((heavier / sampleSemesterPoints.length) * 10));
}

// The pill under a semester's navy strip: "Semester 7/10", colored like the course badges,
// with the points behind it in its tooltip. Hidden when the semester has no rated courses.
function showSemesterDifficulty(pill, points) {
  const difficulty = semesterDifficulty(points);
  pill.hidden = difficulty === null;
  pill.classList.remove("easier", "medium", "harder");
  if (difficulty !== null) {
    pill.textContent = `Semester ${difficulty}/10`;
    pill.classList.add(difficulty <= 3 ? "easier" : difficulty <= 7 ? "medium" : "harder");
    pill.title = `${points} difficulty points (each course's difficulty times its hours, added up)`;
  }
}

// The numbers in the navy band: hours in the plan's semesters ("64", or "64–67" when some courses
// hours vary), how many semesters, and how many courses are missing a prerequisite.
function showPlanStats(semesterHours) {
  const shown = semesterHours.slice(0, semesterCount());
  const minHours = shown.reduce((total, hours) => total + hours.min, 0);
  const maxHours = shown.reduce((total, hours) => total + hours.max, 0);
  document.getElementById("stat-hours").textContent = minHours === maxHours ? minHours : `${minHours}–${maxHours}`;
  document.getElementById("stat-hours-label").textContent = maxHours === 1 ? "hour planned" : "hours planned";
  document.getElementById("stat-semesters").textContent = semesterCount();
  const warnings = document.querySelectorAll("#semesters .missing-prerequisite").length;
  document.getElementById("stat-warnings").textContent = warnings;
  document.getElementById("stat-warnings-label").textContent =
    warnings === 1 ? "prerequisite warning" : "prerequisite warnings";
}

// Redraws the bank, every semester, and the search results from the open plan.
function showPlan() {
  closeHoursInfo();
  closeGradesBox(); // Its badge is about to be redrawn.
  cardInRemoveMode = null; // Its card is about to be redrawn.
  bankStatus.textContent = "";
  const placements = currentPlan().placements;
  const semesterHours = semesterNames.map(() => ({ min: 0, max: 0 }));
  const semesterPoints = semesterNames.map(() => 0);
  for (const box of semesterBoxes) {
    box.list.textContent = "";
  }
  for (const list of Object.values(bankLists)) {
    list.textContent = "";
  }

  for (const course of courses.filter((course) => planHasCourse(course.id))) {
    const semester = placements[course.id];
    if (semester === "bank") {
      bankLists[bankGroupKey(course)].appendChild(makeCourseItem(course));
    } else {
      const card = makeCourseItem(course);
      addPrerequisiteWarnings(card, course, semester);
      semesterBoxes[semester].list.appendChild(card);
      semesterHours[semester].min += course.creditHours;
      semesterHours[semester].max += course.maxCreditHours;
      semesterPoints[semester] += (grades[course.id]?.difficulty ?? 0) * course.creditHours;
    }
  }

  semesterBoxes.forEach((box, index) => {
    box.box.hidden = index >= semesterCount(); // Only the plan's own semesters show.
    box.hours.textContent = describeHours(semesterHours[index].min, semesterHours[index].max);
    showSemesterDifficulty(box.difficulty, semesterPoints[index]);
    if (box.list.children.length === 0) {
      box.list.appendChild(makeHint("Drop courses here"));
    }
  });
  planLengthPicker.value = String(currentPlan().years); // Plan options > Length shows this plan's length.
  showPlanStats(semesterHours);
  // Only the columns with courses waiting in them are shown.
  for (const group of bankGroups) {
    bankColumns[group.key].hidden = bankLists[group.key].children.length === 0;
  }
  if (Object.keys(placements).length === 0) {
    bankEmptyHint.textContent = "This plan's bank is empty. Click \"+ Add courses\" to add some.";
  } else {
    bankEmptyHint.textContent = "Every course in this plan is in a semester.";
  }
  bankEmptyHint.hidden = Object.values(bankColumns).some((column) => !column.hidden);
  showAddCoursesDialog();
  showApCredit();
}

// Coming back to this page with the browser's Back button can show a copy kept from before the
// AP Credits page changed the scores, so read them again and redraw.
window.addEventListener("pageshow", (event) => {
  if (event.persisted) {
    savedAp = loadApExams();
    showPlan();
  }
});

// Opening the page: tidy up whatever was saved, then open the last plan used,
// or start a first plan if there are none.
savedPlans.plans = savedPlans.plans
  .filter((plan) => Number.isInteger(plan?.id))
  .map((plan) => {
    // Plans saved before Length existed are 4 years long.
    const years = planLengths.includes(plan.years) ? plan.years : defaultYears;
    return {
      id: plan.id,
      name: typeof plan.name === "string" && plan.name.trim() ? plan.name : "Untitled plan",
      majorId: majors.some((major) => major.id === plan.majorId) ? plan.majorId : defaultMajorId,
      years,
      placements: cleanPlacements(plan.placements, years * 2),
      savedAt: plan.savedAt,
    };
  });
if (savedPlans.plans.length === 0) {
  createPlan("");
} else {
  if (!currentPlan()) {
    savedPlans.currentPlanId = savedPlans.plans[0].id;
  }
  showPlanBar();
}
showPlan();

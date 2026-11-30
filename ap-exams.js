// The credit UIUC gives for each AP exam score, from the 2025-2026 table at
// https://citl.illinois.edu/advanced-placement-ap-credit-2025 (Calculus uses the Grainger College
// of Engineering rows, since every major in the planner is in Grainger). Check it each year.
// Each score lists the courses it credits as [course, hours]. A course like "PHYS 1--" is general
// credit in that subject, not a specific course: it counts toward hours but meets no prerequisite.
// A score that isn't listed (1, 2, and sometimes 3) earns no credit.
const apExams = [
  { name: "African American Studies", scores: [
    { score: "3", credit: [["AFRO 100", 3]] }, { score: "4", credit: [["AFRO 100", 3]] }, { score: "5", credit: [["AFRO 100", 3]] },
  ] },
  { name: "AP Research", scores: [
    { score: "3", credit: [["LAS 1--", 3]] }, { score: "4", credit: [["LAS 1--", 3]] }, { score: "5", credit: [["LAS 1--", 3]] },
  ] },
  { name: "AP Seminar", scores: [
    { score: "3", credit: [["LAS 1--", 3]] }, { score: "4", credit: [["LAS 1--", 3]] }, { score: "5", credit: [["LAS 1--", 3]] },
  ] },
  { name: "Art History", scores: [
    { score: "3", credit: [["ART 1--", 3]] }, { score: "4", credit: [["ART 1--", 3]] }, { score: "5", credit: [["ART 1--", 3]] },
  ] },
  { name: "Art: 2-D Art and Design", scores: [
    { score: "3", credit: [["ART 105", 3]] }, { score: "4", credit: [["ART 105", 3]] }, { score: "5", credit: [["ART 105", 3]] },
  ] },
  { name: "Art: 3-D Art and Design", scores: [
    { score: "3", credit: [["ART 104", 3]] }, { score: "4", credit: [["ART 104", 3]] }, { score: "5", credit: [["ART 104", 3]] },
  ] },
  { name: "Art: Drawing", scores: [
    { score: "3", credit: [["ART 102", 3]] }, { score: "4", credit: [["ART 102", 3]] }, { score: "5", credit: [["ART 102", 3]] },
  ] },
  { name: "Biology", scores: [
    { score: "3", credit: [["IB 100", 3]] }, { score: "4", credit: [["IB 100", 3]] },
    { score: "5", credit: [["IB 150", 4], ["MCB 150", 4]] },
  ] },
  { name: "Calculus AB", scores: [
    { score: "3", credit: [["MATH 234", 4]] }, { score: "4", credit: [["MATH 220", 5]] }, { score: "5", credit: [["MATH 220", 5]] },
  ] },
  { name: "Calculus BC", scores: [
    { score: "3, AB subscore 1-3 or none", credit: [["MATH 234", 4]] },
    { score: "3, AB subscore 4", credit: [["MATH 220", 5]] },
    { score: "3, AB subscore 5", credit: [["MATH 220", 5]] },
    { score: "4", credit: [["MATH 220", 5], ["MATH 231", 3]] },
    { score: "5", credit: [["MATH 220", 5], ["MATH 231", 3]] },
  ] },
  { name: "Chemistry", scores: [
    { score: "3", credit: [["CHEM 102", 3]] },
    { score: "4", credit: [["CHEM 102", 3], ["CHEM 104", 3]] }, { score: "5", credit: [["CHEM 102", 3], ["CHEM 104", 3]] },
  ] },
  { name: "Chinese Language and Culture", scores: [
    { score: "3", credit: [["CHIN 2--", 5]] },
    { score: "4", credit: [["CHIN 203", 5], ["CHIN 204", 5]] },
    { score: "5", credit: [["CHIN 203", 5], ["CHIN 204", 5], ["CHIN 305", 5], ["CHIN 306", 5]] },
  ] },
  { name: "Computer Science A", scores: [
    { score: "3", credit: [["CS 105", 3]] }, { score: "4", credit: [["CS 101", 3]] }, { score: "5", credit: [["CS 101", 3]] },
  ] },
  { name: "Computer Science Principles", scores: [
    { score: "3", credit: [["CS 102", 4]] }, { score: "4", credit: [["CS 102", 4]] }, { score: "5", credit: [["CS 105", 3]] },
  ] },
  { name: "Economics: Macro", scores: [
    { score: "3", credit: [["ECON 1--", 3]] }, { score: "4", credit: [["ECON 1--", 3]] }, { score: "5", credit: [["ECON 103", 3]] },
  ] },
  { name: "Economics: Micro", scores: [
    { score: "3", credit: [["ECON 1--", 3]] }, { score: "4", credit: [["ECON 1--", 3]] }, { score: "5", credit: [["ECON 102", 3]] },
  ] },
  { name: "English Language and Composition", scores: [
    { score: "3", credit: [["RHET 1--", 3]] }, { score: "4", credit: [["RHET 105", 4]] }, { score: "5", credit: [["RHET 105", 4]] },
  ] },
  { name: "English Literature and Composition", scores: [
    { score: "3", credit: [["RHET 1--", 3]] }, { score: "4", credit: [["RHET 105", 4]] }, { score: "5", credit: [["RHET 105", 4]] },
  ] },
  { name: "Environmental Science", scores: [
    { score: "3", credit: [["NRES 1--", 3]] }, { score: "4", credit: [["NRES 100", 3]] }, { score: "5", credit: [["NRES 100", 3]] },
  ] },
  { name: "French Language and Culture", scores: [
    { score: "3", credit: [["FR 103", 4]] },
    { score: "4", credit: [["FR 103", 4], ["FR 104", 4], ["FR 205", 2]] },
    { score: "5", credit: [["FR 103", 4], ["FR 104", 4], ["FR 205", 2], ["FR 207", 3]] },
  ] },
  { name: "German Language and Culture", scores: [
    { score: "3", credit: [["GER 103", 4], ["GER 104", 4]] },
    { score: "4", credit: [["GER 103", 4], ["GER 104", 4], ["GER 211", 3]] },
    { score: "5", credit: [["GER 103", 4], ["GER 104", 4], ["GER 211", 3]] },
  ] },
  { name: "Government and Politics: Comparative", scores: [
    { score: "3", credit: [["PS 1--", 3]] }, { score: "4", credit: [["PS 1--", 3]] }, { score: "5", credit: [["PS 240", 3]] },
  ] },
  { name: "Government and Politics: U.S.", scores: [
    { score: "3", credit: [["PS 1--", 3]] }, { score: "4", credit: [["PS 101", 3]] }, { score: "5", credit: [["PS 101", 3]] },
  ] },
  { name: "History: European", scores: [
    { score: "3", credit: [["HIST 1--", 3]] }, { score: "4", credit: [["HIST 1--", 3]] }, { score: "5", credit: [["HIST 142", 3]] },
  ] },
  { name: "History: U.S.", scores: [
    { score: "3", credit: [["HIST 1--", 3]] }, { score: "4", credit: [["HIST 1--", 3]] }, { score: "5", credit: [["HIST 1--", 3]] },
  ] },
  { name: "History: World", scores: [
    { score: "3", credit: [["HIST 1--", 3]] }, { score: "4", credit: [["HIST 1--", 3]] }, { score: "5", credit: [["HIST 100", 3]] },
  ] },
  { name: "Human Geography", scores: [
    { score: "3", credit: [["GGIS 1--", 3]] }, { score: "4", credit: [["GGIS 104", 4]] }, { score: "5", credit: [["GGIS 104", 4]] },
  ] },
  { name: "Italian Language and Culture", scores: [
    { score: "3", credit: [["ITAL 102", 4]] }, { score: "4", credit: [["ITAL 103", 4]] },
    { score: "5", credit: [["ITAL 103", 4], ["ITAL 104", 4]] },
  ] },
  { name: "Japanese Language and Culture", scores: [
    { score: "3", credit: [["JAPN 2--", 5]] },
    { score: "4", credit: [["JAPN 203", 5], ["JAPN 204", 5]] },
    { score: "5", credit: [["JAPN 203", 5], ["JAPN 204", 5], ["JAPN 305", 5], ["JAPN 306", 5]] },
  ] },
  { name: "Latin", scores: [
    { score: "3", credit: [["LAT 201", 4], ["LAT 202", 4]] },
    { score: "4", credit: [["LAT 201", 4], ["LAT 202", 4], ["LAT 1--", 3]] },
    { score: "5", credit: [["LAT 201", 4], ["LAT 202", 4], ["LAT 1--", 3]] },
  ] },
  { name: "Music Theory", scores: [
    { score: "3", credit: [["MUS 1--", 2]] },
    { score: "4, aural subscore 1-3", credit: [["MUS 101", 2]] },
    { score: "4, aural subscore 4", credit: [["MUS 101", 2], ["MUS 102", 2]] },
    { score: "4, aural subscore 5", credit: [["MUS 101", 2], ["MUS 102", 2], ["MUS 107", 2]] },
    { score: "5, aural subscore 1-4", credit: [["MUS 101", 2], ["MUS 102", 2]] },
    { score: "5, aural subscore 5", credit: [["MUS 101", 2], ["MUS 102", 2], ["MUS 107", 2]] },
  ] },
  { name: "Physics 1", scores: [
    { score: "3", credit: [["PHYS 1--", 3]] }, { score: "4", credit: [["PHYS 1--", 4]] }, { score: "5", credit: [["PHYS 101", 5]] },
  ] },
  { name: "Physics 2", scores: [
    { score: "3", credit: [["PHYS 1--", 3]] }, { score: "4", credit: [["PHYS 1--", 4]] }, { score: "5", credit: [["PHYS 102", 5]] },
  ] },
  { name: "Physics C: Electricity and Magnetism", scores: [
    { score: "3", credit: [["PHYS 2--", 3]] }, { score: "4", credit: [["PHYS 2--", 4]] }, { score: "5", credit: [["PHYS 212", 4]] },
  ] },
  { name: "Physics C: Mechanics", scores: [
    { score: "3", credit: [["PHYS 2--", 3]] }, { score: "4", credit: [["PHYS 2--", 4]] }, { score: "5", credit: [["PHYS 211", 4]] },
  ] },
  { name: "Precalculus", scores: [
    { score: "3", credit: [["MATH 1--", 3]] }, { score: "4", credit: [["MATH 1--", 3]] }, { score: "5", credit: [["MATH 1--", 3]] },
  ] },
  { name: "Psychology", scores: [
    { score: "3", credit: [["PSYC 1--", 3]] }, { score: "4", credit: [["PSYC 1--", 3]] }, { score: "5", credit: [["PSYC 100", 4]] },
  ] },
  { name: "Spanish Language and Culture", scores: [
    { score: "3", credit: [["SPAN 141", 4]] },
    { score: "4", credit: [["SPAN 141", 4], ["SPAN 200", 3], ["SPAN 204", 3]] },
    { score: "5", credit: [["SPAN 141", 4], ["SPAN 200", 3], ["SPAN 204", 3]] },
  ] },
  { name: "Spanish Literature and Culture", scores: [
    { score: "3", credit: [["SPAN 141", 4]] },
    { score: "4", credit: [["SPAN 141", 4], ["SPAN 200", 3], ["SPAN 204", 3]] },
    { score: "5", credit: [["SPAN 141", 4], ["SPAN 200", 3], ["SPAN 204", 3]] },
  ] },
  { name: "Statistics", scores: [
    { score: "3", credit: [["STAT 1--", 3]] }, { score: "4", credit: [["STAT 100", 3]] }, { score: "5", credit: [["STAT 100", 3]] },
  ] },
];

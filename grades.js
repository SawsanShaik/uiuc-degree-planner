// Grades for each course over the last 5 years, in all and by instructor, from UIUC's grade dataset
// (github.com/wadefagen/datasets), made by scripts/fetch-grades.mjs. Do not edit by hand: run the
// script again instead. aShare is the share of students who got an A+, A, or A- (0.5 = half);
// difficulty is 1 (most A's) to 10 (fewest A's) compared with the other courses, or null with no recent grades.
const gradesFromYear = 2021;
const nextTermName = "Spring 2027";
// The difficulty points of the majors' sample semesters, lowest first, for rating a semester 1-10.
const sampleSemesterPoints = [3,3,4,6,6,8,9,10,12,12,12,21,21,24,28,28,29,29,30,30,32,32,32,32,33,34,36,36,36,38,39,40,41,42,42,42,42,45,46,47,48,48,48,54,54,55,55,57,57,58,60,60,60,60,61,62,63,65,65,65,66,69,71,72,72,72,72,72,72,73,75,76,77,77,78,79,79,79,80,80,80,81,81,82,83,83,83,84,85,85,85,85,86,87,89,90,90,90,90,91,92,92,94,95,96,96,96,97,98,98,98,98,99,99,99,101,101,101,104,104,104,107,110,111,113,113,113,113,113,113,113,119,122,125,126,126,129,130,134,135];
const grades = {
  "AE 100": {
    "students": 964,
    "averageGpa": 3.86,
    "aShare": 0.91,
    "instructors": [
      {
        "name": "Wroblewski, Gabrielle E",
        "students": 238,
        "averageGpa": 3.9,
        "aShare": 0.94,
        "firstTerm": "2022-fa",
        "lastTerm": "2025-fa",
        "difficulty": 1
      },
      {
        "name": "Zahedi Mehr, Negar",
        "students": 171,
        "averageGpa": 3.79,
        "aShare": 0.87,
        "firstTerm": "2021-fa",
        "lastTerm": "2022-fa",
        "difficulty": 2
      },
      {
        "name": "Woodard, Brian S",
        "students": 165,
        "averageGpa": 3.88,
        "aShare": 0.92,
        "firstTerm": "2023-fa",
        "lastTerm": "2025-fa",
        "difficulty": 1
      },
      {
        "name": "Chang, Wayne",
        "students": 110,
        "averageGpa": 3.89,
        "aShare": 0.93,
        "firstTerm": "2023-fa",
        "lastTerm": "2024-fa",
        "difficulty": 1
      },
      {
        "name": "Saxton-Fox, Theresa A",
        "students": 83,
        "averageGpa": 3.75,
        "aShare": 0.84,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 2
      },
      {
        "name": "Hausman, Matthew A",
        "students": 55,
        "averageGpa": 3.91,
        "aShare": 0.96,
        "firstTerm": "2024-fa",
        "lastTerm": "2024-fa",
        "difficulty": 1
      },
      {
        "name": "Gonzalez, Joseph F",
        "students": 50,
        "averageGpa": 3.79,
        "aShare": 0.86,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 2
      },
      {
        "name": "Shanmugam, Logesh",
        "students": 49,
        "averageGpa": 3.93,
        "aShare": 0.96,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 1
      },
      {
        "name": "Gupta, Rohit",
        "students": 43,
        "averageGpa": 3.85,
        "aShare": 0.93,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 1
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Bansal, P",
          "grades": null
        }
      ]
    },
    "difficulty": 1
  },
  "AE 140": {
    "students": 1073,
    "averageGpa": 3.53,
    "aShare": 0.73,
    "instructors": [
      {
        "name": "Laystrom-Woodar, Julia K",
        "students": 901,
        "averageGpa": 3.56,
        "aShare": 0.74,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-sp",
        "difficulty": 4
      },
      {
        "name": "Woodard, Brian S",
        "students": 172,
        "averageGpa": 3.4,
        "aShare": 0.65,
        "firstTerm": "2021-sp",
        "lastTerm": "2022-sp",
        "difficulty": 5
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Bansal, P",
          "grades": null
        }
      ]
    },
    "difficulty": 4
  },
  "AE 202": {
    "students": 983,
    "averageGpa": 3.75,
    "aShare": 0.85,
    "instructors": [
      {
        "name": "Wroblewski, Gabrielle E",
        "students": 724,
        "averageGpa": 3.87,
        "aShare": 0.93,
        "firstTerm": "2023-fa",
        "lastTerm": "2026-sp",
        "difficulty": 1
      },
      {
        "name": "Putnam, Zachary R",
        "students": 216,
        "averageGpa": 3.48,
        "aShare": 0.67,
        "firstTerm": "2021-sp",
        "lastTerm": "2022-sp",
        "difficulty": 5
      },
      {
        "name": "Tran, Huy T",
        "students": 43,
        "averageGpa": 3.05,
        "aShare": 0.49,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 8
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Wroblewski, E",
          "grades": null
        }
      ]
    },
    "difficulty": 2
  },
  "AE 311": {
    "students": 889,
    "averageGpa": 3.45,
    "aShare": 0.66,
    "instructors": [
      {
        "name": "Villafane Roca, Laura",
        "students": 663,
        "averageGpa": 3.53,
        "aShare": 0.69,
        "firstTerm": "2022-fa",
        "lastTerm": "2026-sp",
        "difficulty": 4
      },
      {
        "name": "Saxton-Fox, Theresa A",
        "students": 118,
        "averageGpa": 3.31,
        "aShare": 0.6,
        "firstTerm": "2021-sp",
        "lastTerm": "2025-sp",
        "difficulty": 6
      },
      {
        "name": "Goza, Andres J",
        "students": 108,
        "averageGpa": 3.13,
        "aShare": 0.5,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 8
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Saxton-Fox, T",
          "grades": {
            "name": "Saxton-Fox, Theresa A",
            "students": 118,
            "averageGpa": 3.31,
            "aShare": 0.6,
            "firstTerm": "2021-sp",
            "lastTerm": "2025-sp",
            "difficulty": 6
          }
        }
      ]
    },
    "difficulty": 5
  },
  "AE 312": {
    "students": 821,
    "averageGpa": 3.02,
    "aShare": 0.42,
    "instructors": [
      {
        "name": "Panerai, Francesco",
        "students": 507,
        "averageGpa": 2.82,
        "aShare": 0.29,
        "firstTerm": "2021-sp",
        "lastTerm": "2026-sp",
        "difficulty": 10
      },
      {
        "name": "Wroblewski, Gabrielle E",
        "students": 132,
        "averageGpa": 3.63,
        "aShare": 0.78,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 3
      },
      {
        "name": "Stephani, Kelly",
        "students": 104,
        "averageGpa": 3.38,
        "aShare": 0.61,
        "firstTerm": "2022-fa",
        "lastTerm": "2024-fa",
        "difficulty": 6
      },
      {
        "name": "Kearney, Sean P",
        "students": 78,
        "averageGpa": 2.83,
        "aShare": 0.38,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 10
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Goza, A",
          "grades": null
        }
      ]
    },
    "difficulty": 9
  },
  "AE 321": {
    "students": 907,
    "averageGpa": 2.83,
    "aShare": 0.32,
    "instructors": [
      {
        "name": "Chang, Wayne",
        "students": 315,
        "averageGpa": 2.78,
        "aShare": 0.27,
        "firstTerm": "2024-fa",
        "lastTerm": "2026-sp",
        "difficulty": 10
      },
      {
        "name": "Baur, Jeffery W",
        "students": 246,
        "averageGpa": 2.7,
        "aShare": 0.25,
        "firstTerm": "2022-fa",
        "lastTerm": "2023-fa",
        "difficulty": 10
      },
      {
        "name": "Lambros, John",
        "students": 139,
        "averageGpa": 2.69,
        "aShare": 0.27,
        "firstTerm": "2021-fa",
        "lastTerm": "2022-sp",
        "difficulty": 10
      },
      {
        "name": "Chasiotis, Ioannis",
        "students": 122,
        "averageGpa": 3.27,
        "aShare": 0.56,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 7
      },
      {
        "name": "Khanbolouki, Pouria",
        "students": 44,
        "averageGpa": 2.6,
        "aShare": 0.3,
        "firstTerm": "2023-sp",
        "lastTerm": "2023-sp",
        "difficulty": 10
      },
      {
        "name": "Chew, Huck Beng",
        "students": 41,
        "averageGpa": 3.37,
        "aShare": 0.61,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 6
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Chew, H",
          "grades": {
            "name": "Chew, Huck Beng",
            "students": 41,
            "averageGpa": 3.37,
            "aShare": 0.61,
            "firstTerm": "2021-sp",
            "lastTerm": "2021-sp",
            "difficulty": 6
          }
        }
      ]
    },
    "difficulty": 10
  },
  "AE 323": {
    "students": 869,
    "averageGpa": 2.83,
    "aShare": 0.34,
    "instructors": [
      {
        "name": "Chew, Huck Beng",
        "students": 470,
        "averageGpa": 2.9,
        "aShare": 0.34,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-sp",
        "difficulty": 10
      },
      {
        "name": "Lambros, John",
        "students": 209,
        "averageGpa": 2.69,
        "aShare": 0.33,
        "firstTerm": "2022-fa",
        "lastTerm": "2024-fa",
        "difficulty": 10
      },
      {
        "name": "Geubelle, Philippe H",
        "students": 90,
        "averageGpa": 2.69,
        "aShare": 0.29,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 10
      },
      {
        "name": "Chang, Wayne",
        "students": 64,
        "averageGpa": 2.54,
        "aShare": 0.27,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 10
      },
      {
        "name": "Ning, Xin",
        "students": 36,
        "averageGpa": 3.56,
        "aShare": 0.64,
        "firstTerm": "2023-fa",
        "lastTerm": "2023-fa",
        "difficulty": 5
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Chang, W",
          "grades": {
            "name": "Chang, Wayne",
            "students": 64,
            "averageGpa": 2.54,
            "aShare": 0.27,
            "firstTerm": "2025-fa",
            "lastTerm": "2025-fa",
            "difficulty": 10
          }
        }
      ]
    },
    "difficulty": 10
  },
  "AE 352": {
    "students": 865,
    "averageGpa": 3.42,
    "aShare": 0.63,
    "instructors": [
      {
        "name": "Eggl, Siegfried",
        "students": 481,
        "averageGpa": 3.74,
        "aShare": 0.84,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-fa",
        "difficulty": 2
      },
      {
        "name": "Chang, Wayne",
        "students": 146,
        "averageGpa": 3.25,
        "aShare": 0.38,
        "firstTerm": "2025-sp",
        "lastTerm": "2026-sp",
        "difficulty": 10
      },
      {
        "name": "Langbort, Cedric",
        "students": 141,
        "averageGpa": 2.98,
        "aShare": 0.4,
        "firstTerm": "2021-sp",
        "lastTerm": "2023-sp",
        "difficulty": 9
      },
      {
        "name": "Brindise, Noel C",
        "students": 97,
        "averageGpa": 2.78,
        "aShare": 0.28,
        "firstTerm": "2023-fa",
        "lastTerm": "2023-fa",
        "difficulty": 10
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Chang, W",
          "grades": {
            "name": "Chang, Wayne",
            "students": 146,
            "averageGpa": 3.25,
            "aShare": 0.38,
            "firstTerm": "2025-sp",
            "lastTerm": "2026-sp",
            "difficulty": 10
          }
        }
      ]
    },
    "difficulty": 6
  },
  "AE 353": {
    "students": 867,
    "averageGpa": 3.25,
    "aShare": 0.51,
    "instructors": [
      {
        "name": "Bretl, Timothy W",
        "students": 391,
        "averageGpa": 3.35,
        "aShare": 0.54,
        "firstTerm": "2021-sp",
        "lastTerm": "2025-sp",
        "difficulty": 7
      },
      {
        "name": "Ornik, Melkior",
        "students": 307,
        "averageGpa": 3.12,
        "aShare": 0.51,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-sp",
        "difficulty": 8
      },
      {
        "name": "Chang, Wayne",
        "students": 169,
        "averageGpa": 3.26,
        "aShare": 0.42,
        "firstTerm": "2024-sp",
        "lastTerm": "2025-fa",
        "difficulty": 9
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Bretl, T",
          "grades": {
            "name": "Bretl, Timothy W",
            "students": 391,
            "averageGpa": 3.35,
            "aShare": 0.54,
            "firstTerm": "2021-sp",
            "lastTerm": "2025-sp",
            "difficulty": 7
          }
        }
      ]
    },
    "difficulty": 8
  },
  "AE 370": {
    "students": 885,
    "averageGpa": 3.45,
    "aShare": 0.66,
    "instructors": [
      {
        "name": "Goza, Andres J",
        "students": 689,
        "averageGpa": 3.47,
        "aShare": 0.69,
        "firstTerm": "2021-sp",
        "lastTerm": "2025-sp",
        "difficulty": 4
      },
      {
        "name": "Tran, Huy T",
        "students": 196,
        "averageGpa": 3.36,
        "aShare": 0.57,
        "firstTerm": "2022-fa",
        "lastTerm": "2026-sp",
        "difficulty": 6
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Tran, H",
          "grades": {
            "name": "Tran, Huy T",
            "students": 196,
            "averageGpa": 3.36,
            "aShare": 0.57,
            "firstTerm": "2022-fa",
            "lastTerm": "2026-sp",
            "difficulty": 6
          }
        }
      ]
    },
    "difficulty": 5
  },
  "AE 433": {
    "students": 645,
    "averageGpa": 2.82,
    "aShare": 0.32,
    "instructors": [
      {
        "name": "Rovey, Joshua L",
        "students": 645,
        "averageGpa": 2.82,
        "aShare": 0.32,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-fa",
        "difficulty": 10
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 10
  },
  "AE 442": {
    "students": 754,
    "averageGpa": 2.85,
    "aShare": 0.27,
    "instructors": [
      {
        "name": "Merret, Jason M",
        "students": 293,
        "averageGpa": 2.7,
        "aShare": 0.23,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-fa",
        "difficulty": 10
      },
      {
        "name": "Lembeck, Michael F",
        "students": 265,
        "averageGpa": 2.84,
        "aShare": 0.24,
        "firstTerm": "2021-fa",
        "lastTerm": "2023-fa",
        "difficulty": 10
      },
      {
        "name": "Smart, Jordan T",
        "students": 90,
        "averageGpa": 3.39,
        "aShare": 0.58,
        "firstTerm": "2024-fa",
        "lastTerm": "2024-fa",
        "difficulty": 6
      },
      {
        "name": "Hausman, Matthew A",
        "students": 82,
        "averageGpa": 2.85,
        "aShare": 0.21,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 10
      },
      {
        "name": "Gonzalez, Joseph F",
        "students": 24,
        "averageGpa": 2.92,
        "aShare": 0.38,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 10
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Gonzalez, J",
          "grades": {
            "name": "Gonzalez, Joseph F",
            "students": 24,
            "averageGpa": 2.92,
            "aShare": 0.38,
            "firstTerm": "2026-sp",
            "lastTerm": "2026-sp",
            "difficulty": 10
          }
        }
      ]
    },
    "difficulty": 10
  },
  "AE 443": {
    "students": 808,
    "averageGpa": 3.5,
    "aShare": 0.59,
    "instructors": [
      {
        "name": "Merret, Jason M",
        "students": 307,
        "averageGpa": 3.47,
        "aShare": 0.52,
        "firstTerm": "2021-sp",
        "lastTerm": "2026-sp",
        "difficulty": 7
      },
      {
        "name": "Lembeck, Michael F",
        "students": 233,
        "averageGpa": 3.47,
        "aShare": 0.58,
        "firstTerm": "2021-sp",
        "lastTerm": "2023-sp",
        "difficulty": 6
      },
      {
        "name": "Smart, Jordan T",
        "students": 188,
        "averageGpa": 3.54,
        "aShare": 0.64,
        "firstTerm": "2024-sp",
        "lastTerm": "2025-sp",
        "difficulty": 5
      },
      {
        "name": "Hausman, Matthew A",
        "students": 80,
        "averageGpa": 3.6,
        "aShare": 0.76,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 3
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Merret, J",
          "grades": {
            "name": "Merret, Jason M",
            "students": 307,
            "averageGpa": 3.47,
            "aShare": 0.52,
            "firstTerm": "2021-sp",
            "lastTerm": "2026-sp",
            "difficulty": 7
          }
        },
        {
          "name": "Hausman, M",
          "grades": {
            "name": "Hausman, Matthew A",
            "students": 80,
            "averageGpa": 3.6,
            "aShare": 0.76,
            "firstTerm": "2026-sp",
            "lastTerm": "2026-sp",
            "difficulty": 3
          }
        }
      ]
    },
    "difficulty": 6
  },
  "AE 460": {
    "students": 705,
    "averageGpa": 3.58,
    "aShare": 0.67,
    "instructors": [
      {
        "name": "Saxton-Fox, Theresa A",
        "students": 306,
        "averageGpa": 3.53,
        "aShare": 0.62,
        "firstTerm": "2023-fa",
        "lastTerm": "2025-fa",
        "difficulty": 6
      },
      {
        "name": "Elliott, Gregory S",
        "students": 275,
        "averageGpa": 3.71,
        "aShare": 0.77,
        "firstTerm": "2022-fa",
        "lastTerm": "2024-fa",
        "difficulty": 3
      },
      {
        "name": "Woodard, Brian S",
        "students": 124,
        "averageGpa": 3.44,
        "aShare": 0.56,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 7
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 5
  },
  "AE 461": {
    "students": 825,
    "averageGpa": 3.5,
    "aShare": 0.63,
    "instructors": [
      {
        "name": "Chasiotis, Ioannis",
        "students": 825,
        "averageGpa": 3.5,
        "aShare": 0.63,
        "firstTerm": "2021-sp",
        "lastTerm": "2026-sp",
        "difficulty": 6
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Chasiotis, I",
          "grades": {
            "name": "Chasiotis, Ioannis",
            "students": 825,
            "averageGpa": 3.5,
            "aShare": 0.63,
            "firstTerm": "2021-sp",
            "lastTerm": "2026-sp",
            "difficulty": 6
          }
        }
      ]
    },
    "difficulty": 6
  },
  "AE 483": {
    "students": 704,
    "averageGpa": 3.9,
    "aShare": 0.93,
    "instructors": [
      {
        "name": "Bretl, Timothy W",
        "students": 561,
        "averageGpa": 3.88,
        "aShare": 0.92,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-fa",
        "difficulty": 1
      },
      {
        "name": "Chang, Wayne",
        "students": 143,
        "averageGpa": 3.98,
        "aShare": 0.99,
        "firstTerm": "2023-fa",
        "lastTerm": "2023-fa",
        "difficulty": 0
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 1
  },
  "ATMS 202": {
    "students": 30,
    "averageGpa": 3.67,
    "aShare": 0.7,
    "instructors": [
      {
        "name": "Dominguez, Francina",
        "students": 30,
        "averageGpa": 3.67,
        "aShare": 0.7,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 4
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Dominguez, F",
          "grades": {
            "name": "Dominguez, Francina",
            "students": 30,
            "averageGpa": 3.67,
            "aShare": 0.7,
            "firstTerm": "2026-sp",
            "lastTerm": "2026-sp",
            "difficulty": 4
          }
        }
      ]
    },
    "difficulty": 4
  },
  "BIOE 100": {
    "students": 412,
    "averageGpa": 3.94,
    "aShare": 0.96,
    "instructors": [
      {
        "name": "Ansari, Ali",
        "students": 199,
        "averageGpa": 3.95,
        "aShare": 0.97,
        "firstTerm": "2023-fa",
        "lastTerm": "2025-fa",
        "difficulty": 0
      },
      {
        "name": "Reck, Rebecca M",
        "students": 118,
        "averageGpa": 3.94,
        "aShare": 0.96,
        "firstTerm": "2022-fa",
        "lastTerm": "2022-fa",
        "difficulty": 1
      },
      {
        "name": "Golecki, Holly M",
        "students": 95,
        "averageGpa": 3.93,
        "aShare": 0.95,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 1
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 1
  },
  "BIOE 120": {
    "students": 817,
    "averageGpa": 3.91,
    "aShare": 0.94,
    "instructors": [
      {
        "name": "Ansari, Ali",
        "students": 429,
        "averageGpa": 3.89,
        "aShare": 0.93,
        "firstTerm": "2024-sp",
        "lastTerm": "2026-sp",
        "difficulty": 1
      },
      {
        "name": "Cvetkovic, Caroline E",
        "students": 123,
        "averageGpa": 3.88,
        "aShare": 0.93,
        "firstTerm": "2023-fa",
        "lastTerm": "2024-fa",
        "difficulty": 1
      },
      {
        "name": "Best-Popescu, Catherine A",
        "students": 112,
        "averageGpa": 3.93,
        "aShare": 0.96,
        "firstTerm": "2023-sp",
        "lastTerm": "2023-sp",
        "difficulty": 1
      },
      {
        "name": "Golecki, Holly M",
        "students": 94,
        "averageGpa": 3.96,
        "aShare": 0.97,
        "firstTerm": "2022-sp",
        "lastTerm": "2022-sp",
        "difficulty": 0
      },
      {
        "name": "Best, Catherine",
        "students": 59,
        "averageGpa": 3.97,
        "aShare": 0.97,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 0
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Ansari, A",
          "grades": {
            "name": "Ansari, Ali",
            "students": 429,
            "averageGpa": 3.89,
            "aShare": 0.93,
            "firstTerm": "2024-sp",
            "lastTerm": "2026-sp",
            "difficulty": 1
          }
        }
      ]
    },
    "difficulty": 1
  },
  "BIOE 201": {
    "students": 530,
    "averageGpa": 3.48,
    "aShare": 0.66,
    "instructors": [
      {
        "name": "Amos, Jennifer",
        "students": 530,
        "averageGpa": 3.48,
        "aShare": 0.66,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-fa",
        "difficulty": 5
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 5
  },
  "BIOE 202": {
    "students": 571,
    "averageGpa": 2.81,
    "aShare": 0.26,
    "instructors": [
      {
        "name": "Perez Pinera, Pablo",
        "students": 350,
        "averageGpa": 2.58,
        "aShare": 0.17,
        "firstTerm": "2023-fa",
        "lastTerm": "2026-sp",
        "difficulty": 10
      },
      {
        "name": "Jensen, Karin J",
        "students": 153,
        "averageGpa": 3.16,
        "aShare": 0.35,
        "firstTerm": "2021-fa",
        "lastTerm": "2022-sp",
        "difficulty": 10
      },
      {
        "name": "Griebel, Megan E",
        "students": 68,
        "averageGpa": 3.24,
        "aShare": 0.47,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 8
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Perez Pinera, P",
          "grades": {
            "name": "Perez Pinera, Pablo",
            "students": 350,
            "averageGpa": 2.58,
            "aShare": 0.17,
            "firstTerm": "2023-fa",
            "lastTerm": "2026-sp",
            "difficulty": 10
          }
        }
      ]
    },
    "difficulty": 10
  },
  "BIOE 205": {
    "students": 676,
    "averageGpa": 3.58,
    "aShare": 0.72,
    "instructors": [
      {
        "name": "Ansari, Ali",
        "students": 408,
        "averageGpa": 3.83,
        "aShare": 0.87,
        "firstTerm": "2024-sp",
        "lastTerm": "2026-sp",
        "difficulty": 2
      },
      {
        "name": "Lam, Fan",
        "students": 95,
        "averageGpa": 3.21,
        "aShare": 0.45,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 9
      },
      {
        "name": "Abraham, Ivan T",
        "students": 88,
        "averageGpa": 2.95,
        "aShare": 0.35,
        "firstTerm": "2023-sp",
        "lastTerm": "2023-sp",
        "difficulty": 10
      },
      {
        "name": "Reck, Rebecca M",
        "students": 85,
        "averageGpa": 3.47,
        "aShare": 0.66,
        "firstTerm": "2022-sp",
        "lastTerm": "2022-sp",
        "difficulty": 5
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Ansari, A",
          "grades": {
            "name": "Ansari, Ali",
            "students": 408,
            "averageGpa": 3.83,
            "aShare": 0.87,
            "firstTerm": "2024-sp",
            "lastTerm": "2026-sp",
            "difficulty": 2
          }
        }
      ]
    },
    "difficulty": 4
  },
  "BIOE 206": {
    "students": 553,
    "averageGpa": 3.24,
    "aShare": 0.41,
    "instructors": [
      {
        "name": "Leggett, Susan E",
        "students": 254,
        "averageGpa": 3.24,
        "aShare": 0.41,
        "firstTerm": "2024-fa",
        "lastTerm": "2025-fa",
        "difficulty": 9
      },
      {
        "name": "Sirk, Shannon",
        "students": 189,
        "averageGpa": 3.36,
        "aShare": 0.48,
        "firstTerm": "2021-fa",
        "lastTerm": "2022-fa",
        "difficulty": 8
      },
      {
        "name": "Gaj, Thomas",
        "students": 110,
        "averageGpa": 3.05,
        "aShare": 0.3,
        "firstTerm": "2023-fa",
        "lastTerm": "2023-fa",
        "difficulty": 10
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 9
  },
  "BIOE 210": {
    "students": 685,
    "averageGpa": 3.32,
    "aShare": 0.51,
    "instructors": [
      {
        "name": "Insana, Michael",
        "students": 205,
        "averageGpa": 3.12,
        "aShare": 0.4,
        "firstTerm": "2023-sp",
        "lastTerm": "2024-sp",
        "difficulty": 9
      },
      {
        "name": "Jensen, Paul A",
        "students": 186,
        "averageGpa": 3.32,
        "aShare": 0.52,
        "firstTerm": "2021-sp",
        "lastTerm": "2022-sp",
        "difficulty": 7
      },
      {
        "name": "Newman, Will R",
        "students": 180,
        "averageGpa": 3.54,
        "aShare": 0.63,
        "firstTerm": "2025-fa",
        "lastTerm": "2026-sp",
        "difficulty": 6
      },
      {
        "name": "Yang, Yuan",
        "students": 114,
        "averageGpa": 3.35,
        "aShare": 0.52,
        "firstTerm": "2024-fa",
        "lastTerm": "2025-sp",
        "difficulty": 7
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Webb, A",
          "grades": null
        }
      ]
    },
    "difficulty": 8
  },
  "BIOE 302": {
    "students": 338,
    "averageGpa": 3.5,
    "aShare": 0.61,
    "instructors": [
      {
        "name": "Griebel, Megan E",
        "students": 169,
        "averageGpa": 3.63,
        "aShare": 0.69,
        "firstTerm": "2023-fa",
        "lastTerm": "2025-fa",
        "difficulty": 4
      },
      {
        "name": "Sutton, Brad",
        "students": 169,
        "averageGpa": 3.37,
        "aShare": 0.52,
        "firstTerm": "2021-fa",
        "lastTerm": "2022-fa",
        "difficulty": 7
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 6
  },
  "BIOE 303": {
    "students": 116,
    "averageGpa": 3.91,
    "aShare": 0.95,
    "instructors": [
      {
        "name": "Cvetkovic, Caroline E",
        "students": 62,
        "averageGpa": 3.89,
        "aShare": 0.94,
        "firstTerm": "2024-fa",
        "lastTerm": "2024-fa",
        "difficulty": 1
      },
      {
        "name": "Amos, Jennifer",
        "students": 54,
        "averageGpa": 3.92,
        "aShare": 0.96,
        "firstTerm": "2022-fa",
        "lastTerm": "2022-fa",
        "difficulty": 1
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Griebel, M",
          "grades": null
        }
      ]
    },
    "difficulty": 1
  },
  "BIOE 310": {
    "students": 614,
    "averageGpa": 3.62,
    "aShare": 0.74,
    "instructors": [
      {
        "name": "Maslov, Sergei",
        "students": 614,
        "averageGpa": 3.62,
        "aShare": 0.74,
        "firstTerm": "2021-sp",
        "lastTerm": "2026-sp",
        "difficulty": 4
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": []
    },
    "difficulty": 4
  },
  "BIOE 360": {
    "students": 457,
    "averageGpa": 3.39,
    "aShare": 0.56,
    "instructors": [
      {
        "name": "Cvetkovic, Caroline E",
        "students": 374,
        "averageGpa": 3.41,
        "aShare": 0.57,
        "firstTerm": "2022-sp",
        "lastTerm": "2026-sp",
        "difficulty": 6
      },
      {
        "name": "Jensen, Karin J",
        "students": 83,
        "averageGpa": 3.25,
        "aShare": 0.49,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 8
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Cvetkovic, C",
          "grades": {
            "name": "Cvetkovic, Caroline E",
            "students": 374,
            "averageGpa": 3.41,
            "aShare": 0.57,
            "firstTerm": "2022-sp",
            "lastTerm": "2026-sp",
            "difficulty": 6
          }
        }
      ]
    },
    "difficulty": 7
  },
  "BIOE 400": {
    "students": 277,
    "averageGpa": 3.65,
    "aShare": 0.75,
    "instructors": [
      {
        "name": "Golecki, Holly M",
        "students": 277,
        "averageGpa": 3.65,
        "aShare": 0.75,
        "firstTerm": "2023-fa",
        "lastTerm": "2026-sp",
        "difficulty": 3
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Golecki, H",
          "grades": {
            "name": "Golecki, Holly M",
            "students": 277,
            "averageGpa": 3.65,
            "aShare": 0.75,
            "firstTerm": "2023-fa",
            "lastTerm": "2026-sp",
            "difficulty": 3
          }
        },
        {
          "name": "Kuyel, D",
          "grades": null
        },
        {
          "name": "Pham, N",
          "grades": null
        }
      ]
    },
    "difficulty": 3
  },
  "BIOE 414": {
    "students": 643,
    "averageGpa": 3.44,
    "aShare": 0.59,
    "instructors": [
      {
        "name": "Irudayaraj, Joseph M",
        "students": 504,
        "averageGpa": 3.34,
        "aShare": 0.53,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-sp",
        "difficulty": 7
      },
      {
        "name": "Ansari, Ali",
        "students": 86,
        "averageGpa": 3.83,
        "aShare": 0.83,
        "firstTerm": "2024-fa",
        "lastTerm": "2024-fa",
        "difficulty": 2
      },
      {
        "name": "Reck, Rebecca M",
        "students": 53,
        "averageGpa": 3.76,
        "aShare": 0.81,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 2
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Irudayaraj, J",
          "grades": {
            "name": "Irudayaraj, Joseph M",
            "students": 504,
            "averageGpa": 3.34,
            "aShare": 0.53,
            "firstTerm": "2021-fa",
            "lastTerm": "2026-sp",
            "difficulty": 7
          }
        }
      ]
    },
    "difficulty": 6
  },
  "BIOE 415": {
    "students": 363,
    "averageGpa": 3.8,
    "aShare": 0.87,
    "instructors": [
      {
        "name": "Reck, Rebecca M",
        "students": 363,
        "averageGpa": 3.8,
        "aShare": 0.87,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-fa",
        "difficulty": 2
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Reck, R",
          "grades": {
            "name": "Reck, Rebecca M",
            "students": 363,
            "averageGpa": 3.8,
            "aShare": 0.87,
            "firstTerm": "2021-fa",
            "lastTerm": "2025-fa",
            "difficulty": 2
          }
        }
      ]
    },
    "difficulty": 2
  },
  "BIOE 420": {
    "students": 493,
    "averageGpa": 3.73,
    "aShare": 0.77,
    "instructors": [
      {
        "name": "Sutton, Brad",
        "students": 400,
        "averageGpa": 3.71,
        "aShare": 0.76,
        "firstTerm": "2021-sp",
        "lastTerm": "2025-fa",
        "difficulty": 3
      },
      {
        "name": "Monroy, Guillermo L",
        "students": 93,
        "averageGpa": 3.81,
        "aShare": 0.84,
        "firstTerm": "2023-sp",
        "lastTerm": "2023-sp",
        "difficulty": 2
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 3
  },
  "BIOE 476": {
    "students": 533,
    "averageGpa": 3.66,
    "aShare": 0.75,
    "instructors": [
      {
        "name": "Underhill, Gregory H",
        "students": 533,
        "averageGpa": 3.66,
        "aShare": 0.75,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-fa",
        "difficulty": 3
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 3
  },
  "CEE 190": {
    "students": 1340,
    "averageGpa": 3.38,
    "aShare": 0.55,
    "instructors": [
      {
        "name": "Roesler, Jeffery R",
        "students": 1212,
        "averageGpa": 3.36,
        "aShare": 0.52,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-fa",
        "difficulty": 7
      },
      {
        "name": "Schmidt, Arthur R",
        "students": 128,
        "averageGpa": 3.57,
        "aShare": 0.74,
        "firstTerm": "2023-fa",
        "lastTerm": "2025-fa",
        "difficulty": 4
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 7
  },
  "CEE 201": {
    "students": 1036,
    "averageGpa": 3.33,
    "aShare": 0.54,
    "instructors": [
      {
        "name": "Meidani, Hadi",
        "students": 553,
        "averageGpa": 3.48,
        "aShare": 0.66,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-fa",
        "difficulty": 5
      },
      {
        "name": "Kontou, Eleftheria",
        "students": 416,
        "averageGpa": 3.17,
        "aShare": 0.42,
        "firstTerm": "2022-sp",
        "lastTerm": "2026-sp",
        "difficulty": 9
      },
      {
        "name": "Cai, Ximing",
        "students": 67,
        "averageGpa": 3.1,
        "aShare": 0.34,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 10
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Meidani, H",
          "grades": {
            "name": "Meidani, Hadi",
            "students": 553,
            "averageGpa": 3.48,
            "aShare": 0.66,
            "firstTerm": "2021-fa",
            "lastTerm": "2025-fa",
            "difficulty": 5
          }
        }
      ]
    },
    "difficulty": 7
  },
  "CEE 202": {
    "students": 1073,
    "averageGpa": 3.6,
    "aShare": 0.68,
    "instructors": [
      {
        "name": "Tessum, Christopher M",
        "students": 644,
        "averageGpa": 3.61,
        "aShare": 0.7,
        "firstTerm": "2021-sp",
        "lastTerm": "2026-sp",
        "difficulty": 4
      },
      {
        "name": "Koloutsou-Vakak, Sotiria",
        "students": 312,
        "averageGpa": 3.56,
        "aShare": 0.64,
        "firstTerm": "2023-fa",
        "lastTerm": "2025-fa",
        "difficulty": 5
      },
      {
        "name": "Zhao, Lei",
        "students": 117,
        "averageGpa": 3.64,
        "aShare": 0.74,
        "firstTerm": "2021-fa",
        "lastTerm": "2022-fa",
        "difficulty": 4
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Tessum, C",
          "grades": {
            "name": "Tessum, Christopher M",
            "students": 644,
            "averageGpa": 3.61,
            "aShare": 0.7,
            "firstTerm": "2021-sp",
            "lastTerm": "2026-sp",
            "difficulty": 4
          }
        }
      ]
    },
    "difficulty": 4
  },
  "CEE 300": {
    "students": 929,
    "averageGpa": 2.89,
    "aShare": 0.24,
    "instructors": [
      {
        "name": "Garg, Nishant",
        "students": 474,
        "averageGpa": 2.96,
        "aShare": 0.28,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-fa",
        "difficulty": 10
      },
      {
        "name": "Popovics, John S",
        "students": 391,
        "averageGpa": 2.82,
        "aShare": 0.19,
        "firstTerm": "2023-sp",
        "lastTerm": "2026-sp",
        "difficulty": 10
      },
      {
        "name": "Henschen, Jacob D",
        "students": 64,
        "averageGpa": 2.72,
        "aShare": 0.2,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 10
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Popovics, J",
          "grades": {
            "name": "Popovics, John S",
            "students": 391,
            "averageGpa": 2.82,
            "aShare": 0.19,
            "firstTerm": "2023-sp",
            "lastTerm": "2026-sp",
            "difficulty": 10
          }
        }
      ]
    },
    "difficulty": 10
  },
  "CEE 330": {
    "students": 1064,
    "averageGpa": 3.48,
    "aShare": 0.58,
    "instructors": [
      {
        "name": "Nguyen, Thanh H",
        "students": 591,
        "averageGpa": 3.38,
        "aShare": 0.49,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-fa",
        "difficulty": 8
      },
      {
        "name": "Horowitz, Hannah M",
        "students": 400,
        "averageGpa": 3.63,
        "aShare": 0.7,
        "firstTerm": "2022-fa",
        "lastTerm": "2026-sp",
        "difficulty": 4
      },
      {
        "name": "Wei, Na",
        "students": 73,
        "averageGpa": 3.39,
        "aShare": 0.6,
        "firstTerm": "2025-sp",
        "lastTerm": "2025-sp",
        "difficulty": 6
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Horowitz, H",
          "grades": {
            "name": "Horowitz, Hannah M",
            "students": 400,
            "averageGpa": 3.63,
            "aShare": 0.7,
            "firstTerm": "2022-fa",
            "lastTerm": "2026-sp",
            "difficulty": 4
          }
        }
      ]
    },
    "difficulty": 6
  },
  "CEE 340": {
    "students": 274,
    "averageGpa": 3.46,
    "aShare": 0.56,
    "instructors": [
      {
        "name": "Matthews, Megan L",
        "students": 274,
        "averageGpa": 3.46,
        "aShare": 0.56,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-fa",
        "difficulty": 7
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 7
  },
  "CEE 350": {
    "students": 403,
    "averageGpa": 3.33,
    "aShare": 0.51,
    "instructors": [
      {
        "name": "Stillwell, Ashlynn S",
        "students": 163,
        "averageGpa": 3.27,
        "aShare": 0.45,
        "firstTerm": "2022-fa",
        "lastTerm": "2026-sp",
        "difficulty": 9
      },
      {
        "name": "Konar, Megan",
        "students": 117,
        "averageGpa": 3.35,
        "aShare": 0.5,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-fa",
        "difficulty": 8
      },
      {
        "name": "Ghadiri, Maryam",
        "students": 76,
        "averageGpa": 3.22,
        "aShare": 0.49,
        "firstTerm": "2022-sp",
        "lastTerm": "2023-sp",
        "difficulty": 8
      },
      {
        "name": "Barros, Ana P",
        "students": 47,
        "averageGpa": 3.7,
        "aShare": 0.72,
        "firstTerm": "2025-sp",
        "lastTerm": "2026-sp",
        "difficulty": 4
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Ma, H",
          "grades": null
        }
      ]
    },
    "difficulty": 8
  },
  "CEE 449": {
    "students": 34,
    "averageGpa": 3.55,
    "aShare": 0.56,
    "instructors": [
      {
        "name": "Marinas, Benito J",
        "students": 34,
        "averageGpa": 3.55,
        "aShare": 0.56,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 7
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Cusick, R",
          "grades": null
        },
        {
          "name": "Verma, V",
          "grades": null
        }
      ]
    },
    "difficulty": 7
  },
  "CEE 453": {
    "students": 60,
    "averageGpa": 3.79,
    "aShare": 0.82,
    "instructors": [
      {
        "name": "Schmidt, Arthur R",
        "students": 60,
        "averageGpa": 3.79,
        "aShare": 0.82,
        "firstTerm": "2025-sp",
        "lastTerm": "2026-sp",
        "difficulty": 2
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Schmidt, A",
          "grades": {
            "name": "Schmidt, Arthur R",
            "students": 60,
            "averageGpa": 3.79,
            "aShare": 0.82,
            "firstTerm": "2025-sp",
            "lastTerm": "2026-sp",
            "difficulty": 2
          }
        },
        {
          "name": "Talebpour, A",
          "grades": null
        }
      ]
    },
    "difficulty": 2
  },
  "CHEM 102": {
    "students": 16111,
    "averageGpa": 2.64,
    "aShare": 0.22,
    "instructors": [
      {
        "name": "Gunasekera, Mutha Merenna",
        "students": 5180,
        "averageGpa": 2.65,
        "aShare": 0.21,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-sp",
        "difficulty": 10
      },
      {
        "name": "Hummel, Thomas J",
        "students": 5084,
        "averageGpa": 2.58,
        "aShare": 0.18,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-sp",
        "difficulty": 10
      },
      {
        "name": "Huang, Tina H",
        "students": 2965,
        "averageGpa": 2.84,
        "aShare": 0.3,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-sp",
        "difficulty": 10
      },
      {
        "name": "Marville, Kelly",
        "students": 2309,
        "averageGpa": 2.49,
        "aShare": 0.25,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-su",
        "difficulty": 10
      },
      {
        "name": "Leveritt, John M",
        "students": 339,
        "averageGpa": 2.48,
        "aShare": 0.16,
        "firstTerm": "2022-sp",
        "lastTerm": "2022-sp",
        "difficulty": 10
      },
      {
        "name": "[Name Not Available]",
        "students": 234,
        "averageGpa": 2.56,
        "aShare": 0.15,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 10
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Coleman, N",
          "grades": null
        },
        {
          "name": "McCarren, E",
          "grades": null
        },
        {
          "name": "Marville, K",
          "grades": {
            "name": "Marville, Kelly",
            "students": 2309,
            "averageGpa": 2.49,
            "aShare": 0.25,
            "firstTerm": "2021-fa",
            "lastTerm": "2026-su",
            "difficulty": 10
          }
        },
        {
          "name": "Gunasekera, B",
          "grades": null
        }
      ]
    },
    "difficulty": 10
  },
  "CHEM 103": {
    "students": 16183,
    "averageGpa": 3.54,
    "aShare": 0.71,
    "instructors": [
      {
        "name": "Gunasekera, Mutha Merenna",
        "students": 4975,
        "averageGpa": 3.48,
        "aShare": 0.67,
        "firstTerm": "2022-sp",
        "lastTerm": "2025-fa",
        "difficulty": 5
      },
      {
        "name": "Leveritt, John M",
        "students": 4077,
        "averageGpa": 3.47,
        "aShare": 0.67,
        "firstTerm": "2021-sp",
        "lastTerm": "2025-sp",
        "difficulty": 5
      },
      {
        "name": "Hummel, Thomas J",
        "students": 2171,
        "averageGpa": 3.68,
        "aShare": 0.78,
        "firstTerm": "2024-fa",
        "lastTerm": "2024-fa",
        "difficulty": 3
      },
      {
        "name": "Marville, Kelly",
        "students": 1913,
        "averageGpa": 3.54,
        "aShare": 0.71,
        "firstTerm": "2022-fa",
        "lastTerm": "2022-fa",
        "difficulty": 4
      },
      {
        "name": "Huang, Tina H",
        "students": 1864,
        "averageGpa": 3.66,
        "aShare": 0.8,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 2
      },
      {
        "name": "Decoste, Donald J",
        "students": 1183,
        "averageGpa": 3.58,
        "aShare": 0.74,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 4
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Haskin, N",
          "grades": null
        }
      ]
    },
    "difficulty": 4
  },
  "CHEM 104": {
    "students": 10726,
    "averageGpa": 2.67,
    "aShare": 0.25,
    "instructors": [
      {
        "name": "Ray, Christian R",
        "students": 6386,
        "averageGpa": 2.68,
        "aShare": 0.24,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-su",
        "difficulty": 10
      },
      {
        "name": "Andino Martinez, Jose G",
        "students": 4340,
        "averageGpa": 2.66,
        "aShare": 0.27,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-sp",
        "difficulty": 10
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Andino Martinez, J",
          "grades": {
            "name": "Andino Martinez, Jose G",
            "students": 4340,
            "averageGpa": 2.66,
            "aShare": 0.27,
            "firstTerm": "2021-fa",
            "lastTerm": "2026-sp",
            "difficulty": 10
          }
        },
        {
          "name": "McCarren, E",
          "grades": null
        },
        {
          "name": "Ray, C",
          "grades": {
            "name": "Ray, Christian R",
            "students": 6386,
            "averageGpa": 2.68,
            "aShare": 0.24,
            "firstTerm": "2021-fa",
            "lastTerm": "2026-su",
            "difficulty": 10
          }
        }
      ]
    },
    "difficulty": 10
  },
  "CHEM 105": {
    "students": 10502,
    "averageGpa": 3.64,
    "aShare": 0.76,
    "instructors": [
      {
        "name": "Marville, Kelly",
        "students": 4003,
        "averageGpa": 3.67,
        "aShare": 0.78,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-sp",
        "difficulty": 3
      },
      {
        "name": "Gunasekera, Mutha Merenna",
        "students": 2476,
        "averageGpa": 3.54,
        "aShare": 0.68,
        "firstTerm": "2021-sp",
        "lastTerm": "2024-fa",
        "difficulty": 4
      },
      {
        "name": "Decoste, Donald J",
        "students": 1321,
        "averageGpa": 3.78,
        "aShare": 0.85,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 2
      },
      {
        "name": "Hummel, Thomas J",
        "students": 1137,
        "averageGpa": 3.68,
        "aShare": 0.8,
        "firstTerm": "2023-sp",
        "lastTerm": "2023-sp",
        "difficulty": 2
      },
      {
        "name": "Leveritt, John M",
        "students": 850,
        "averageGpa": 3.56,
        "aShare": 0.72,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 4
      },
      {
        "name": "Andino Martinez, Jose G",
        "students": 715,
        "averageGpa": 3.59,
        "aShare": 0.71,
        "firstTerm": "2023-fa",
        "lastTerm": "2023-fa",
        "difficulty": 4
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Leveritt, J",
          "grades": {
            "name": "Leveritt, John M",
            "students": 850,
            "averageGpa": 3.56,
            "aShare": 0.72,
            "firstTerm": "2025-fa",
            "lastTerm": "2025-fa",
            "difficulty": 4
          }
        }
      ]
    },
    "difficulty": 3
  },
  "CHEM 232": {
    "students": 7143,
    "averageGpa": 2.81,
    "aShare": 0.34,
    "instructors": [
      {
        "name": "Axelson, Jordan C",
        "students": 6835,
        "averageGpa": 2.83,
        "aShare": 0.35,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-sp",
        "difficulty": 10
      },
      {
        "name": "Formigao Gameir, Armanda",
        "students": 189,
        "averageGpa": 2.18,
        "aShare": 0.14,
        "firstTerm": "2025-fa",
        "lastTerm": "2026-su",
        "difficulty": 10
      },
      {
        "name": "Kell, David A",
        "students": 119,
        "averageGpa": 2.5,
        "aShare": 0.25,
        "firstTerm": "2021-su",
        "lastTerm": "2021-wi",
        "difficulty": 10
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Axelson, J",
          "grades": {
            "name": "Axelson, Jordan C",
            "students": 6835,
            "averageGpa": 2.83,
            "aShare": 0.35,
            "firstTerm": "2021-fa",
            "lastTerm": "2026-sp",
            "difficulty": 10
          }
        },
        {
          "name": "Formigao Gameiro, A",
          "grades": null
        }
      ]
    },
    "difficulty": 10
  },
  "CS 100": {
    "students": 1526,
    "averageGpa": 3.91,
    "aShare": 0.96,
    "instructors": [
      {
        "name": "Fleck, Margaret M",
        "students": 740,
        "averageGpa": 3.9,
        "aShare": 0.94,
        "firstTerm": "2022-fa",
        "lastTerm": "2023-fa",
        "difficulty": 1
      },
      {
        "name": "Gunter, Elsa",
        "students": 502,
        "averageGpa": 3.9,
        "aShare": 0.96,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 1
      },
      {
        "name": "Shaffer, Eric G",
        "students": 284,
        "averageGpa": 3.98,
        "aShare": 0.99,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 0
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 1
  },
  "CS 101": {
    "students": 6095,
    "averageGpa": 3.61,
    "aShare": 0.77,
    "instructors": [
      {
        "name": "Davis, Neal E",
        "students": 1774,
        "averageGpa": 3.67,
        "aShare": 0.83,
        "firstTerm": "2021-fa",
        "lastTerm": "2022-sp",
        "difficulty": 2
      },
      {
        "name": "Beckman, Mattox A",
        "students": 1554,
        "averageGpa": 3.54,
        "aShare": 0.73,
        "firstTerm": "2022-fa",
        "lastTerm": "2024-sp",
        "difficulty": 4
      },
      {
        "name": "Fowler, Maxwell L",
        "students": 1365,
        "averageGpa": 3.59,
        "aShare": 0.76,
        "firstTerm": "2025-fa",
        "lastTerm": "2026-sp",
        "difficulty": 3
      },
      {
        "name": "Butler, Liia M",
        "students": 746,
        "averageGpa": 3.56,
        "aShare": 0.73,
        "firstTerm": "2025-sp",
        "lastTerm": "2025-sp",
        "difficulty": 4
      },
      {
        "name": "Tahboub, Ruby",
        "students": 656,
        "averageGpa": 3.67,
        "aShare": 0.81,
        "firstTerm": "2023-sp",
        "lastTerm": "2023-sp",
        "difficulty": 2
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Fowler, M",
          "grades": {
            "name": "Fowler, Maxwell L",
            "students": 1365,
            "averageGpa": 3.59,
            "aShare": 0.76,
            "firstTerm": "2025-fa",
            "lastTerm": "2026-sp",
            "difficulty": 3
          }
        }
      ]
    },
    "difficulty": 3
  },
  "CS 105": {
    "students": 4931,
    "averageGpa": 3.14,
    "aShare": 0.51,
    "instructors": [
      {
        "name": "Zilles, Craig",
        "students": 2260,
        "averageGpa": 3.09,
        "aShare": 0.48,
        "firstTerm": "2021-fa",
        "lastTerm": "2023-fa",
        "difficulty": 8
      },
      {
        "name": "Lewis, Colleen M",
        "students": 1944,
        "averageGpa": 3.11,
        "aShare": 0.49,
        "firstTerm": "2022-fa",
        "lastTerm": "2026-sp",
        "difficulty": 8
      },
      {
        "name": "Fowler, Maxwell L",
        "students": 697,
        "averageGpa": 3.38,
        "aShare": 0.61,
        "firstTerm": "2021-wi",
        "lastTerm": "2025-sp",
        "difficulty": 6
      },
      {
        "name": "Smith, David H",
        "students": 30,
        "averageGpa": 2.71,
        "aShare": 0.5,
        "firstTerm": "2021-su",
        "lastTerm": "2021-su",
        "difficulty": 8
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Zilles, C",
          "grades": {
            "name": "Zilles, Craig",
            "students": 2260,
            "averageGpa": 3.09,
            "aShare": 0.48,
            "firstTerm": "2021-fa",
            "lastTerm": "2023-fa",
            "difficulty": 8
          }
        }
      ]
    },
    "difficulty": 8
  },
  "CS 124": {
    "students": 8576,
    "averageGpa": 3.59,
    "aShare": 0.79,
    "instructors": [
      {
        "name": "Challen, Geoffrey W",
        "students": 8576,
        "averageGpa": 3.59,
        "aShare": 0.79,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-sp",
        "difficulty": 3
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Lewis, C",
          "grades": null
        }
      ]
    },
    "difficulty": 3
  },
  "CS 125": {
    "students": 570,
    "averageGpa": 3.37,
    "aShare": 0.69,
    "instructors": [
      {
        "name": "Challen, Geoffrey W",
        "students": 570,
        "averageGpa": 3.37,
        "aShare": 0.69,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-su",
        "difficulty": 4
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 4
  },
  "CS 126": {
    "students": 531,
    "averageGpa": 3.6,
    "aShare": 0.8,
    "instructors": [
      {
        "name": "Woodley, Michael J",
        "students": 531,
        "averageGpa": 3.6,
        "aShare": 0.8,
        "firstTerm": "2021-sp",
        "lastTerm": "2022-sp",
        "difficulty": 2
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 2
  },
  "CS 128": {
    "students": 7191,
    "averageGpa": 3.59,
    "aShare": 0.79,
    "instructors": [
      {
        "name": "Nowak, Michael",
        "students": 7127,
        "averageGpa": 3.59,
        "aShare": 0.79,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-su",
        "difficulty": 3
      },
      {
        "name": "Schatz, Jule",
        "students": 64,
        "averageGpa": 3.65,
        "aShare": 0.81,
        "firstTerm": "2024-fa",
        "lastTerm": "2024-fa",
        "difficulty": 2
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Nowak, M",
          "grades": {
            "name": "Nowak, Michael",
            "students": 7127,
            "averageGpa": 3.59,
            "aShare": 0.79,
            "firstTerm": "2021-fa",
            "lastTerm": "2026-su",
            "difficulty": 3
          }
        },
        {
          "name": "Legende, J",
          "grades": null
        }
      ]
    },
    "difficulty": 3
  },
  "CS 173": {
    "students": 7934,
    "averageGpa": 3.16,
    "aShare": 0.49,
    "instructors": [
      {
        "name": "Cosman, Benjamin L",
        "students": 2771,
        "averageGpa": 3.11,
        "aShare": 0.47,
        "firstTerm": "2021-fa",
        "lastTerm": "2024-sp",
        "difficulty": 8
      },
      {
        "name": "Evans, Graham C",
        "students": 1513,
        "averageGpa": 3.2,
        "aShare": 0.51,
        "firstTerm": "2021-su",
        "lastTerm": "2026-sp",
        "difficulty": 8
      },
      {
        "name": "Fleck, Margaret M",
        "students": 1392,
        "averageGpa": 3.23,
        "aShare": 0.51,
        "firstTerm": "2021-sp",
        "lastTerm": "2026-sp",
        "difficulty": 8
      },
      {
        "name": "Delgosha, Payam",
        "students": 1205,
        "averageGpa": 3.16,
        "aShare": 0.46,
        "firstTerm": "2022-sp",
        "lastTerm": "2023-sp",
        "difficulty": 8
      },
      {
        "name": "Balepur, Naina",
        "students": 267,
        "averageGpa": 3.18,
        "aShare": 0.46,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 8
      },
      {
        "name": "Zhou, Qian",
        "students": 199,
        "averageGpa": 3.13,
        "aShare": 0.48,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 8
      },
      {
        "name": "Solomon, Brad R",
        "students": 165,
        "averageGpa": 3,
        "aShare": 0.45,
        "firstTerm": "2022-su",
        "lastTerm": "2022-su",
        "difficulty": 9
      },
      {
        "name": "Gonzalez, Daniel",
        "students": 113,
        "averageGpa": 2.81,
        "aShare": 0.34,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 10
      },
      {
        "name": "Parthasarathy, Madhusudan",
        "students": 99,
        "averageGpa": 3.03,
        "aShare": 0.46,
        "firstTerm": "2021-sp",
        "lastTerm": "2022-sp",
        "difficulty": 8
      },
      {
        "name": "Braught, Katherine M",
        "students": 72,
        "averageGpa": 3.33,
        "aShare": 0.58,
        "firstTerm": "2026-su",
        "lastTerm": "2026-su",
        "difficulty": 6
      },
      {
        "name": "Chen, Hongxuan",
        "students": 52,
        "averageGpa": 3.31,
        "aShare": 0.5,
        "firstTerm": "2025-su",
        "lastTerm": "2025-su",
        "difficulty": 8
      },
      {
        "name": "Ludden, Ian G",
        "students": 47,
        "averageGpa": 3.59,
        "aShare": 0.72,
        "firstTerm": "2021-wi",
        "lastTerm": "2021-wi",
        "difficulty": 4
      },
      {
        "name": "Lin, Patrick",
        "students": 39,
        "averageGpa": 3.27,
        "aShare": 0.51,
        "firstTerm": "2021-wi",
        "lastTerm": "2021-wi",
        "difficulty": 8
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Fleck, M",
          "grades": {
            "name": "Fleck, Margaret M",
            "students": 1392,
            "averageGpa": 3.23,
            "aShare": 0.51,
            "firstTerm": "2021-sp",
            "lastTerm": "2026-sp",
            "difficulty": 8
          }
        },
        {
          "name": "Gonzalez, D",
          "grades": {
            "name": "Gonzalez, Daniel",
            "students": 113,
            "averageGpa": 2.81,
            "aShare": 0.34,
            "firstTerm": "2026-sp",
            "lastTerm": "2026-sp",
            "difficulty": 10
          }
        }
      ]
    },
    "difficulty": 8
  },
  "CS 196": {
    "students": 354,
    "averageGpa": 3.93,
    "aShare": 0.96,
    "instructors": [
      {
        "name": "Challen, Geoffrey W",
        "students": 354,
        "averageGpa": 3.93,
        "aShare": 0.96,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-sp",
        "difficulty": 1
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 1
  },
  "CS 199": {
    "students": 168,
    "averageGpa": 3.72,
    "aShare": 0.83,
    "instructors": [
      {
        "name": "Nowak, Michael",
        "students": 69,
        "averageGpa": 3.45,
        "aShare": 0.62,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-su",
        "difficulty": 6
      },
      {
        "name": "Lewis, Colleen M",
        "students": 40,
        "averageGpa": 3.9,
        "aShare": 0.98,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 0
      },
      {
        "name": "Schatz, Jule",
        "students": 37,
        "averageGpa": 3.89,
        "aShare": 0.97,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 0
      },
      {
        "name": "Asplund, Joshua T",
        "students": 22,
        "averageGpa": 3.91,
        "aShare": 0.95,
        "firstTerm": "2022-sp",
        "lastTerm": "2022-sp",
        "difficulty": 1
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Lewis, C",
          "grades": {
            "name": "Lewis, Colleen M",
            "students": 40,
            "averageGpa": 3.9,
            "aShare": 0.98,
            "firstTerm": "2021-fa",
            "lastTerm": "2021-fa",
            "difficulty": 0
          }
        },
        {
          "name": "Nowak, M",
          "grades": {
            "name": "Nowak, Michael",
            "students": 69,
            "averageGpa": 3.45,
            "aShare": 0.62,
            "firstTerm": "2021-sp",
            "lastTerm": "2021-su",
            "difficulty": 6
          }
        },
        {
          "name": "Gonzalez, D",
          "grades": null
        },
        {
          "name": "Erickson, J",
          "grades": null
        },
        {
          "name": "Solomon, B",
          "grades": null
        },
        {
          "name": "Angrave, L",
          "grades": {
            "name": "Angrave, Lawrence C",
            "students": 321,
            "averageGpa": 3.71,
            "aShare": 0.86,
            "firstTerm": "2009-fa",
            "lastTerm": "2017-wi",
            "older": true,
            "difficulty": 2
          }
        },
        {
          "name": "Challen, G",
          "grades": null
        },
        {
          "name": "Amato, N",
          "grades": null
        },
        {
          "name": "Gertner, Y",
          "grades": null
        }
      ]
    },
    "difficulty": 2
  },
  "CS 210": {
    "students": 676,
    "averageGpa": 3.62,
    "aShare": 0.7,
    "instructors": [
      {
        "name": "Cunningham, Ryan M",
        "students": 676,
        "averageGpa": 3.62,
        "aShare": 0.7,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-sp",
        "difficulty": 4
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Cunningham, R",
          "grades": {
            "name": "Cunningham, Ryan M",
            "students": 676,
            "averageGpa": 3.62,
            "aShare": 0.7,
            "firstTerm": "2021-fa",
            "lastTerm": "2026-sp",
            "difficulty": 4
          }
        },
        {
          "name": "Watkins, A",
          "grades": null
        },
        {
          "name": "Winter, G",
          "grades": null
        }
      ]
    },
    "difficulty": 4
  },
  "CS 211": {
    "students": 1116,
    "averageGpa": 3.7,
    "aShare": 0.78,
    "instructors": [
      {
        "name": "Cunningham, Ryan M",
        "students": 1116,
        "averageGpa": 3.7,
        "aShare": 0.78,
        "firstTerm": "2022-fa",
        "lastTerm": "2026-sp",
        "difficulty": 3
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Winter, G",
          "grades": null
        },
        {
          "name": "Cunningham, R",
          "grades": {
            "name": "Cunningham, Ryan M",
            "students": 1116,
            "averageGpa": 3.7,
            "aShare": 0.78,
            "firstTerm": "2022-fa",
            "lastTerm": "2026-sp",
            "difficulty": 3
          }
        },
        {
          "name": "Watkins, A",
          "grades": null
        }
      ]
    },
    "difficulty": 3
  },
  "CS 222": {
    "students": 3513,
    "averageGpa": 3.86,
    "aShare": 0.92,
    "instructors": [
      {
        "name": "Woodley, Michael J",
        "students": 3513,
        "averageGpa": 3.86,
        "aShare": 0.92,
        "firstTerm": "2022-fa",
        "lastTerm": "2026-sp",
        "difficulty": 1
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Woodley, M",
          "grades": {
            "name": "Woodley, Michael J",
            "students": 3513,
            "averageGpa": 3.86,
            "aShare": 0.92,
            "firstTerm": "2022-fa",
            "lastTerm": "2026-sp",
            "difficulty": 1
          }
        }
      ]
    },
    "difficulty": 1
  },
  "CS 225": {
    "students": 8731,
    "averageGpa": 3.46,
    "aShare": 0.71,
    "instructors": [
      {
        "name": "Evans, Graham C",
        "students": 4909,
        "averageGpa": 3.45,
        "aShare": 0.71,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-sp",
        "difficulty": 4
      },
      {
        "name": "Solomon, Brad R",
        "students": 3481,
        "averageGpa": 3.48,
        "aShare": 0.71,
        "firstTerm": "2022-sp",
        "lastTerm": "2026-sp",
        "difficulty": 4
      },
      {
        "name": "Kindratenko, Volodymyr",
        "students": 301,
        "averageGpa": 3.53,
        "aShare": 0.75,
        "firstTerm": "2024-sp",
        "lastTerm": "2026-sp",
        "difficulty": 3
      },
      {
        "name": "Koe, Kendall F",
        "students": 40,
        "averageGpa": 3.02,
        "aShare": 0.53,
        "firstTerm": "2025-su",
        "lastTerm": "2025-su",
        "difficulty": 7
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Erickson, J",
          "grades": null
        },
        {
          "name": "Solomon, B",
          "grades": {
            "name": "Solomon, Brad R",
            "students": 3481,
            "averageGpa": 3.48,
            "aShare": 0.71,
            "firstTerm": "2022-sp",
            "lastTerm": "2026-sp",
            "difficulty": 4
          }
        }
      ]
    },
    "difficulty": 4
  },
  "CS 233": {
    "students": 3385,
    "averageGpa": 3.64,
    "aShare": 0.79,
    "instructors": [
      {
        "name": "Herman, Geoffrey L",
        "students": 2802,
        "averageGpa": 3.64,
        "aShare": 0.79,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-sp",
        "difficulty": 3
      },
      {
        "name": "Zilles, Craig",
        "students": 558,
        "averageGpa": 3.64,
        "aShare": 0.78,
        "firstTerm": "2024-fa",
        "lastTerm": "2025-sp",
        "difficulty": 3
      },
      {
        "name": "Wong, Ryan",
        "students": 25,
        "averageGpa": 3.8,
        "aShare": 0.92,
        "firstTerm": "2023-fa",
        "lastTerm": "2023-fa",
        "difficulty": 1
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Stoica, B",
          "grades": null
        },
        {
          "name": "Youn, C",
          "grades": null
        }
      ]
    },
    "difficulty": 3
  },
  "CS 242": {
    "students": 196,
    "averageGpa": 3.41,
    "aShare": 0.63,
    "instructors": [
      {
        "name": "Woodley, Michael J",
        "students": 196,
        "averageGpa": 3.41,
        "aShare": 0.63,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-sp",
        "difficulty": 6
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 6
  },
  "CS 277": {
    "students": 585,
    "averageGpa": 3.67,
    "aShare": 0.76,
    "instructors": [
      {
        "name": "Solomon, Brad R",
        "students": 302,
        "averageGpa": 3.6,
        "aShare": 0.71,
        "firstTerm": "2023-sp",
        "lastTerm": "2025-sp",
        "difficulty": 4
      },
      {
        "name": "Viswanathan, Mahesh",
        "students": 283,
        "averageGpa": 3.74,
        "aShare": 0.82,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 2
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Srimath Tirumala, H",
          "grades": null
        }
      ]
    },
    "difficulty": 3
  },
  "CS 296": {
    "students": 66,
    "averageGpa": 3.78,
    "aShare": 0.91,
    "instructors": [
      {
        "name": "Solomon, Brad R",
        "students": 66,
        "averageGpa": 3.78,
        "aShare": 0.91,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 1
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 1
  },
  "CS 307": {
    "students": 866,
    "averageGpa": 3.66,
    "aShare": 0.79,
    "instructors": [
      {
        "name": "Dalpiaz, David M",
        "students": 700,
        "averageGpa": 3.68,
        "aShare": 0.79,
        "firstTerm": "2023-fa",
        "lastTerm": "2025-sp",
        "difficulty": 3
      },
      {
        "name": "Robles Granda, Pablo D",
        "students": 166,
        "averageGpa": 3.59,
        "aShare": 0.77,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 3
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Fagen-Ulmschneider, W",
          "grades": null
        }
      ]
    },
    "difficulty": 3
  },
  "CS 340": {
    "students": 1278,
    "averageGpa": 3.46,
    "aShare": 0.69,
    "instructors": [
      {
        "name": "Tychonievich, Luther A",
        "students": 511,
        "averageGpa": 3.51,
        "aShare": 0.71,
        "firstTerm": "2024-fa",
        "lastTerm": "2025-sp",
        "difficulty": 4
      },
      {
        "name": "Schatz, Jule",
        "students": 367,
        "averageGpa": 3.45,
        "aShare": 0.68,
        "firstTerm": "2025-fa",
        "lastTerm": "2026-sp",
        "difficulty": 4
      },
      {
        "name": "Fagen-Ulmschnei, Wade A",
        "students": 261,
        "averageGpa": 3.33,
        "aShare": 0.63,
        "firstTerm": "2022-fa",
        "lastTerm": "2023-sp",
        "difficulty": 6
      },
      {
        "name": "Evans, Graham C",
        "students": 139,
        "averageGpa": 3.54,
        "aShare": 0.75,
        "firstTerm": "2023-fa",
        "lastTerm": "2023-fa",
        "difficulty": 3
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Tychonievich, L",
          "grades": {
            "name": "Tychonievich, Luther A",
            "students": 511,
            "averageGpa": 3.51,
            "aShare": 0.71,
            "firstTerm": "2024-fa",
            "lastTerm": "2025-sp",
            "difficulty": 4
          }
        }
      ]
    },
    "difficulty": 4
  },
  "CS 341": {
    "students": 2306,
    "averageGpa": 3.64,
    "aShare": 0.79,
    "instructors": [
      {
        "name": "Angrave, Lawrence",
        "students": 2306,
        "averageGpa": 3.64,
        "aShare": 0.79,
        "firstTerm": "2022-fa",
        "lastTerm": "2026-sp",
        "difficulty": 3
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Angrave, L",
          "grades": {
            "name": "Angrave, Lawrence",
            "students": 2306,
            "averageGpa": 3.64,
            "aShare": 0.79,
            "firstTerm": "2022-fa",
            "lastTerm": "2026-sp",
            "difficulty": 3
          }
        }
      ]
    },
    "difficulty": 3
  },
  "CS 357": {
    "students": 4659,
    "averageGpa": 3.5,
    "aShare": 0.69,
    "instructors": [
      {
        "name": "Silva, Mariana T",
        "students": 4659,
        "averageGpa": 3.5,
        "aShare": 0.69,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-sp",
        "difficulty": 4
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Silva, M",
          "grades": {
            "name": "Silva, Mariana T",
            "students": 4659,
            "averageGpa": 3.5,
            "aShare": 0.69,
            "firstTerm": "2021-fa",
            "lastTerm": "2026-sp",
            "difficulty": 4
          }
        }
      ]
    },
    "difficulty": 4
  },
  "CS 361": {
    "students": 2810,
    "averageGpa": 3.52,
    "aShare": 0.69,
    "instructors": [
      {
        "name": "Liu, Hongye",
        "students": 2810,
        "averageGpa": 3.52,
        "aShare": 0.69,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-sp",
        "difficulty": 4
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Liu, H",
          "grades": {
            "name": "Liu, Hongye",
            "students": 2810,
            "averageGpa": 3.52,
            "aShare": 0.69,
            "firstTerm": "2021-fa",
            "lastTerm": "2026-sp",
            "difficulty": 4
          }
        }
      ]
    },
    "difficulty": 4
  },
  "CS 374": {
    "students": 6676,
    "averageGpa": 3.07,
    "aShare": 0.41,
    "instructors": [
      {
        "name": "Kani, Nickvash",
        "students": 1514,
        "averageGpa": 3.19,
        "aShare": 0.51,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-su",
        "difficulty": 8
      },
      {
        "name": "Chekuri, Chandra S",
        "students": 1170,
        "averageGpa": 2.92,
        "aShare": 0.35,
        "firstTerm": "2021-sp",
        "lastTerm": "2025-sp",
        "difficulty": 10
      },
      {
        "name": "Erickson, Jeff G",
        "students": 1140,
        "averageGpa": 3.01,
        "aShare": 0.37,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-fa",
        "difficulty": 10
      },
      {
        "name": "Mehta, Ruta",
        "students": 856,
        "averageGpa": 3.05,
        "aShare": 0.38,
        "firstTerm": "2024-sp",
        "lastTerm": "2026-sp",
        "difficulty": 10
      },
      {
        "name": "Umrawal, Abhishek Kumar",
        "students": 721,
        "averageGpa": 3.2,
        "aShare": 0.4,
        "firstTerm": "2024-sp",
        "lastTerm": "2026-sp",
        "difficulty": 9
      },
      {
        "name": "Har-Peled, Sariel",
        "students": 624,
        "averageGpa": 3.06,
        "aShare": 0.4,
        "firstTerm": "2022-fa",
        "lastTerm": "2024-fa",
        "difficulty": 9
      },
      {
        "name": "Chan, Timothy M",
        "students": 334,
        "averageGpa": 2.89,
        "aShare": 0.34,
        "firstTerm": "2022-sp",
        "lastTerm": "2022-sp",
        "difficulty": 10
      },
      {
        "name": "Abraham, Ivan T",
        "students": 317,
        "averageGpa": 3.22,
        "aShare": 0.45,
        "firstTerm": "2024-fa",
        "lastTerm": "2024-fa",
        "difficulty": 9
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Fox, E",
          "grades": null
        },
        {
          "name": "Alabi, D",
          "grades": null
        },
        {
          "name": "Luo, N",
          "grades": null
        }
      ]
    },
    "difficulty": 9
  },
  "CS 400": {
    "students": 21,
    "averageGpa": 3.51,
    "aShare": 0.67,
    "instructors": [
      {
        "name": "Williams, Tiffani L",
        "students": 21,
        "averageGpa": 3.51,
        "aShare": 0.67,
        "firstTerm": "2024-fa",
        "lastTerm": "2024-fa",
        "difficulty": 5
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 5
  },
  "CS 401": {
    "students": 23,
    "averageGpa": 3.8,
    "aShare": 0.78,
    "instructors": [
      {
        "name": "Gertner, Yael",
        "students": 23,
        "averageGpa": 3.8,
        "aShare": 0.78,
        "firstTerm": "2024-fa",
        "lastTerm": "2024-fa",
        "difficulty": 3
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 3
  },
  "CS 402": {
    "students": 25,
    "averageGpa": 3.71,
    "aShare": 0.76,
    "instructors": [
      {
        "name": "Williams, Tiffani L",
        "students": 25,
        "averageGpa": 3.71,
        "aShare": 0.76,
        "firstTerm": "2023-sp",
        "lastTerm": "2023-sp",
        "difficulty": 3
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Williams, T",
          "grades": {
            "name": "Williams, Tiffani L",
            "students": 25,
            "averageGpa": 3.71,
            "aShare": 0.76,
            "firstTerm": "2023-sp",
            "lastTerm": "2023-sp",
            "difficulty": 3
          }
        }
      ]
    },
    "difficulty": 3
  },
  "CS 403": {
    "students": 27,
    "averageGpa": 3.53,
    "aShare": 0.63,
    "instructors": [
      {
        "name": "Gertner, Yael",
        "students": 27,
        "averageGpa": 3.53,
        "aShare": 0.63,
        "firstTerm": "2023-sp",
        "lastTerm": "2023-sp",
        "difficulty": 6
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Gertner, Y",
          "grades": {
            "name": "Gertner, Yael",
            "students": 27,
            "averageGpa": 3.53,
            "aShare": 0.63,
            "firstTerm": "2023-sp",
            "lastTerm": "2023-sp",
            "difficulty": 6
          }
        }
      ]
    },
    "difficulty": 6
  },
  "CS 409": {
    "students": 871,
    "averageGpa": 3.59,
    "aShare": 0.73,
    "instructors": [
      {
        "name": "Kumar, Ranjitha",
        "students": 871,
        "averageGpa": 3.59,
        "aShare": 0.73,
        "firstTerm": "2022-fa",
        "lastTerm": "2025-fa",
        "difficulty": 4
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 4
  },
  "CS 410": {
    "students": 2294,
    "averageGpa": 3.89,
    "aShare": 0.93,
    "instructors": [
      {
        "name": "Zhai, Chengxiang",
        "students": 1401,
        "averageGpa": 3.88,
        "aShare": 0.93,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-fa",
        "difficulty": 1
      },
      {
        "name": "Robles Granda, Pablo D",
        "students": 893,
        "averageGpa": 3.9,
        "aShare": 0.93,
        "firstTerm": "2023-fa",
        "lastTerm": "2026-sp",
        "difficulty": 1
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Robles Granda, P",
          "grades": {
            "name": "Robles Granda, Pablo D",
            "students": 893,
            "averageGpa": 3.9,
            "aShare": 0.93,
            "firstTerm": "2023-fa",
            "lastTerm": "2026-sp",
            "difficulty": 1
          }
        }
      ]
    },
    "difficulty": 1
  },
  "CS 411": {
    "students": 7619,
    "averageGpa": 3.77,
    "aShare": 0.86,
    "instructors": [
      {
        "name": "Alawini, Abdussalam A",
        "students": 5896,
        "averageGpa": 3.75,
        "aShare": 0.85,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-su",
        "difficulty": 2
      },
      {
        "name": "Chang, Kevin C",
        "students": 1595,
        "averageGpa": 3.84,
        "aShare": 0.9,
        "firstTerm": "2021-sp",
        "lastTerm": "2026-sp",
        "difficulty": 1
      },
      {
        "name": "Kang, Daniel",
        "students": 84,
        "averageGpa": 3.38,
        "aShare": 0.55,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 7
      },
      {
        "name": "Park, Yongjoo",
        "students": 44,
        "averageGpa": 3.78,
        "aShare": 0.8,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 2
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Chang, K",
          "grades": {
            "name": "Chang, Kevin C",
            "students": 1595,
            "averageGpa": 3.84,
            "aShare": 0.9,
            "firstTerm": "2021-sp",
            "lastTerm": "2026-sp",
            "difficulty": 1
          }
        },
        {
          "name": "Alawini, A",
          "grades": {
            "name": "Alawini, Abdussalam A",
            "students": 5896,
            "averageGpa": 3.75,
            "aShare": 0.85,
            "firstTerm": "2021-fa",
            "lastTerm": "2026-su",
            "difficulty": 2
          }
        }
      ]
    },
    "difficulty": 2
  },
  "CS 412": {
    "students": 3072,
    "averageGpa": 3.57,
    "aShare": 0.72,
    "instructors": [
      {
        "name": "Tahboub, Ruby",
        "students": 1028,
        "averageGpa": 3.71,
        "aShare": 0.82,
        "firstTerm": "2024-fa",
        "lastTerm": "2026-su",
        "difficulty": 2
      },
      {
        "name": "Banerjee, Arindam",
        "students": 916,
        "averageGpa": 3.54,
        "aShare": 0.73,
        "firstTerm": "2021-fa",
        "lastTerm": "2024-fa",
        "difficulty": 4
      },
      {
        "name": "Han, Jiawei",
        "students": 661,
        "averageGpa": 3.56,
        "aShare": 0.7,
        "firstTerm": "2021-sp",
        "lastTerm": "2024-sp",
        "difficulty": 4
      },
      {
        "name": "Tong, Hanghang",
        "students": 467,
        "averageGpa": 3.32,
        "aShare": 0.53,
        "firstTerm": "2022-sp",
        "lastTerm": "2025-fa",
        "difficulty": 7
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Tahboub, R",
          "grades": {
            "name": "Tahboub, Ruby",
            "students": 1028,
            "averageGpa": 3.71,
            "aShare": 0.82,
            "firstTerm": "2024-fa",
            "lastTerm": "2026-su",
            "difficulty": 2
          }
        }
      ]
    },
    "difficulty": 4
  },
  "CS 415": {
    "students": 1756,
    "averageGpa": 3.75,
    "aShare": 0.83,
    "instructors": [
      {
        "name": "Shaffer, Eric G",
        "students": 1756,
        "averageGpa": 3.75,
        "aShare": 0.83,
        "firstTerm": "2022-fa",
        "lastTerm": "2026-sp",
        "difficulty": 2
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Shaffer, E",
          "grades": {
            "name": "Shaffer, Eric G",
            "students": 1756,
            "averageGpa": 3.75,
            "aShare": 0.83,
            "firstTerm": "2022-fa",
            "lastTerm": "2026-sp",
            "difficulty": 2
          }
        }
      ]
    },
    "difficulty": 2
  },
  "CS 416": {
    "students": 2196,
    "averageGpa": 3.84,
    "aShare": 0.9,
    "instructors": [
      {
        "name": "Hart, John C",
        "students": 2196,
        "averageGpa": 3.84,
        "aShare": 0.9,
        "firstTerm": "2021-su",
        "lastTerm": "2026-su",
        "difficulty": 1
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 1
  },
  "CS 417": {
    "students": 82,
    "averageGpa": 3.83,
    "aShare": 0.9,
    "instructors": [
      {
        "name": "McPherson, David",
        "students": 82,
        "averageGpa": 3.83,
        "aShare": 0.9,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 1
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Mimnaugh, K",
          "grades": null
        }
      ]
    },
    "difficulty": 1
  },
  "CS 418": {
    "students": 1000,
    "averageGpa": 3.4,
    "aShare": 0.68,
    "instructors": [
      {
        "name": "Tychonievich, Luther A",
        "students": 632,
        "averageGpa": 3.41,
        "aShare": 0.73,
        "firstTerm": "2022-fa",
        "lastTerm": "2025-fa",
        "difficulty": 4
      },
      {
        "name": "Shaffer, Eric G",
        "students": 235,
        "averageGpa": 3.26,
        "aShare": 0.56,
        "firstTerm": "2021-sp",
        "lastTerm": "2022-sp",
        "difficulty": 7
      },
      {
        "name": "Hart, John C",
        "students": 133,
        "averageGpa": 3.59,
        "aShare": 0.71,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 4
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 4
  },
  "CS 419": {
    "students": 32,
    "averageGpa": 3.48,
    "aShare": 0.75,
    "instructors": [
      {
        "name": "Shaffer, Eric G",
        "students": 32,
        "averageGpa": 3.48,
        "aShare": 0.75,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 3
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 3
  },
  "CS 420": {
    "students": 117,
    "averageGpa": 3.61,
    "aShare": 0.74,
    "instructors": [
      {
        "name": "Kanakagiri, Raghavendra",
        "students": 117,
        "averageGpa": 3.61,
        "aShare": 0.74,
        "firstTerm": "2022-fa",
        "lastTerm": "2023-sp",
        "difficulty": 4
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 4
  },
  "CS 421": {
    "students": 4868,
    "averageGpa": 3.46,
    "aShare": 0.7,
    "instructors": [
      {
        "name": "Beckman, Mattox A",
        "students": 2466,
        "averageGpa": 3.54,
        "aShare": 0.75,
        "firstTerm": "2021-sp",
        "lastTerm": "2026-su",
        "difficulty": 3
      },
      {
        "name": "Gunter, Elsa",
        "students": 2105,
        "averageGpa": 3.37,
        "aShare": 0.64,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-fa",
        "difficulty": 5
      },
      {
        "name": "Misailovic, Sasa",
        "students": 152,
        "averageGpa": 3.39,
        "aShare": 0.61,
        "firstTerm": "2024-fa",
        "lastTerm": "2024-fa",
        "difficulty": 6
      },
      {
        "name": "Ringer, Talia L",
        "students": 77,
        "averageGpa": 3.45,
        "aShare": 0.65,
        "firstTerm": "2023-fa",
        "lastTerm": "2023-fa",
        "difficulty": 5
      },
      {
        "name": "Butler, Liia M",
        "students": 68,
        "averageGpa": 3.67,
        "aShare": 0.85,
        "firstTerm": "2021-wi",
        "lastTerm": "2021-wi",
        "difficulty": 2
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Beckman, M",
          "grades": {
            "name": "Beckman, Mattox A",
            "students": 2466,
            "averageGpa": 3.54,
            "aShare": 0.75,
            "firstTerm": "2021-sp",
            "lastTerm": "2026-su",
            "difficulty": 3
          }
        },
        {
          "name": "Evans, C",
          "grades": null
        }
      ]
    },
    "difficulty": 4
  },
  "CS 423": {
    "students": 556,
    "averageGpa": 3.62,
    "aShare": 0.7,
    "instructors": [
      {
        "name": "Xu, Tianyin",
        "students": 337,
        "averageGpa": 3.65,
        "aShare": 0.7,
        "firstTerm": "2022-fa",
        "lastTerm": "2025-fa",
        "difficulty": 4
      },
      {
        "name": "Fagen-Ulmschnei, Wade A",
        "students": 84,
        "averageGpa": 3.54,
        "aShare": 0.67,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 5
      },
      {
        "name": "Kesavan, Ram",
        "students": 74,
        "averageGpa": 3.33,
        "aShare": 0.5,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 8
      },
      {
        "name": "Alagappan, Ramnatthan",
        "students": 61,
        "averageGpa": 3.89,
        "aShare": 0.93,
        "firstTerm": "2025-sp",
        "lastTerm": "2025-sp",
        "difficulty": 1
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Kesavan, R",
          "grades": {
            "name": "Kesavan, Ram",
            "students": 74,
            "averageGpa": 3.33,
            "aShare": 0.5,
            "firstTerm": "2026-sp",
            "lastTerm": "2026-sp",
            "difficulty": 8
          }
        }
      ]
    },
    "difficulty": 4
  },
  "CS 424": {
    "students": 196,
    "averageGpa": 3.7,
    "aShare": 0.72,
    "instructors": [
      {
        "name": "Abdelzaher, Tarek",
        "students": 196,
        "averageGpa": 3.7,
        "aShare": 0.72,
        "firstTerm": "2021-fa",
        "lastTerm": "2024-fa",
        "difficulty": 4
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 4
  },
  "CS 425": {
    "students": 2988,
    "averageGpa": 3.4,
    "aShare": 0.53,
    "instructors": [
      {
        "name": "Gupta, Indranil",
        "students": 1827,
        "averageGpa": 3.52,
        "aShare": 0.6,
        "firstTerm": "2022-fa",
        "lastTerm": "2025-fa",
        "difficulty": 6
      },
      {
        "name": "Mittal, Radhika",
        "students": 1022,
        "averageGpa": 3.19,
        "aShare": 0.41,
        "firstTerm": "2021-sp",
        "lastTerm": "2026-sp",
        "difficulty": 9
      },
      {
        "name": "Borisov, Nikita",
        "students": 139,
        "averageGpa": 3.25,
        "aShare": 0.53,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 7
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Kesavan, R",
          "grades": null
        },
        {
          "name": "Mittal, R",
          "grades": {
            "name": "Mittal, Radhika",
            "students": 1022,
            "averageGpa": 3.19,
            "aShare": 0.41,
            "firstTerm": "2021-sp",
            "lastTerm": "2026-sp",
            "difficulty": 9
          }
        }
      ]
    },
    "difficulty": 7
  },
  "CS 426": {
    "students": 136,
    "averageGpa": 3.46,
    "aShare": 0.59,
    "instructors": [
      {
        "name": "Adve, Vikram S",
        "students": 65,
        "averageGpa": 3.33,
        "aShare": 0.48,
        "firstTerm": "2022-fa",
        "lastTerm": "2025-fa",
        "difficulty": 8
      },
      {
        "name": "Misailovic, Sasa",
        "students": 36,
        "averageGpa": 3.59,
        "aShare": 0.67,
        "firstTerm": "2023-fa",
        "lastTerm": "2023-fa",
        "difficulty": 5
      },
      {
        "name": "Mendis, Thirimadura C",
        "students": 35,
        "averageGpa": 3.56,
        "aShare": 0.71,
        "firstTerm": "2024-fa",
        "lastTerm": "2024-fa",
        "difficulty": 4
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 6
  },
  "CS 427": {
    "students": 2279,
    "averageGpa": 3.75,
    "aShare": 0.85,
    "instructors": [
      {
        "name": "Zhang, Lingming",
        "students": 909,
        "averageGpa": 3.76,
        "aShare": 0.86,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-fa",
        "difficulty": 2
      },
      {
        "name": "Jabbarvand Behr, Reyhaneh",
        "students": 714,
        "averageGpa": 3.78,
        "aShare": 0.86,
        "firstTerm": "2021-fa",
        "lastTerm": "2023-fa",
        "difficulty": 2
      },
      {
        "name": "Marinov, Darko",
        "students": 656,
        "averageGpa": 3.71,
        "aShare": 0.81,
        "firstTerm": "2025-sp",
        "lastTerm": "2026-sp",
        "difficulty": 2
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Lou, Y",
          "grades": null
        },
        {
          "name": "Marinov, D",
          "grades": {
            "name": "Marinov, Darko",
            "students": 656,
            "averageGpa": 3.71,
            "aShare": 0.81,
            "firstTerm": "2025-sp",
            "lastTerm": "2026-sp",
            "difficulty": 2
          }
        }
      ]
    },
    "difficulty": 2
  },
  "CS 431": {
    "students": 123,
    "averageGpa": 3.6,
    "aShare": 0.63,
    "instructors": [
      {
        "name": "Sha, Lui R",
        "students": 123,
        "averageGpa": 3.6,
        "aShare": 0.63,
        "firstTerm": "2023-sp",
        "lastTerm": "2026-sp",
        "difficulty": 6
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Sha, L",
          "grades": {
            "name": "Sha, Lui R",
            "students": 123,
            "averageGpa": 3.6,
            "aShare": 0.63,
            "firstTerm": "2023-sp",
            "lastTerm": "2026-sp",
            "difficulty": 6
          }
        }
      ]
    },
    "difficulty": 6
  },
  "CS 433": {
    "students": 390,
    "averageGpa": 3.37,
    "aShare": 0.55,
    "instructors": [
      {
        "name": "Ghose, Saugata",
        "students": 165,
        "averageGpa": 3.32,
        "aShare": 0.53,
        "firstTerm": "2023-fa",
        "lastTerm": "2025-fa",
        "difficulty": 7
      },
      {
        "name": "Adve, Sarita V",
        "students": 112,
        "averageGpa": 3.32,
        "aShare": 0.49,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-sp",
        "difficulty": 8
      },
      {
        "name": "Fletcher, Christopher W",
        "students": 89,
        "averageGpa": 3.5,
        "aShare": 0.64,
        "firstTerm": "2021-sp",
        "lastTerm": "2023-sp",
        "difficulty": 5
      },
      {
        "name": "Talati, Nishil R",
        "students": 24,
        "averageGpa": 3.6,
        "aShare": 0.63,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 6
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Talati, N",
          "grades": {
            "name": "Talati, Nishil R",
            "students": 24,
            "averageGpa": 3.6,
            "aShare": 0.63,
            "firstTerm": "2026-sp",
            "lastTerm": "2026-sp",
            "difficulty": 6
          }
        }
      ]
    },
    "difficulty": 7
  },
  "CS 435": {
    "students": 859,
    "averageGpa": 3.67,
    "aShare": 0.82,
    "instructors": [
      {
        "name": "Godfrey, Philip B",
        "students": 859,
        "averageGpa": 3.67,
        "aShare": 0.82,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-sp",
        "difficulty": 2
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Godfrey, P",
          "grades": {
            "name": "Godfrey, Philip B",
            "students": 859,
            "averageGpa": 3.67,
            "aShare": 0.82,
            "firstTerm": "2021-fa",
            "lastTerm": "2026-sp",
            "difficulty": 2
          }
        }
      ]
    },
    "difficulty": 2
  },
  "CS 437": {
    "students": 1274,
    "averageGpa": 3.66,
    "aShare": 0.84,
    "instructors": [
      {
        "name": "Caesar, Matthew C",
        "students": 1274,
        "averageGpa": 3.66,
        "aShare": 0.84,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-sp",
        "difficulty": 2
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Caesar, M",
          "grades": {
            "name": "Caesar, Matthew C",
            "students": 1274,
            "averageGpa": 3.66,
            "aShare": 0.84,
            "firstTerm": "2021-fa",
            "lastTerm": "2026-sp",
            "difficulty": 2
          }
        },
        {
          "name": "Soltanaghai, E",
          "grades": null
        }
      ]
    },
    "difficulty": 2
  },
  "CS 438": {
    "students": 1409,
    "averageGpa": 3.52,
    "aShare": 0.63,
    "instructors": [
      {
        "name": "Roy Choudhury, Romit",
        "students": 442,
        "averageGpa": 3.55,
        "aShare": 0.64,
        "firstTerm": "2021-fa",
        "lastTerm": "2023-fa",
        "difficulty": 5
      },
      {
        "name": "Vasisht, Deepak",
        "students": 386,
        "averageGpa": 3.6,
        "aShare": 0.66,
        "firstTerm": "2022-sp",
        "lastTerm": "2024-sp",
        "difficulty": 5
      },
      {
        "name": "Wei, Yu-Lin",
        "students": 297,
        "averageGpa": 3.54,
        "aShare": 0.63,
        "firstTerm": "2024-fa",
        "lastTerm": "2025-fa",
        "difficulty": 6
      },
      {
        "name": "Soltanaghai, Elahe",
        "students": 157,
        "averageGpa": 3.53,
        "aShare": 0.69,
        "firstTerm": "2025-sp",
        "lastTerm": "2025-sp",
        "difficulty": 4
      },
      {
        "name": "Kravets, Robin H",
        "students": 127,
        "averageGpa": 3.15,
        "aShare": 0.47,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 8
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Kravets, R",
          "grades": {
            "name": "Kravets, Robin H",
            "students": 127,
            "averageGpa": 3.15,
            "aShare": 0.47,
            "firstTerm": "2026-sp",
            "lastTerm": "2026-sp",
            "difficulty": 8
          }
        },
        {
          "name": "Yan, F",
          "grades": null
        }
      ]
    },
    "difficulty": 6
  },
  "CS 440": {
    "students": 4256,
    "averageGpa": 3.49,
    "aShare": 0.65,
    "instructors": [
      {
        "name": "Hasegawa-Johnso, Mark A",
        "students": 2353,
        "averageGpa": 3.57,
        "aShare": 0.69,
        "firstTerm": "2021-sp",
        "lastTerm": "2026-sp",
        "difficulty": 4
      },
      {
        "name": "Fleck, Margaret M",
        "students": 1732,
        "averageGpa": 3.36,
        "aShare": 0.57,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-fa",
        "difficulty": 6
      },
      {
        "name": "Attali, Amnon D",
        "students": 171,
        "averageGpa": 3.79,
        "aShare": 0.88,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-su",
        "difficulty": 2
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Attali, A",
          "grades": {
            "name": "Attali, Amnon D",
            "students": 171,
            "averageGpa": 3.79,
            "aShare": 0.88,
            "firstTerm": "2026-sp",
            "lastTerm": "2026-su",
            "difficulty": 2
          }
        },
        {
          "name": "Hasegawa-Johnson, M",
          "grades": null
        }
      ]
    },
    "difficulty": 5
  },
  "CS 441": {
    "students": 6666,
    "averageGpa": 3.81,
    "aShare": 0.89,
    "instructors": [
      {
        "name": "Morales Aguirre, Marco An",
        "students": 5395,
        "averageGpa": 3.79,
        "aShare": 0.87,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-sp",
        "difficulty": 2
      },
      {
        "name": "Hoiem, Derek W",
        "students": 1271,
        "averageGpa": 3.89,
        "aShare": 0.95,
        "firstTerm": "2023-sp",
        "lastTerm": "2025-fa",
        "difficulty": 1
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Morales Aguirre, M",
          "grades": {
            "name": "Morales Aguirre, Marco An",
            "students": 5395,
            "averageGpa": 3.79,
            "aShare": 0.87,
            "firstTerm": "2021-fa",
            "lastTerm": "2026-sp",
            "difficulty": 2
          }
        }
      ]
    },
    "difficulty": 2
  },
  "CS 442": {
    "students": 95,
    "averageGpa": 3.21,
    "aShare": 0.56,
    "instructors": [
      {
        "name": "Zhao, Han",
        "students": 95,
        "averageGpa": 3.21,
        "aShare": 0.56,
        "firstTerm": "2022-sp",
        "lastTerm": "2026-sp",
        "difficulty": 7
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Zhao, H",
          "grades": {
            "name": "Zhao, Han",
            "students": 95,
            "averageGpa": 3.21,
            "aShare": 0.56,
            "firstTerm": "2022-sp",
            "lastTerm": "2026-sp",
            "difficulty": 7
          }
        }
      ]
    },
    "difficulty": 7
  },
  "CS 443": {
    "students": 187,
    "averageGpa": 3.31,
    "aShare": 0.52,
    "instructors": [
      {
        "name": "Jiang, Nan",
        "students": 187,
        "averageGpa": 3.31,
        "aShare": 0.52,
        "firstTerm": "2023-sp",
        "lastTerm": "2026-sp",
        "difficulty": 7
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Jiang, N",
          "grades": {
            "name": "Jiang, Nan",
            "students": 187,
            "averageGpa": 3.31,
            "aShare": 0.52,
            "firstTerm": "2023-sp",
            "lastTerm": "2026-sp",
            "difficulty": 7
          }
        }
      ]
    },
    "difficulty": 7
  },
  "CS 444": {
    "students": 1599,
    "averageGpa": 3.68,
    "aShare": 0.81,
    "instructors": [
      {
        "name": "Lazebnik, Svetlana",
        "students": 1302,
        "averageGpa": 3.75,
        "aShare": 0.83,
        "firstTerm": "2022-sp",
        "lastTerm": "2026-sp",
        "difficulty": 2
      },
      {
        "name": "Gupta, Saurabh",
        "students": 297,
        "averageGpa": 3.38,
        "aShare": 0.72,
        "firstTerm": "2023-fa",
        "lastTerm": "2025-fa",
        "difficulty": 4
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Lazebnik, S",
          "grades": {
            "name": "Lazebnik, Svetlana",
            "students": 1302,
            "averageGpa": 3.75,
            "aShare": 0.83,
            "firstTerm": "2022-sp",
            "lastTerm": "2026-sp",
            "difficulty": 2
          }
        }
      ]
    },
    "difficulty": 2
  },
  "CS 445": {
    "students": 1470,
    "averageGpa": 3.59,
    "aShare": 0.79,
    "instructors": [
      {
        "name": "Wang, Yuxiong",
        "students": 912,
        "averageGpa": 3.55,
        "aShare": 0.76,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-sp",
        "difficulty": 3
      },
      {
        "name": "Hoiem, Derek W",
        "students": 558,
        "averageGpa": 3.65,
        "aShare": 0.83,
        "firstTerm": "2021-sp",
        "lastTerm": "2025-sp",
        "difficulty": 2
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Wang, Y",
          "grades": {
            "name": "Wang, Yuxiong",
            "students": 912,
            "averageGpa": 3.55,
            "aShare": 0.76,
            "firstTerm": "2021-fa",
            "lastTerm": "2026-sp",
            "difficulty": 3
          }
        }
      ]
    },
    "difficulty": 3
  },
  "CS 446": {
    "students": 1716,
    "averageGpa": 3.5,
    "aShare": 0.65,
    "instructors": [
      {
        "name": "Gui, Liangyan",
        "students": 736,
        "averageGpa": 3.64,
        "aShare": 0.76,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-sp",
        "difficulty": 3
      },
      {
        "name": "Telgarsky, Matus J",
        "students": 467,
        "averageGpa": 3.32,
        "aShare": 0.57,
        "firstTerm": "2021-sp",
        "lastTerm": "2023-sp",
        "difficulty": 6
      },
      {
        "name": "Zhang, Huan",
        "students": 151,
        "averageGpa": 3.46,
        "aShare": 0.51,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 8
      },
      {
        "name": "Wang, Shenlong",
        "students": 144,
        "averageGpa": 3.45,
        "aShare": 0.54,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 7
      },
      {
        "name": "Zhang, Tong",
        "students": 131,
        "averageGpa": 3.46,
        "aShare": 0.6,
        "firstTerm": "2025-sp",
        "lastTerm": "2025-sp",
        "difficulty": 6
      },
      {
        "name": "Schwing, Alexander G",
        "students": 87,
        "averageGpa": 3.38,
        "aShare": 0.61,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 6
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Gui, L",
          "grades": {
            "name": "Gui, Liangyan",
            "students": 736,
            "averageGpa": 3.64,
            "aShare": 0.76,
            "firstTerm": "2021-fa",
            "lastTerm": "2026-sp",
            "difficulty": 3
          }
        },
        {
          "name": "Liang, Z",
          "grades": null
        }
      ]
    },
    "difficulty": 5
  },
  "CS 447": {
    "students": 1757,
    "averageGpa": 3.68,
    "aShare": 0.81,
    "instructors": [
      {
        "name": "Hockenmaier, Julia C",
        "students": 1318,
        "averageGpa": 3.66,
        "aShare": 0.8,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-sp",
        "difficulty": 2
      },
      {
        "name": "Peng, Hao",
        "students": 439,
        "averageGpa": 3.76,
        "aShare": 0.85,
        "firstTerm": "2025-fa",
        "lastTerm": "2026-sp",
        "difficulty": 2
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Hockenmaier, J",
          "grades": {
            "name": "Hockenmaier, Julia C",
            "students": 1318,
            "averageGpa": 3.66,
            "aShare": 0.8,
            "firstTerm": "2021-fa",
            "lastTerm": "2025-sp",
            "difficulty": 2
          }
        }
      ]
    },
    "difficulty": 2
  },
  "CS 448": {
    "students": 272,
    "averageGpa": 3.55,
    "aShare": 0.69,
    "instructors": [
      {
        "name": "Smaragdis, Paris",
        "students": 228,
        "averageGpa": 3.55,
        "aShare": 0.69,
        "firstTerm": "2023-sp",
        "lastTerm": "2025-sp",
        "difficulty": 4
      },
      {
        "name": "Kim, Minje",
        "students": 44,
        "averageGpa": 3.56,
        "aShare": 0.68,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 4
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Kim, M",
          "grades": {
            "name": "Kim, Minje",
            "students": 44,
            "averageGpa": 3.56,
            "aShare": 0.68,
            "firstTerm": "2026-sp",
            "lastTerm": "2026-sp",
            "difficulty": 4
          }
        }
      ]
    },
    "difficulty": 4
  },
  "CS 450": {
    "students": 1204,
    "averageGpa": 3.29,
    "aShare": 0.56,
    "instructors": [
      {
        "name": "Kloeckner, Andreas P",
        "students": 535,
        "averageGpa": 3.22,
        "aShare": 0.58,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-sp",
        "difficulty": 6
      },
      {
        "name": "Solomonik, Edgar V",
        "students": 226,
        "averageGpa": 3.42,
        "aShare": 0.6,
        "firstTerm": "2021-sp",
        "lastTerm": "2023-sp",
        "difficulty": 6
      },
      {
        "name": "Fischer, Paul",
        "students": 199,
        "averageGpa": 3.4,
        "aShare": 0.55,
        "firstTerm": "2022-sp",
        "lastTerm": "2025-sp",
        "difficulty": 7
      },
      {
        "name": "Olson, Luke",
        "students": 138,
        "averageGpa": 3.17,
        "aShare": 0.48,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 8
      },
      {
        "name": "Solomonik, Edgar",
        "students": 106,
        "averageGpa": 3.29,
        "aShare": 0.49,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 8
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Fischer, P",
          "grades": {
            "name": "Fischer, Paul",
            "students": 199,
            "averageGpa": 3.4,
            "aShare": 0.55,
            "firstTerm": "2022-sp",
            "lastTerm": "2025-sp",
            "difficulty": 7
          }
        }
      ]
    },
    "difficulty": 7
  },
  "CS 460": {
    "students": 21,
    "averageGpa": 3.95,
    "aShare": 0.95,
    "instructors": [
      {
        "name": "O'Brien, Charles W",
        "students": 21,
        "averageGpa": 3.95,
        "aShare": 0.95,
        "firstTerm": "2023-fa",
        "lastTerm": "2023-fa",
        "difficulty": 1
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 1
  },
  "CS 461": {
    "students": 1185,
    "averageGpa": 2.96,
    "aShare": 0.37,
    "instructors": [
      {
        "name": "Ren, Ling",
        "students": 358,
        "averageGpa": 2.96,
        "aShare": 0.4,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-sp",
        "difficulty": 9
      },
      {
        "name": "Bailey, Michael D",
        "students": 254,
        "averageGpa": 2.96,
        "aShare": 0.34,
        "firstTerm": "2021-sp",
        "lastTerm": "2022-sp",
        "difficulty": 10
      },
      {
        "name": "Levchenko, Kirill I",
        "students": 190,
        "averageGpa": 2.86,
        "aShare": 0.31,
        "firstTerm": "2023-fa",
        "lastTerm": "2023-sp",
        "difficulty": 10
      },
      {
        "name": "Borisov, Nikita",
        "students": 168,
        "averageGpa": 2.91,
        "aShare": 0.33,
        "firstTerm": "2024-fa",
        "lastTerm": "2025-fa",
        "difficulty": 10
      },
      {
        "name": "Bates, Adam",
        "students": 145,
        "averageGpa": 3.02,
        "aShare": 0.37,
        "firstTerm": "2022-fa",
        "lastTerm": "2026-sp",
        "difficulty": 10
      },
      {
        "name": "Xing, Luyi",
        "students": 70,
        "averageGpa": 3.28,
        "aShare": 0.54,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 7
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Xing, L",
          "grades": {
            "name": "Xing, Luyi",
            "students": 70,
            "averageGpa": 3.28,
            "aShare": 0.54,
            "firstTerm": "2026-sp",
            "lastTerm": "2026-sp",
            "difficulty": 7
          }
        },
        {
          "name": "Bates, A",
          "grades": null
        }
      ]
    },
    "difficulty": 10
  },
  "CS 463": {
    "students": 712,
    "averageGpa": 3.73,
    "aShare": 0.8,
    "instructors": [
      {
        "name": "Wang, Gang",
        "students": 442,
        "averageGpa": 3.8,
        "aShare": 0.88,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-sp",
        "difficulty": 2
      },
      {
        "name": "Chandrasekaran, Varun",
        "students": 165,
        "averageGpa": 3.64,
        "aShare": 0.69,
        "firstTerm": "2024-fa",
        "lastTerm": "2025-fa",
        "difficulty": 4
      },
      {
        "name": "Liao, Xiaojing",
        "students": 105,
        "averageGpa": 3.59,
        "aShare": 0.63,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 6
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Wang, G",
          "grades": {
            "name": "Wang, Gang",
            "students": 442,
            "averageGpa": 3.8,
            "aShare": 0.88,
            "firstTerm": "2021-fa",
            "lastTerm": "2025-sp",
            "difficulty": 2
          }
        }
      ]
    },
    "difficulty": 2
  },
  "CS 464": {
    "students": 122,
    "averageGpa": 3.73,
    "aShare": 0.82,
    "instructors": [
      {
        "name": "Cobb, Camille M",
        "students": 101,
        "averageGpa": 3.76,
        "aShare": 0.83,
        "firstTerm": "2022-sp",
        "lastTerm": "2025-sp",
        "difficulty": 2
      },
      {
        "name": "Gunter, Carl",
        "students": 21,
        "averageGpa": 3.6,
        "aShare": 0.76,
        "firstTerm": "2022-fa",
        "lastTerm": "2022-fa",
        "difficulty": 3
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Cobb, C",
          "grades": {
            "name": "Cobb, Camille M",
            "students": 101,
            "averageGpa": 3.76,
            "aShare": 0.83,
            "firstTerm": "2022-sp",
            "lastTerm": "2025-sp",
            "difficulty": 2
          }
        }
      ]
    },
    "difficulty": 2
  },
  "CS 465": {
    "students": 889,
    "averageGpa": 3.66,
    "aShare": 0.75,
    "instructors": [
      {
        "name": "Bailey, Brian P",
        "students": 889,
        "averageGpa": 3.66,
        "aShare": 0.75,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-fa",
        "difficulty": 3
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Sterman, S",
          "grades": null
        }
      ]
    },
    "difficulty": 3
  },
  "CS 466": {
    "students": 488,
    "averageGpa": 3.41,
    "aShare": 0.6,
    "instructors": [
      {
        "name": "El-Kebir, Mohammed",
        "students": 310,
        "averageGpa": 3.29,
        "aShare": 0.53,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-sp",
        "difficulty": 7
      },
      {
        "name": "Peng, Jian",
        "students": 94,
        "averageGpa": 3.83,
        "aShare": 0.84,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 2
      },
      {
        "name": "Sinha, Saurabh",
        "students": 84,
        "averageGpa": 3.4,
        "aShare": 0.56,
        "firstTerm": "2022-sp",
        "lastTerm": "2022-sp",
        "difficulty": 7
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Warnow, T",
          "grades": {
            "name": "Warnow, Tandy",
            "students": 21,
            "averageGpa": 3.11,
            "aShare": 0.57,
            "firstTerm": "2017-sp",
            "lastTerm": "2017-sp",
            "older": true,
            "difficulty": 6
          }
        }
      ]
    },
    "difficulty": 6
  },
  "CS 467": {
    "students": 145,
    "averageGpa": 3.82,
    "aShare": 0.89,
    "instructors": [
      {
        "name": "Karahalios, Kyratso G",
        "students": 145,
        "averageGpa": 3.82,
        "aShare": 0.89,
        "firstTerm": "2021-sp",
        "lastTerm": "2024-sp",
        "difficulty": 2
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 2
  },
  "CS 469": {
    "students": 75,
    "averageGpa": 3.91,
    "aShare": 0.95,
    "instructors": [
      {
        "name": "Sundaram, Hari",
        "students": 75,
        "averageGpa": 3.91,
        "aShare": 0.95,
        "firstTerm": "2023-sp",
        "lastTerm": "2023-sp",
        "difficulty": 1
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 1
  },
  "CS 470": {
    "students": 133,
    "averageGpa": 3.84,
    "aShare": 0.92,
    "instructors": [
      {
        "name": "Sundaram, Hari",
        "students": 133,
        "averageGpa": 3.84,
        "aShare": 0.92,
        "firstTerm": "2024-fa",
        "lastTerm": "2025-fa",
        "difficulty": 1
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 1
  },
  "CS 473": {
    "students": 756,
    "averageGpa": 3.22,
    "aShare": 0.45,
    "instructors": [
      {
        "name": "Erickson, Jeff G",
        "students": 248,
        "averageGpa": 3.28,
        "aShare": 0.46,
        "firstTerm": "2022-fa",
        "lastTerm": "2024-fa",
        "difficulty": 8
      },
      {
        "name": "Forbes, Michael A",
        "students": 164,
        "averageGpa": 3.15,
        "aShare": 0.45,
        "firstTerm": "2022-sp",
        "lastTerm": "2026-sp",
        "difficulty": 9
      },
      {
        "name": "Chan, Timothy M",
        "students": 154,
        "averageGpa": 3.14,
        "aShare": 0.44,
        "firstTerm": "2023-sp",
        "lastTerm": "2025-sp",
        "difficulty": 9
      },
      {
        "name": "Mehta, Ruta",
        "students": 64,
        "averageGpa": 3.2,
        "aShare": 0.41,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 9
      },
      {
        "name": "Sinha, Makrand",
        "students": 63,
        "averageGpa": 3.25,
        "aShare": 0.46,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 8
      },
      {
        "name": "Howard, Christian J",
        "students": 35,
        "averageGpa": 3.2,
        "aShare": 0.43,
        "firstTerm": "2023-fa",
        "lastTerm": "2023-fa",
        "difficulty": 9
      },
      {
        "name": "Har-Peled, Sariel",
        "students": 28,
        "averageGpa": 3.61,
        "aShare": 0.61,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 6
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Har-Peled, S",
          "grades": {
            "name": "Har-Peled, Sariel",
            "students": 28,
            "averageGpa": 3.61,
            "aShare": 0.61,
            "firstTerm": "2021-fa",
            "lastTerm": "2021-fa",
            "difficulty": 6
          }
        }
      ]
    },
    "difficulty": 9
  },
  "CS 475": {
    "students": 75,
    "averageGpa": 3.61,
    "aShare": 0.8,
    "instructors": [
      {
        "name": "Viswanathan, Mahesh",
        "students": 51,
        "averageGpa": 3.67,
        "aShare": 0.88,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 2
      },
      {
        "name": "Cosman, Benjamin L",
        "students": 24,
        "averageGpa": 3.49,
        "aShare": 0.63,
        "firstTerm": "2022-sp",
        "lastTerm": "2022-sp",
        "difficulty": 6
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 2
  },
  "CS 476": {
    "students": 24,
    "averageGpa": 3.57,
    "aShare": 0.75,
    "instructors": [
      {
        "name": "Meseguer, Jose",
        "students": 24,
        "averageGpa": 3.57,
        "aShare": 0.75,
        "firstTerm": "2022-fa",
        "lastTerm": "2022-fa",
        "difficulty": 3
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Meseguer, J",
          "grades": {
            "name": "Meseguer, Jose",
            "students": 24,
            "averageGpa": 3.57,
            "aShare": 0.75,
            "firstTerm": "2022-fa",
            "lastTerm": "2022-fa",
            "difficulty": 3
          }
        }
      ]
    },
    "difficulty": 3
  },
  "CS 477": {
    "students": 279,
    "averageGpa": 3.6,
    "aShare": 0.72,
    "instructors": [
      {
        "name": "Singh, Gagandeep",
        "students": 246,
        "averageGpa": 3.61,
        "aShare": 0.72,
        "firstTerm": "2023-sp",
        "lastTerm": "2026-sp",
        "difficulty": 4
      },
      {
        "name": "Misailovic, Sasa",
        "students": 33,
        "averageGpa": 3.51,
        "aShare": 0.7,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 4
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Singh, G",
          "grades": {
            "name": "Singh, Gagandeep",
            "students": 246,
            "averageGpa": 3.61,
            "aShare": 0.72,
            "firstTerm": "2023-sp",
            "lastTerm": "2026-sp",
            "difficulty": 4
          }
        }
      ]
    },
    "difficulty": 4
  },
  "CS 484": {
    "students": 385,
    "averageGpa": 3.44,
    "aShare": 0.66,
    "instructors": [
      {
        "name": "Rauchwerger, Lawrence",
        "students": 385,
        "averageGpa": 3.44,
        "aShare": 0.66,
        "firstTerm": "2021-sp",
        "lastTerm": "2024-sp",
        "difficulty": 5
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 5
  },
  "CS 493": {
    "students": 0,
    "averageGpa": null,
    "aShare": null,
    "instructors": [],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Woodley, M",
          "grades": {
            "name": "Woodley, Michael J",
            "students": 436,
            "averageGpa": 3.63,
            "aShare": 0.73,
            "firstTerm": "2009-sp",
            "lastTerm": "2017-sp",
            "older": true,
            "difficulty": 4
          }
        }
      ]
    },
    "difficulty": null
  },
  "CS 494": {
    "students": 0,
    "averageGpa": null,
    "aShare": null,
    "instructors": [],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Woodley, M",
          "grades": {
            "name": "Woodley, Michael J",
            "students": 50,
            "averageGpa": 3.61,
            "aShare": 0.68,
            "firstTerm": "2015-sp",
            "lastTerm": "2016-sp",
            "older": true,
            "difficulty": 4
          }
        }
      ]
    },
    "difficulty": null
  },
  "CS 498": {
    "students": 5767,
    "averageGpa": 3.66,
    "aShare": 0.78,
    "instructors": [
      {
        "name": "Farivar, Reza",
        "students": 2479,
        "averageGpa": 3.58,
        "aShare": 0.7,
        "firstTerm": "2021-sp",
        "lastTerm": "2026-sp",
        "difficulty": 4
      },
      {
        "name": "Hart, John C",
        "students": 522,
        "averageGpa": 3.8,
        "aShare": 0.89,
        "firstTerm": "2021-wi",
        "lastTerm": "2021-wi",
        "difficulty": 2
      },
      {
        "name": "Morales Aguirre, Marco An",
        "students": 369,
        "averageGpa": 3.77,
        "aShare": 0.9,
        "firstTerm": "2021-sp",
        "lastTerm": "2022-sp",
        "difficulty": 1
      },
      {
        "name": "Shaffer, Eric G",
        "students": 364,
        "averageGpa": 3.76,
        "aShare": 0.86,
        "firstTerm": "2021-fa",
        "lastTerm": "2022-sp",
        "difficulty": 2
      },
      {
        "name": "Cunningham, Ryan M",
        "students": 261,
        "averageGpa": 3.79,
        "aShare": 0.86,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-fa",
        "difficulty": 2
      },
      {
        "name": "Alawini, Abdussalam A",
        "students": 208,
        "averageGpa": 3.77,
        "aShare": 0.85,
        "firstTerm": "2022-sp",
        "lastTerm": "2026-sp",
        "difficulty": 2
      },
      {
        "name": "Chowdhary, Girish",
        "students": 193,
        "averageGpa": 3.79,
        "aShare": 0.85,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-fa",
        "difficulty": 2
      },
      {
        "name": "Kumar, Ranjitha",
        "students": 172,
        "averageGpa": 3.62,
        "aShare": 0.74,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 4
      },
      {
        "name": "Lazebnik, Svetlana",
        "students": 167,
        "averageGpa": 3.71,
        "aShare": 0.83,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 2
      },
      {
        "name": "Wang, Shenlong",
        "students": 135,
        "averageGpa": 3.59,
        "aShare": 0.77,
        "firstTerm": "2022-sp",
        "lastTerm": "2023-sp",
        "difficulty": 3
      },
      {
        "name": "Caesar, Matthew C",
        "students": 99,
        "averageGpa": 3.67,
        "aShare": 0.86,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 2
      },
      {
        "name": "Sundaram, Hari",
        "students": 96,
        "averageGpa": 3.78,
        "aShare": 0.91,
        "firstTerm": "2021-sp",
        "lastTerm": "2022-sp",
        "difficulty": 1
      },
      {
        "name": "Lai, Fan",
        "students": 92,
        "averageGpa": 3.78,
        "aShare": 0.9,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 1
      },
      {
        "name": "Dalpiaz, David M",
        "students": 64,
        "averageGpa": 3.91,
        "aShare": 0.95,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 1
      },
      {
        "name": "Kang, Daniel",
        "students": 57,
        "averageGpa": 3.31,
        "aShare": 0.53,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 7
      },
      {
        "name": "Smaragdis, Paris",
        "students": 50,
        "averageGpa": 3.64,
        "aShare": 0.82,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 2
      },
      {
        "name": "August, Tal M",
        "students": 46,
        "averageGpa": 3.72,
        "aShare": 0.83,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 2
      },
      {
        "name": "Hauser, Kris",
        "students": 46,
        "averageGpa": 3.39,
        "aShare": 0.65,
        "firstTerm": "2021-sp",
        "lastTerm": "2022-sp",
        "difficulty": 5
      },
      {
        "name": "Jiang, Nan",
        "students": 46,
        "averageGpa": 3.64,
        "aShare": 0.67,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 5
      },
      {
        "name": "Yuan, Wenzhen",
        "students": 34,
        "averageGpa": 3.42,
        "aShare": 0.74,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 4
      },
      {
        "name": "Zhang, Tong",
        "students": 33,
        "averageGpa": 3.7,
        "aShare": 0.79,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 3
      },
      {
        "name": "Lane, H C",
        "students": 33,
        "averageGpa": 3.58,
        "aShare": 0.82,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 2
      },
      {
        "name": "Sinha, Makrand",
        "students": 32,
        "averageGpa": 3.94,
        "aShare": 0.94,
        "firstTerm": "2025-sp",
        "lastTerm": "2025-sp",
        "difficulty": 1
      },
      {
        "name": "Zhang, Minjia",
        "students": 31,
        "averageGpa": 3.59,
        "aShare": 0.65,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 5
      },
      {
        "name": "Iyer, Ravishankar K",
        "students": 31,
        "averageGpa": 3.03,
        "aShare": 0.39,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 9
      },
      {
        "name": "Khurana, Dakshita",
        "students": 30,
        "averageGpa": 3.92,
        "aShare": 0.93,
        "firstTerm": "2023-fa",
        "lastTerm": "2023-fa",
        "difficulty": 1
      },
      {
        "name": "Chandrasekharan, Eshwar",
        "students": 29,
        "averageGpa": 3.87,
        "aShare": 0.9,
        "firstTerm": "2025-sp",
        "lastTerm": "2025-sp",
        "difficulty": 1
      },
      {
        "name": "Chan, Timothy M",
        "students": 24,
        "averageGpa": 3.54,
        "aShare": 0.58,
        "firstTerm": "2024-fa",
        "lastTerm": "2024-fa",
        "difficulty": 6
      },
      {
        "name": "Li, Bo",
        "students": 24,
        "averageGpa": 3.71,
        "aShare": 0.75,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 3
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Chekuri, C",
          "grades": {
            "name": "Chekuri, Chandra S",
            "students": 459,
            "averageGpa": 2.92,
            "aShare": 0.37,
            "firstTerm": "2015-fa",
            "lastTerm": "2019-sp",
            "older": true,
            "difficulty": 10
          }
        },
        {
          "name": "Sultana, S",
          "grades": null
        },
        {
          "name": "Kozlowski, T",
          "grades": null
        },
        {
          "name": "Zhu, F",
          "grades": null
        },
        {
          "name": "Farivar, R",
          "grades": {
            "name": "Farivar, Reza",
            "students": 2479,
            "averageGpa": 3.58,
            "aShare": 0.7,
            "firstTerm": "2021-sp",
            "lastTerm": "2026-sp",
            "difficulty": 4
          }
        },
        {
          "name": "Saha, K",
          "grades": null
        },
        {
          "name": "Alawini, A",
          "grades": {
            "name": "Alawini, Abdussalam A",
            "students": 208,
            "averageGpa": 3.77,
            "aShare": 0.85,
            "firstTerm": "2022-sp",
            "lastTerm": "2026-sp",
            "difficulty": 2
          }
        },
        {
          "name": "Donahue, K",
          "grades": null
        },
        {
          "name": "Mehta, R",
          "grades": null
        },
        {
          "name": "Kao, D",
          "grades": null
        },
        {
          "name": "Zhang, M",
          "grades": {
            "name": "Zhang, Minjia",
            "students": 31,
            "averageGpa": 3.59,
            "aShare": 0.65,
            "firstTerm": "2026-sp",
            "lastTerm": "2026-sp",
            "difficulty": 5
          }
        },
        {
          "name": "Mendis, C",
          "grades": null
        },
        {
          "name": "August, T",
          "grades": {
            "name": "August, Tal M",
            "students": 46,
            "averageGpa": 3.72,
            "aShare": 0.83,
            "firstTerm": "2026-sp",
            "lastTerm": "2026-sp",
            "difficulty": 2
          }
        },
        {
          "name": "Yuan, W",
          "grades": {
            "name": "Yuan, Wenzhen",
            "students": 34,
            "averageGpa": 3.42,
            "aShare": 0.74,
            "firstTerm": "2025-fa",
            "lastTerm": "2025-fa",
            "difficulty": 4
          }
        },
        {
          "name": "Amato, N",
          "grades": null
        },
        {
          "name": "Solis Vidana, I",
          "grades": null
        },
        {
          "name": "Vasmatzis, G",
          "grades": null
        },
        {
          "name": "Herman, G",
          "grades": {
            "name": "Herman, Geoffrey L",
            "students": 21,
            "averageGpa": 3.14,
            "aShare": 0.48,
            "firstTerm": "2018-sp",
            "lastTerm": "2018-sp",
            "older": true,
            "difficulty": 8
          }
        },
        {
          "name": "Zhang, T",
          "grades": {
            "name": "Zhang, Tong",
            "students": 33,
            "averageGpa": 3.7,
            "aShare": 0.79,
            "firstTerm": "2026-sp",
            "lastTerm": "2026-sp",
            "difficulty": 3
          }
        }
      ]
    },
    "difficulty": 3
  },
  "ECE 110": {
    "students": 5566,
    "averageGpa": 3.21,
    "aShare": 0.54,
    "instructors": [
      {
        "name": "Schuh, Jonathon K",
        "students": 1319,
        "averageGpa": 3.16,
        "aShare": 0.49,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-sp",
        "difficulty": 8
      },
      {
        "name": "Choi, Hyungsoo",
        "students": 1048,
        "averageGpa": 3.07,
        "aShare": 0.47,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-fa",
        "difficulty": 8
      },
      {
        "name": "Schmitz, Christopher",
        "students": 784,
        "averageGpa": 3.44,
        "aShare": 0.64,
        "firstTerm": "2021-sp",
        "lastTerm": "2026-sp",
        "difficulty": 5
      },
      {
        "name": "Ravaioli, Umberto",
        "students": 576,
        "averageGpa": 3.83,
        "aShare": 0.9,
        "firstTerm": "2023-fa",
        "lastTerm": "2026-sp",
        "difficulty": 1
      },
      {
        "name": "Shao, Yang V",
        "students": 484,
        "averageGpa": 3.05,
        "aShare": 0.47,
        "firstTerm": "2022-fa",
        "lastTerm": "2026-sp",
        "difficulty": 8
      },
      {
        "name": "Gilbert, Matthew",
        "students": 370,
        "averageGpa": 2.91,
        "aShare": 0.36,
        "firstTerm": "2021-sp",
        "lastTerm": "2023-sp",
        "difficulty": 10
      },
      {
        "name": "Kim, Kyekyoon",
        "students": 279,
        "averageGpa": 3.03,
        "aShare": 0.46,
        "firstTerm": "2022-fa",
        "lastTerm": "2024-fa",
        "difficulty": 8
      },
      {
        "name": "Zhao, Yang",
        "students": 274,
        "averageGpa": 3.2,
        "aShare": 0.53,
        "firstTerm": "2022-sp",
        "lastTerm": "2025-fa",
        "difficulty": 7
      },
      {
        "name": "Venugopal, Gomathi",
        "students": 210,
        "averageGpa": 3.05,
        "aShare": 0.48,
        "firstTerm": "2024-fa",
        "lastTerm": "2025-sp",
        "difficulty": 8
      },
      {
        "name": "Makela, Jonathan J",
        "students": 136,
        "averageGpa": 3.09,
        "aShare": 0.51,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 8
      },
      {
        "name": "Fang, Kejie",
        "students": 86,
        "averageGpa": 2.81,
        "aShare": 0.34,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-sp",
        "difficulty": 10
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Schuh, J",
          "grades": {
            "name": "Schuh, Jonathon K",
            "students": 1319,
            "averageGpa": 3.16,
            "aShare": 0.49,
            "firstTerm": "2021-fa",
            "lastTerm": "2026-sp",
            "difficulty": 8
          }
        },
        {
          "name": "Choi, H",
          "grades": {
            "name": "Choi, Hyungsoo",
            "students": 1048,
            "averageGpa": 3.07,
            "aShare": 0.47,
            "firstTerm": "2021-fa",
            "lastTerm": "2025-fa",
            "difficulty": 8
          }
        },
        {
          "name": "Kim, K",
          "grades": {
            "name": "Kim, Kyekyoon",
            "students": 279,
            "averageGpa": 3.03,
            "aShare": 0.46,
            "firstTerm": "2022-fa",
            "lastTerm": "2024-fa",
            "difficulty": 8
          }
        },
        {
          "name": "Zhao, Y",
          "grades": {
            "name": "Zhao, Yang",
            "students": 274,
            "averageGpa": 3.2,
            "aShare": 0.53,
            "firstTerm": "2022-sp",
            "lastTerm": "2025-fa",
            "difficulty": 7
          }
        },
        {
          "name": "Gilbert, M",
          "grades": {
            "name": "Gilbert, Matthew",
            "students": 370,
            "averageGpa": 2.91,
            "aShare": 0.36,
            "firstTerm": "2021-sp",
            "lastTerm": "2023-sp",
            "difficulty": 10
          }
        }
      ]
    },
    "difficulty": 7
  },
  "ECE 120": {
    "students": 4543,
    "averageGpa": 3.29,
    "aShare": 0.58,
    "instructors": [
      {
        "name": "Bhowmik, Ujjal K",
        "students": 2049,
        "averageGpa": 3.34,
        "aShare": 0.61,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-su",
        "difficulty": 6
      },
      {
        "name": "Levchenko, Kirill I",
        "students": 516,
        "averageGpa": 3.28,
        "aShare": 0.54,
        "firstTerm": "2021-fa",
        "lastTerm": "2022-sp",
        "difficulty": 7
      },
      {
        "name": "Bhat, Suma P",
        "students": 503,
        "averageGpa": 3.11,
        "aShare": 0.48,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-sp",
        "difficulty": 8
      },
      {
        "name": "Aggarwal, Anu",
        "students": 449,
        "averageGpa": 3.34,
        "aShare": 0.61,
        "firstTerm": "2022-fa",
        "lastTerm": "2023-sp",
        "difficulty": 6
      },
      {
        "name": "Iyer, Ravishankar K",
        "students": 219,
        "averageGpa": 3.34,
        "aShare": 0.62,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-sp",
        "difficulty": 6
      },
      {
        "name": "Lumetta, Steven S",
        "students": 177,
        "averageGpa": 3.38,
        "aShare": 0.55,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 7
      },
      {
        "name": "Umrawal, Abhishek Kumar",
        "students": 143,
        "averageGpa": 3.04,
        "aShare": 0.45,
        "firstTerm": "2024-fa",
        "lastTerm": "2025-sp",
        "difficulty": 9
      },
      {
        "name": "Kindratenko, Volodymyr",
        "students": 98,
        "averageGpa": 3.37,
        "aShare": 0.64,
        "firstTerm": "2022-fa",
        "lastTerm": "2022-fa",
        "difficulty": 5
      },
      {
        "name": "Dong, Roy",
        "students": 92,
        "averageGpa": 3.48,
        "aShare": 0.66,
        "firstTerm": "2023-sp",
        "lastTerm": "2023-sp",
        "difficulty": 5
      },
      {
        "name": "Ryu, Christopher J",
        "students": 84,
        "averageGpa": 2.96,
        "aShare": 0.44,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 9
      },
      {
        "name": "Hasegawa-Johnso, Mark A",
        "students": 57,
        "averageGpa": 3.13,
        "aShare": 0.6,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 6
      },
      {
        "name": "Zhang, Huan",
        "students": 57,
        "averageGpa": 3.39,
        "aShare": 0.58,
        "firstTerm": "2023-fa",
        "lastTerm": "2023-fa",
        "difficulty": 6
      },
      {
        "name": "Agarwal, Saksham",
        "students": 54,
        "averageGpa": 3.38,
        "aShare": 0.54,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 7
      },
      {
        "name": "Borisov, Nikita",
        "students": 45,
        "averageGpa": 3.36,
        "aShare": 0.56,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 7
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Bhowmik, U",
          "grades": {
            "name": "Bhowmik, Ujjal K",
            "students": 2049,
            "averageGpa": 3.34,
            "aShare": 0.61,
            "firstTerm": "2021-fa",
            "lastTerm": "2026-su",
            "difficulty": 6
          }
        },
        {
          "name": "Borisov, N",
          "grades": {
            "name": "Borisov, Nikita",
            "students": 45,
            "averageGpa": 3.36,
            "aShare": 0.56,
            "firstTerm": "2021-sp",
            "lastTerm": "2021-sp",
            "difficulty": 7
          }
        }
      ]
    },
    "difficulty": 6
  },
  "ECE 205": {
    "students": 3130,
    "averageGpa": 3.63,
    "aShare": 0.76,
    "instructors": [
      {
        "name": "Ravaioli, Umberto",
        "students": 2041,
        "averageGpa": 3.72,
        "aShare": 0.82,
        "firstTerm": "2023-fa",
        "lastTerm": "2026-sp",
        "difficulty": 2
      },
      {
        "name": "Radhakrishnan, Chandrasek",
        "students": 998,
        "averageGpa": 3.44,
        "aShare": 0.66,
        "firstTerm": "2021-fa",
        "lastTerm": "2022-sp",
        "difficulty": 5
      },
      {
        "name": "Schuh, Jonathon K",
        "students": 59,
        "averageGpa": 3.58,
        "aShare": 0.78,
        "firstTerm": "2025-su",
        "lastTerm": "2026-su",
        "difficulty": 3
      },
      {
        "name": "Cheng, Zuofu",
        "students": 32,
        "averageGpa": 3.25,
        "aShare": 0.41,
        "firstTerm": "2021-wi",
        "lastTerm": "2021-wi",
        "difficulty": 9
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Ravaioli, U",
          "grades": {
            "name": "Ravaioli, Umberto",
            "students": 2041,
            "averageGpa": 3.72,
            "aShare": 0.82,
            "firstTerm": "2023-fa",
            "lastTerm": "2026-sp",
            "difficulty": 2
          }
        }
      ]
    },
    "difficulty": 3
  },
  "ECE 206": {
    "students": 531,
    "averageGpa": 3.73,
    "aShare": 0.85,
    "instructors": [
      {
        "name": "Radhakrishnan, Chandrasek",
        "students": 315,
        "averageGpa": 3.79,
        "aShare": 0.87,
        "firstTerm": "2022-fa",
        "lastTerm": "2026-sp",
        "difficulty": 2
      },
      {
        "name": "Cheng, Zuofu",
        "students": 81,
        "averageGpa": 3.54,
        "aShare": 0.74,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-wi",
        "difficulty": 4
      },
      {
        "name": "Wu, Haonan",
        "students": 28,
        "averageGpa": 3.96,
        "aShare": 0.96,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 1
      },
      {
        "name": "Muralidaran, Siddharth",
        "students": 28,
        "averageGpa": 3.82,
        "aShare": 0.89,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 2
      },
      {
        "name": "Lee, Kiwook",
        "students": 28,
        "averageGpa": 3.44,
        "aShare": 0.82,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 2
      },
      {
        "name": "Zhao, Ruiyang",
        "students": 27,
        "averageGpa": 3.9,
        "aShare": 0.96,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 1
      },
      {
        "name": "Link, Steffen P",
        "students": 24,
        "averageGpa": 3.33,
        "aShare": 0.71,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 4
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Radhakrishnan, C",
          "grades": {
            "name": "Radhakrishnan, Chandrasek",
            "students": 315,
            "averageGpa": 3.79,
            "aShare": 0.87,
            "firstTerm": "2022-fa",
            "lastTerm": "2026-sp",
            "difficulty": 2
          }
        }
      ]
    },
    "difficulty": 2
  },
  "ECE 210": {
    "students": 4091,
    "averageGpa": 2.69,
    "aShare": 0.23,
    "instructors": [
      {
        "name": "Alvarez, Juan",
        "students": 861,
        "averageGpa": 2.53,
        "aShare": 0.17,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-sp",
        "difficulty": 10
      },
      {
        "name": "Mironenko, Olga",
        "students": 433,
        "averageGpa": 2.65,
        "aShare": 0.22,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-fa",
        "difficulty": 10
      },
      {
        "name": "Kudeki, Erhan",
        "students": 400,
        "averageGpa": 3.49,
        "aShare": 0.58,
        "firstTerm": "2024-sp",
        "lastTerm": "2026-sp",
        "difficulty": 6
      },
      {
        "name": "Schmitz, Christopher",
        "students": 375,
        "averageGpa": 2.47,
        "aShare": 0.13,
        "firstTerm": "2022-fa",
        "lastTerm": "2024-fa",
        "difficulty": 10
      },
      {
        "name": "Chen, Xu",
        "students": 292,
        "averageGpa": 2.64,
        "aShare": 0.29,
        "firstTerm": "2021-su",
        "lastTerm": "2026-su",
        "difficulty": 10
      },
      {
        "name": "He, Wei",
        "students": 238,
        "averageGpa": 2.54,
        "aShare": 0.13,
        "firstTerm": "2023-fa",
        "lastTerm": "2025-sp",
        "difficulty": 10
      },
      {
        "name": "Shao, Yang V",
        "students": 232,
        "averageGpa": 2.64,
        "aShare": 0.25,
        "firstTerm": "2023-fa",
        "lastTerm": "2025-sp",
        "difficulty": 10
      },
      {
        "name": "Schuh, Jonathon K",
        "students": 228,
        "averageGpa": 2.73,
        "aShare": 0.19,
        "firstTerm": "2021-sp",
        "lastTerm": "2024-sp",
        "difficulty": 10
      },
      {
        "name": "Mironov, Andrey",
        "students": 200,
        "averageGpa": 2.68,
        "aShare": 0.19,
        "firstTerm": "2021-fa",
        "lastTerm": "2022-sp",
        "difficulty": 10
      },
      {
        "name": "Snyder, Corey E",
        "students": 179,
        "averageGpa": 2.61,
        "aShare": 0.17,
        "firstTerm": "2025-sp",
        "lastTerm": "2026-sp",
        "difficulty": 10
      },
      {
        "name": "Shultz, Craig D",
        "students": 178,
        "averageGpa": 2.64,
        "aShare": 0.21,
        "firstTerm": "2024-fa",
        "lastTerm": "2025-fa",
        "difficulty": 10
      },
      {
        "name": "Han, Aiguo",
        "students": 92,
        "averageGpa": 2.51,
        "aShare": 0.14,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 10
      },
      {
        "name": "Engelken, Rainer J",
        "students": 89,
        "averageGpa": 2.45,
        "aShare": 0.1,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 10
      },
      {
        "name": "Waldrop, Lara",
        "students": 88,
        "averageGpa": 3.01,
        "aShare": 0.24,
        "firstTerm": "2022-fa",
        "lastTerm": "2022-fa",
        "difficulty": 10
      },
      {
        "name": "Bass, Stephen",
        "students": 78,
        "averageGpa": 2.54,
        "aShare": 0.19,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 10
      },
      {
        "name": "Lee, Minjoo L",
        "students": 74,
        "averageGpa": 2.61,
        "aShare": 0.19,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 10
      },
      {
        "name": "Chen, Yuting W",
        "students": 54,
        "averageGpa": 3.32,
        "aShare": 0.5,
        "firstTerm": "2025-su",
        "lastTerm": "2025-su",
        "difficulty": 8
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Alvarez, J",
          "grades": {
            "name": "Alvarez, Juan",
            "students": 861,
            "averageGpa": 2.53,
            "aShare": 0.17,
            "firstTerm": "2021-fa",
            "lastTerm": "2026-sp",
            "difficulty": 10
          }
        },
        {
          "name": "Chen, X",
          "grades": {
            "name": "Chen, Xu",
            "students": 292,
            "averageGpa": 2.64,
            "aShare": 0.29,
            "firstTerm": "2021-su",
            "lastTerm": "2026-su",
            "difficulty": 10
          }
        },
        {
          "name": "Gong, S",
          "grades": {
            "name": "Gong, Songbin",
            "students": 71,
            "averageGpa": 2.42,
            "aShare": 0.1,
            "firstTerm": "2018-fa",
            "lastTerm": "2018-fa",
            "older": true,
            "difficulty": 10
          }
        },
        {
          "name": "Zhang, R",
          "grades": null
        }
      ]
    },
    "difficulty": 10
  },
  "ECE 211": {
    "students": 243,
    "averageGpa": 3.22,
    "aShare": 0.46,
    "instructors": [
      {
        "name": "Kudeki, Erhan",
        "students": 165,
        "averageGpa": 3.52,
        "aShare": 0.59,
        "firstTerm": "2024-sp",
        "lastTerm": "2026-sp",
        "difficulty": 6
      },
      {
        "name": "Schmitz, Christopher",
        "students": 45,
        "averageGpa": 2.72,
        "aShare": 0.2,
        "firstTerm": "2022-fa",
        "lastTerm": "2024-fa",
        "difficulty": 10
      },
      {
        "name": "Shao, Yang V",
        "students": 33,
        "averageGpa": 2.39,
        "aShare": 0.15,
        "firstTerm": "2023-fa",
        "lastTerm": "2023-fa",
        "difficulty": 10
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Schmitz, C",
          "grades": {
            "name": "Schmitz, Christopher",
            "students": 45,
            "averageGpa": 2.72,
            "aShare": 0.2,
            "firstTerm": "2022-fa",
            "lastTerm": "2024-fa",
            "difficulty": 10
          }
        }
      ]
    },
    "difficulty": 8
  },
  "ECE 220": {
    "students": 3902,
    "averageGpa": 2.99,
    "aShare": 0.41,
    "instructors": [
      {
        "name": "Chen, Yuting W",
        "students": 1675,
        "averageGpa": 3.09,
        "aShare": 0.46,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-su",
        "difficulty": 8
      },
      {
        "name": "Bhowmik, Ujjal K",
        "students": 589,
        "averageGpa": 2.97,
        "aShare": 0.37,
        "firstTerm": "2021-sp",
        "lastTerm": "2025-sp",
        "difficulty": 10
      },
      {
        "name": "Abraham, Ivan T",
        "students": 391,
        "averageGpa": 2.76,
        "aShare": 0.27,
        "firstTerm": "2023-fa",
        "lastTerm": "2026-sp",
        "difficulty": 10
      },
      {
        "name": "Moon, Thomas",
        "students": 371,
        "averageGpa": 3.02,
        "aShare": 0.44,
        "firstTerm": "2021-fa",
        "lastTerm": "2024-su",
        "difficulty": 9
      },
      {
        "name": "Lumetta, Steven S",
        "students": 355,
        "averageGpa": 3.08,
        "aShare": 0.41,
        "firstTerm": "2023-fa",
        "lastTerm": "2026-sp",
        "difficulty": 9
      },
      {
        "name": "Hu, Yih-Chun",
        "students": 257,
        "averageGpa": 2.61,
        "aShare": 0.31,
        "firstTerm": "2022-fa",
        "lastTerm": "2026-sp",
        "difficulty": 10
      },
      {
        "name": "Mitra, Sayan",
        "students": 126,
        "averageGpa": 2.94,
        "aShare": 0.46,
        "firstTerm": "2021-sp",
        "lastTerm": "2022-fa",
        "difficulty": 8
      },
      {
        "name": "Kindratenko, Volodymyr",
        "students": 97,
        "averageGpa": 2.88,
        "aShare": 0.33,
        "firstTerm": "2021-fa",
        "lastTerm": "2023-fa",
        "difficulty": 10
      },
      {
        "name": "Umrawal, Abhishek Kumar",
        "students": 41,
        "averageGpa": 2.8,
        "aShare": 0.39,
        "firstTerm": "2025-su",
        "lastTerm": "2025-su",
        "difficulty": 9
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Abraham, I",
          "grades": {
            "name": "Abraham, Ivan T",
            "students": 391,
            "averageGpa": 2.76,
            "aShare": 0.27,
            "firstTerm": "2023-fa",
            "lastTerm": "2026-sp",
            "difficulty": 10
          }
        },
        {
          "name": "Chen, Y",
          "grades": {
            "name": "Chen, Yuting W",
            "students": 1675,
            "averageGpa": 3.09,
            "aShare": 0.46,
            "firstTerm": "2021-fa",
            "lastTerm": "2026-su",
            "difficulty": 8
          }
        }
      ]
    },
    "difficulty": 9
  },
  "ECE 313": {
    "students": 3357,
    "averageGpa": 2.9,
    "aShare": 0.29,
    "instructors": [
      {
        "name": "Katselis, Dimitrios",
        "students": 529,
        "averageGpa": 2.91,
        "aShare": 0.27,
        "firstTerm": "2022-fa",
        "lastTerm": "2026-sp",
        "difficulty": 10
      },
      {
        "name": "Chen, Xu",
        "students": 425,
        "averageGpa": 2.86,
        "aShare": 0.26,
        "firstTerm": "2021-sp",
        "lastTerm": "2026-sp",
        "difficulty": 10
      },
      {
        "name": "Iyer, Ravishankar K",
        "students": 347,
        "averageGpa": 3.25,
        "aShare": 0.46,
        "firstTerm": "2024-sp",
        "lastTerm": "2026-sp",
        "difficulty": 8
      },
      {
        "name": "Alvarez, Juan",
        "students": 344,
        "averageGpa": 2.8,
        "aShare": 0.27,
        "firstTerm": "2021-su",
        "lastTerm": "2026-su",
        "difficulty": 10
      },
      {
        "name": "Milenkovic, Olgica",
        "students": 238,
        "averageGpa": 2.8,
        "aShare": 0.27,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-sp",
        "difficulty": 10
      },
      {
        "name": "Shanbhag, Naresh R",
        "students": 177,
        "averageGpa": 2.92,
        "aShare": 0.26,
        "firstTerm": "2022-sp",
        "lastTerm": "2025-fa",
        "difficulty": 10
      },
      {
        "name": "Varshney, Lav R",
        "students": 163,
        "averageGpa": 3,
        "aShare": 0.23,
        "firstTerm": "2021-sp",
        "lastTerm": "2023-fa",
        "difficulty": 10
      },
      {
        "name": "Chitambar, Eric A",
        "students": 159,
        "averageGpa": 3.05,
        "aShare": 0.33,
        "firstTerm": "2021-sp",
        "lastTerm": "2023-fa",
        "difficulty": 10
      },
      {
        "name": "Veeravalli, Venugopal V",
        "students": 133,
        "averageGpa": 2.68,
        "aShare": 0.22,
        "firstTerm": "2022-sp",
        "lastTerm": "2024-fa",
        "difficulty": 10
      },
      {
        "name": "Wei, Yu-Lin",
        "students": 129,
        "averageGpa": 2.99,
        "aShare": 0.33,
        "firstTerm": "2025-fa",
        "lastTerm": "2026-sp",
        "difficulty": 10
      },
      {
        "name": "Tsopelakos, Aristomenis",
        "students": 123,
        "averageGpa": 2.54,
        "aShare": 0.22,
        "firstTerm": "2024-fa",
        "lastTerm": "2025-sp",
        "difficulty": 10
      },
      {
        "name": "Moharrami, Mehrdad",
        "students": 88,
        "averageGpa": 2.81,
        "aShare": 0.25,
        "firstTerm": "2022-fa",
        "lastTerm": "2022-fa",
        "difficulty": 10
      },
      {
        "name": "Shomorony, Ilan",
        "students": 86,
        "averageGpa": 2.93,
        "aShare": 0.33,
        "firstTerm": "2023-sp",
        "lastTerm": "2023-sp",
        "difficulty": 10
      },
      {
        "name": "Zhao, Zhizhen",
        "students": 84,
        "averageGpa": 3.08,
        "aShare": 0.38,
        "firstTerm": "2022-fa",
        "lastTerm": "2022-fa",
        "difficulty": 10
      },
      {
        "name": "Do, Minh N",
        "students": 79,
        "averageGpa": 2.86,
        "aShare": 0.33,
        "firstTerm": "2023-sp",
        "lastTerm": "2023-sp",
        "difficulty": 10
      },
      {
        "name": "Han, Aiguo",
        "students": 76,
        "averageGpa": 2.66,
        "aShare": 0.22,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 10
      },
      {
        "name": "Baryshnikov, Yuliy",
        "students": 73,
        "averageGpa": 2.58,
        "aShare": 0.29,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 10
      },
      {
        "name": "Umrawal, Abhishek Kumar",
        "students": 49,
        "averageGpa": 2.97,
        "aShare": 0.31,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 10
      },
      {
        "name": "Bastopcu, Melih",
        "students": 31,
        "averageGpa": 3.28,
        "aShare": 0.45,
        "firstTerm": "2023-fa",
        "lastTerm": "2023-fa",
        "difficulty": 9
      },
      {
        "name": "",
        "students": 24,
        "averageGpa": 2.39,
        "aShare": 0.25,
        "firstTerm": "2022-su",
        "lastTerm": "2022-su",
        "difficulty": 10
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Iyer, R",
          "grades": {
            "name": "Iyer, Ravishankar K",
            "students": 347,
            "averageGpa": 3.25,
            "aShare": 0.46,
            "firstTerm": "2024-sp",
            "lastTerm": "2026-sp",
            "difficulty": 8
          }
        },
        {
          "name": "Chen, X",
          "grades": {
            "name": "Chen, Xu",
            "students": 425,
            "averageGpa": 2.86,
            "aShare": 0.26,
            "firstTerm": "2021-sp",
            "lastTerm": "2026-sp",
            "difficulty": 10
          }
        },
        {
          "name": "Hajek, B",
          "grades": {
            "name": "Hajek, Bruce",
            "students": 555,
            "averageGpa": 2.75,
            "aShare": 0.27,
            "firstTerm": "2009-sp",
            "lastTerm": "2019-fa",
            "older": true,
            "difficulty": 10
          }
        },
        {
          "name": "Chitambar, E",
          "grades": {
            "name": "Chitambar, Eric A",
            "students": 159,
            "averageGpa": 3.05,
            "aShare": 0.33,
            "firstTerm": "2021-sp",
            "lastTerm": "2023-fa",
            "difficulty": 10
          }
        }
      ]
    },
    "difficulty": 10
  },
  "ECE 316": {
    "students": 453,
    "averageGpa": 3.72,
    "aShare": 0.79,
    "instructors": [
      {
        "name": "Hillmer, Philip M",
        "students": 453,
        "averageGpa": 3.72,
        "aShare": 0.79,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-sp",
        "difficulty": 3
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Hillmer, P",
          "grades": {
            "name": "Hillmer, Philip M",
            "students": 453,
            "averageGpa": 3.72,
            "aShare": 0.79,
            "firstTerm": "2021-fa",
            "lastTerm": "2026-sp",
            "difficulty": 3
          }
        }
      ]
    },
    "difficulty": 3
  },
  "ECE 329": {
    "students": 1437,
    "averageGpa": 2.82,
    "aShare": 0.34,
    "instructors": [
      {
        "name": "Chen, Xu",
        "students": 319,
        "averageGpa": 2.82,
        "aShare": 0.3,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-sp",
        "difficulty": 10
      },
      {
        "name": "Shao, Yang V",
        "students": 282,
        "averageGpa": 2.74,
        "aShare": 0.32,
        "firstTerm": "2021-sp",
        "lastTerm": "2026-sp",
        "difficulty": 10
      },
      {
        "name": "Goddard, Lynford L",
        "students": 231,
        "averageGpa": 3.13,
        "aShare": 0.49,
        "firstTerm": "2021-sp",
        "lastTerm": "2025-sp",
        "difficulty": 8
      },
      {
        "name": "Waldrop, Lara",
        "students": 212,
        "averageGpa": 2.64,
        "aShare": 0.29,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-sp",
        "difficulty": 10
      },
      {
        "name": "Ilie, Raluca",
        "students": 182,
        "averageGpa": 2.73,
        "aShare": 0.27,
        "firstTerm": "2022-fa",
        "lastTerm": "2023-fa",
        "difficulty": 10
      },
      {
        "name": "Ravaioli, Umberto",
        "students": 80,
        "averageGpa": 2.56,
        "aShare": 0.25,
        "firstTerm": "2021-fa",
        "lastTerm": "2022-fa",
        "difficulty": 10
      },
      {
        "name": "Kudeki, Erhan",
        "students": 65,
        "averageGpa": 3.23,
        "aShare": 0.57,
        "firstTerm": "2021-su",
        "lastTerm": "2021-wi",
        "difficulty": 6
      },
      {
        "name": "Zhao, Yang",
        "students": 45,
        "averageGpa": 2.91,
        "aShare": 0.42,
        "firstTerm": "2023-fa",
        "lastTerm": "2023-fa",
        "difficulty": 9
      },
      {
        "name": "Chen, Yun-Sheng",
        "students": 21,
        "averageGpa": 2.56,
        "aShare": 0.19,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 10
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Goddard, L",
          "grades": {
            "name": "Goddard, Lynford L",
            "students": 231,
            "averageGpa": 3.13,
            "aShare": 0.49,
            "firstTerm": "2021-sp",
            "lastTerm": "2025-sp",
            "difficulty": 8
          }
        },
        {
          "name": "Shao, Y",
          "grades": {
            "name": "Shao, Yang V",
            "students": 282,
            "averageGpa": 2.74,
            "aShare": 0.32,
            "firstTerm": "2021-sp",
            "lastTerm": "2026-sp",
            "difficulty": 10
          }
        },
        {
          "name": "Peng, Z",
          "grades": null
        }
      ]
    },
    "difficulty": 10
  },
  "ECE 340": {
    "students": 1386,
    "averageGpa": 2.75,
    "aShare": 0.29,
    "instructors": [
      {
        "name": "Leburton, Jean-Pierre",
        "students": 272,
        "averageGpa": 3.09,
        "aShare": 0.41,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-sp",
        "difficulty": 9
      },
      {
        "name": "Bogdanov, Simeon",
        "students": 244,
        "averageGpa": 2.78,
        "aShare": 0.31,
        "firstTerm": "2023-sp",
        "lastTerm": "2026-sp",
        "difficulty": 10
      },
      {
        "name": "Dallesasse, John M",
        "students": 243,
        "averageGpa": 2.64,
        "aShare": 0.26,
        "firstTerm": "2021-sp",
        "lastTerm": "2025-fa",
        "difficulty": 10
      },
      {
        "name": "He, Wei",
        "students": 241,
        "averageGpa": 2.6,
        "aShare": 0.25,
        "firstTerm": "2023-fa",
        "lastTerm": "2026-su",
        "difficulty": 10
      },
      {
        "name": "Vlasov, Yurii A",
        "students": 81,
        "averageGpa": 2.67,
        "aShare": 0.25,
        "firstTerm": "2021-sp",
        "lastTerm": "2023-fa",
        "difficulty": 10
      },
      {
        "name": "Bayram, Can",
        "students": 65,
        "averageGpa": 2.55,
        "aShare": 0.2,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 10
      },
      {
        "name": "Dragic, Peter D",
        "students": 52,
        "averageGpa": 2.48,
        "aShare": 0.19,
        "firstTerm": "2022-fa",
        "lastTerm": "2022-fa",
        "difficulty": 10
      },
      {
        "name": "Chu, Rongming",
        "students": 50,
        "averageGpa": 2.88,
        "aShare": 0.38,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 10
      },
      {
        "name": "Zhu, Wenjuan",
        "students": 46,
        "averageGpa": 2.63,
        "aShare": 0.22,
        "firstTerm": "2024-fa",
        "lastTerm": "2024-fa",
        "difficulty": 10
      },
      {
        "name": "Rakheja, Shaloo",
        "students": 32,
        "averageGpa": 2.59,
        "aShare": 0.22,
        "firstTerm": "2022-fa",
        "lastTerm": "2022-fa",
        "difficulty": 10
      },
      {
        "name": "Ravaioli, Umberto",
        "students": 32,
        "averageGpa": 2.6,
        "aShare": 0.25,
        "firstTerm": "2022-sp",
        "lastTerm": "2022-sp",
        "difficulty": 10
      },
      {
        "name": "Gilbert, Matthew",
        "students": 28,
        "averageGpa": 2.7,
        "aShare": 0.21,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 10
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Bogdanov, S",
          "grades": {
            "name": "Bogdanov, Simeon",
            "students": 244,
            "averageGpa": 2.78,
            "aShare": 0.31,
            "firstTerm": "2023-sp",
            "lastTerm": "2026-sp",
            "difficulty": 10
          }
        },
        {
          "name": "He, W",
          "grades": {
            "name": "He, Wei",
            "students": 241,
            "averageGpa": 2.6,
            "aShare": 0.25,
            "firstTerm": "2023-fa",
            "lastTerm": "2026-su",
            "difficulty": 10
          }
        },
        {
          "name": "Zhu, W",
          "grades": {
            "name": "Zhu, Wenjuan",
            "students": 46,
            "averageGpa": 2.63,
            "aShare": 0.22,
            "firstTerm": "2024-fa",
            "lastTerm": "2024-fa",
            "difficulty": 10
          }
        },
        {
          "name": "Bayram, C",
          "grades": {
            "name": "Bayram, Can",
            "students": 65,
            "averageGpa": 2.55,
            "aShare": 0.2,
            "firstTerm": "2026-sp",
            "lastTerm": "2026-sp",
            "difficulty": 10
          }
        }
      ]
    },
    "difficulty": 10
  },
  "ECE 374": {
    "students": 35,
    "averageGpa": 3.41,
    "aShare": 0.54,
    "instructors": [
      {
        "name": "Kani, Nickvash",
        "students": 35,
        "averageGpa": 3.41,
        "aShare": 0.54,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 7
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Fox, E",
          "grades": null
        },
        {
          "name": "Hulett, J",
          "grades": null
        },
        {
          "name": "Huang, Z",
          "grades": null
        },
        {
          "name": "Alabi, D",
          "grades": null
        },
        {
          "name": "Luo, N",
          "grades": null
        },
        {
          "name": "He, J",
          "grades": null
        },
        {
          "name": "Sathua, R",
          "grades": null
        },
        {
          "name": "Xu, O",
          "grades": null
        },
        {
          "name": "Wen, Y",
          "grades": null
        },
        {
          "name": "Goradia, D",
          "grades": null
        }
      ]
    },
    "difficulty": 7
  },
  "ECE 385": {
    "students": 3957,
    "averageGpa": 3.51,
    "aShare": 0.68,
    "instructors": [
      {
        "name": "Cheng, Zuofu",
        "students": 3957,
        "averageGpa": 3.51,
        "aShare": 0.68,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-su",
        "difficulty": 4
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Cheng, Z",
          "grades": {
            "name": "Cheng, Zuofu",
            "students": 3957,
            "averageGpa": 3.51,
            "aShare": 0.68,
            "firstTerm": "2021-fa",
            "lastTerm": "2026-su",
            "difficulty": 4
          }
        }
      ]
    },
    "difficulty": 4
  },
  "ECE 391": {
    "students": 2680,
    "averageGpa": 2.82,
    "aShare": 0.31,
    "instructors": [
      {
        "name": "Levchenko, Kirill I",
        "students": 721,
        "averageGpa": 2.71,
        "aShare": 0.23,
        "firstTerm": "2024-sp",
        "lastTerm": "2026-sp",
        "difficulty": 10
      },
      {
        "name": "Lumetta, Steven S",
        "students": 608,
        "averageGpa": 2.99,
        "aShare": 0.37,
        "firstTerm": "2021-sp",
        "lastTerm": "2023-fa",
        "difficulty": 10
      },
      {
        "name": "Wang, Dong Kai",
        "students": 544,
        "averageGpa": 2.68,
        "aShare": 0.31,
        "firstTerm": "2024-fa",
        "lastTerm": "2026-su",
        "difficulty": 10
      },
      {
        "name": "Kalbarczyk, Zbigniew T",
        "students": 412,
        "averageGpa": 2.7,
        "aShare": 0.28,
        "firstTerm": "2021-sp",
        "lastTerm": "2022-sp",
        "difficulty": 10
      },
      {
        "name": "Borisov, Nikita",
        "students": 218,
        "averageGpa": 3.19,
        "aShare": 0.49,
        "firstTerm": "2023-sp",
        "lastTerm": "2023-sp",
        "difficulty": 8
      },
      {
        "name": "Bailey, Michael D",
        "students": 177,
        "averageGpa": 2.89,
        "aShare": 0.33,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 10
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Levchenko, K",
          "grades": {
            "name": "Levchenko, Kirill I",
            "students": 721,
            "averageGpa": 2.71,
            "aShare": 0.23,
            "firstTerm": "2024-sp",
            "lastTerm": "2026-sp",
            "difficulty": 10
          }
        }
      ]
    },
    "difficulty": 10
  },
  "ECE 421": {
    "students": 98,
    "averageGpa": 3.42,
    "aShare": 0.53,
    "instructors": [
      {
        "name": "Vlasov, Yurii A",
        "students": 98,
        "averageGpa": 3.42,
        "aShare": 0.53,
        "firstTerm": "2022-fa",
        "lastTerm": "2025-sp",
        "difficulty": 7
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Vlasov, Y",
          "grades": {
            "name": "Vlasov, Yurii A",
            "students": 98,
            "averageGpa": 3.42,
            "aShare": 0.53,
            "firstTerm": "2022-fa",
            "lastTerm": "2025-sp",
            "difficulty": 7
          }
        }
      ]
    },
    "difficulty": 7
  },
  "ECE 445": {
    "students": 2207,
    "averageGpa": 3.39,
    "aShare": 0.51,
    "instructors": [
      {
        "name": "Fliflet, Arne W",
        "students": 1636,
        "averageGpa": 3.33,
        "aShare": 0.46,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-sp",
        "difficulty": 8
      },
      {
        "name": "Schuh, Jonathon K",
        "students": 225,
        "averageGpa": 3.34,
        "aShare": 0.45,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 9
      },
      {
        "name": "Gruev, Viktor",
        "students": 224,
        "averageGpa": 3.73,
        "aShare": 0.79,
        "firstTerm": "2023-sp",
        "lastTerm": "2023-sp",
        "difficulty": 3
      },
      {
        "name": "Kumar, Rakesh",
        "students": 62,
        "averageGpa": 3.69,
        "aShare": 0.71,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 4
      },
      {
        "name": "Shultz, Craig D",
        "students": 60,
        "averageGpa": 3.52,
        "aShare": 0.6,
        "firstTerm": "2025-sp",
        "lastTerm": "2025-sp",
        "difficulty": 6
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Chen, Y",
          "grades": null
        },
        {
          "name": "Fliflet, A",
          "grades": {
            "name": "Fliflet, Arne W",
            "students": 1636,
            "averageGpa": 3.33,
            "aShare": 0.46,
            "firstTerm": "2021-fa",
            "lastTerm": "2026-sp",
            "difficulty": 8
          }
        },
        {
          "name": "Gruev, V",
          "grades": {
            "name": "Gruev, Viktor",
            "students": 224,
            "averageGpa": 3.73,
            "aShare": 0.79,
            "firstTerm": "2023-sp",
            "lastTerm": "2023-sp",
            "difficulty": 3
          }
        },
        {
          "name": "Mironenko, O",
          "grades": null
        },
        {
          "name": "Schuh, J",
          "grades": {
            "name": "Schuh, Jonathon K",
            "students": 225,
            "averageGpa": 3.34,
            "aShare": 0.45,
            "firstTerm": "2024-sp",
            "lastTerm": "2024-sp",
            "difficulty": 9
          }
        }
      ]
    },
    "difficulty": 8
  },
  "ECON 102": {
    "students": 15767,
    "averageGpa": 3.37,
    "aShare": 0.62,
    "instructors": [
      {
        "name": "DiIanni, Isaac",
        "students": 3307,
        "averageGpa": 3.56,
        "aShare": 0.72,
        "firstTerm": "2021-su",
        "lastTerm": "2026-wi",
        "difficulty": 4
      },
      {
        "name": "Buckley, Bryan D",
        "students": 2003,
        "averageGpa": 3.34,
        "aShare": 0.6,
        "firstTerm": "2025-fa",
        "lastTerm": "2026-sp",
        "difficulty": 6
      },
      {
        "name": "Cueva Chavez, Ronald A",
        "students": 652,
        "averageGpa": 3.39,
        "aShare": 0.6,
        "firstTerm": "2022-fa",
        "lastTerm": "2024-sp",
        "difficulty": 6
      },
      {
        "name": "Tang, Chenxi",
        "students": 618,
        "averageGpa": 3.21,
        "aShare": 0.55,
        "firstTerm": "2023-fa",
        "lastTerm": "2024-sp",
        "difficulty": 7
      },
      {
        "name": "Stechuk, Sunlee",
        "students": 578,
        "averageGpa": 3.3,
        "aShare": 0.61,
        "firstTerm": "2021-fa",
        "lastTerm": "2024-sp",
        "difficulty": 6
      },
      {
        "name": "Hardiman, Allen",
        "students": 516,
        "averageGpa": 3.33,
        "aShare": 0.58,
        "firstTerm": "2021-fa",
        "lastTerm": "2024-sp",
        "difficulty": 6
      },
      {
        "name": "Velentzas, Theodoros",
        "students": 507,
        "averageGpa": 3.38,
        "aShare": 0.57,
        "firstTerm": "2021-fa",
        "lastTerm": "2022-sp",
        "difficulty": 6
      },
      {
        "name": "Buller, David H",
        "students": 505,
        "averageGpa": 3.13,
        "aShare": 0.52,
        "firstTerm": "2021-fa",
        "lastTerm": "2023-sp",
        "difficulty": 7
      },
      {
        "name": "Han, Yuqing",
        "students": 482,
        "averageGpa": 3.28,
        "aShare": 0.56,
        "firstTerm": "2023-fa",
        "lastTerm": "2024-sp",
        "difficulty": 7
      },
      {
        "name": "Dee, Ethan A",
        "students": 463,
        "averageGpa": 3.42,
        "aShare": 0.61,
        "firstTerm": "2021-fa",
        "lastTerm": "2023-sp",
        "difficulty": 6
      },
      {
        "name": "Wang, Shihang",
        "students": 461,
        "averageGpa": 3.28,
        "aShare": 0.58,
        "firstTerm": "2021-fa",
        "lastTerm": "2022-sp",
        "difficulty": 6
      },
      {
        "name": "Liu, Zichang",
        "students": 416,
        "averageGpa": 3.36,
        "aShare": 0.58,
        "firstTerm": "2023-fa",
        "lastTerm": "2024-sp",
        "difficulty": 6
      },
      {
        "name": "Ambardar, Shivangi",
        "students": 396,
        "averageGpa": 3.24,
        "aShare": 0.54,
        "firstTerm": "2023-fa",
        "lastTerm": "2024-sp",
        "difficulty": 7
      },
      {
        "name": "Jung, Youngjoo",
        "students": 391,
        "averageGpa": 3.14,
        "aShare": 0.49,
        "firstTerm": "2022-fa",
        "lastTerm": "2024-sp",
        "difficulty": 8
      },
      {
        "name": "Chen, Youning",
        "students": 367,
        "averageGpa": 3.52,
        "aShare": 0.69,
        "firstTerm": "2021-fa",
        "lastTerm": "2024-fa",
        "difficulty": 4
      },
      {
        "name": "Bao, Di",
        "students": 366,
        "averageGpa": 3.35,
        "aShare": 0.61,
        "firstTerm": "2021-fa",
        "lastTerm": "2022-sp",
        "difficulty": 6
      },
      {
        "name": "Molina Gonzalez, Cristhia",
        "students": 346,
        "averageGpa": 3.61,
        "aShare": 0.73,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-sp",
        "difficulty": 4
      },
      {
        "name": "Wang, Xiaohan",
        "students": 303,
        "averageGpa": 3.4,
        "aShare": 0.66,
        "firstTerm": "2024-fa",
        "lastTerm": "2024-sp",
        "difficulty": 5
      },
      {
        "name": "Oh, Namgyoon",
        "students": 255,
        "averageGpa": 3.49,
        "aShare": 0.67,
        "firstTerm": "2023-sp",
        "lastTerm": "2024-fa",
        "difficulty": 5
      },
      {
        "name": "Benete Reis De, Sebastiao",
        "students": 254,
        "averageGpa": 3.12,
        "aShare": 0.5,
        "firstTerm": "2022-fa",
        "lastTerm": "2023-sp",
        "difficulty": 8
      },
      {
        "name": "Yu, Yueyuan",
        "students": 241,
        "averageGpa": 3.1,
        "aShare": 0.48,
        "firstTerm": "2021-sp",
        "lastTerm": "2022-sp",
        "difficulty": 8
      },
      {
        "name": "Yi, Minh Joo",
        "students": 228,
        "averageGpa": 3.27,
        "aShare": 0.53,
        "firstTerm": "2022-fa",
        "lastTerm": "2023-sp",
        "difficulty": 7
      },
      {
        "name": "Dunets, Sofiia",
        "students": 217,
        "averageGpa": 3.09,
        "aShare": 0.5,
        "firstTerm": "2024-fa",
        "lastTerm": "2024-sp",
        "difficulty": 8
      },
      {
        "name": "Mockus, Domininkas",
        "students": 195,
        "averageGpa": 3.44,
        "aShare": 0.62,
        "firstTerm": "2021-sp",
        "lastTerm": "2022-fa",
        "difficulty": 6
      },
      {
        "name": "Ma, Ruiyang",
        "students": 188,
        "averageGpa": 3.46,
        "aShare": 0.65,
        "firstTerm": "2024-fa",
        "lastTerm": "2024-fa",
        "difficulty": 5
      },
      {
        "name": "Mocanu, Tatiana",
        "students": 179,
        "averageGpa": 3.31,
        "aShare": 0.63,
        "firstTerm": "2021-fa",
        "lastTerm": "2022-sp",
        "difficulty": 6
      },
      {
        "name": "Chen, Zhuo",
        "students": 177,
        "averageGpa": 3.4,
        "aShare": 0.61,
        "firstTerm": "2024-fa",
        "lastTerm": "2024-fa",
        "difficulty": 6
      },
      {
        "name": "Liu, Xinxuan",
        "students": 156,
        "averageGpa": 3.27,
        "aShare": 0.6,
        "firstTerm": "2022-fa",
        "lastTerm": "2022-fa",
        "difficulty": 6
      },
      {
        "name": "Kim, Sarah J",
        "students": 149,
        "averageGpa": 3.13,
        "aShare": 0.49,
        "firstTerm": "2021-fa",
        "lastTerm": "2024-sp",
        "difficulty": 8
      },
      {
        "name": "Sun, Xinhui",
        "students": 140,
        "averageGpa": 3.26,
        "aShare": 0.61,
        "firstTerm": "2021-fa",
        "lastTerm": "2022-sp",
        "difficulty": 6
      },
      {
        "name": "Salehi, Mohamadreza",
        "students": 117,
        "averageGpa": 2.81,
        "aShare": 0.38,
        "firstTerm": "2023-sp",
        "lastTerm": "2023-sp",
        "difficulty": 10
      },
      {
        "name": "Gillis, Monica",
        "students": 116,
        "averageGpa": 3.68,
        "aShare": 0.78,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 3
      },
      {
        "name": "Shaat, Dana",
        "students": 111,
        "averageGpa": 3.49,
        "aShare": 0.6,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 6
      },
      {
        "name": "Vazquez, Jose J",
        "students": 99,
        "averageGpa": 3.84,
        "aShare": 0.95,
        "firstTerm": "2021-wi",
        "lastTerm": "2021-wi",
        "difficulty": 1
      },
      {
        "name": "Mun, Sanghee",
        "students": 80,
        "averageGpa": 3.32,
        "aShare": 0.54,
        "firstTerm": "2023-fa",
        "lastTerm": "2023-fa",
        "difficulty": 7
      },
      {
        "name": "Gao, Ke",
        "students": 74,
        "averageGpa": 3.33,
        "aShare": 0.59,
        "firstTerm": "2022-fa",
        "lastTerm": "2022-fa",
        "difficulty": 6
      },
      {
        "name": "Liu, Xinyi",
        "students": 69,
        "averageGpa": 3.5,
        "aShare": 0.68,
        "firstTerm": "2024-fa",
        "lastTerm": "2024-fa",
        "difficulty": 4
      },
      {
        "name": "Constantinou, Evangelos",
        "students": 45,
        "averageGpa": 3.5,
        "aShare": 0.67,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 5
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Buckley, B",
          "grades": {
            "name": "Buckley, Bryan D",
            "students": 2003,
            "averageGpa": 3.34,
            "aShare": 0.6,
            "firstTerm": "2025-fa",
            "lastTerm": "2026-sp",
            "difficulty": 6
          }
        },
        {
          "name": "DiIanni, I",
          "grades": {
            "name": "DiIanni, Isaac",
            "students": 3307,
            "averageGpa": 3.56,
            "aShare": 0.72,
            "firstTerm": "2021-su",
            "lastTerm": "2026-wi",
            "difficulty": 4
          }
        }
      ]
    },
    "difficulty": 6
  },
  "ECON 103": {
    "students": 12686,
    "averageGpa": 3.58,
    "aShare": 0.73,
    "instructors": [
      {
        "name": "Vazquez, Jose J",
        "students": 4086,
        "averageGpa": 3.71,
        "aShare": 0.82,
        "firstTerm": "2022-su",
        "lastTerm": "2026-wi",
        "difficulty": 2
      },
      {
        "name": "Liu, Yiqiu",
        "students": 918,
        "averageGpa": 3.46,
        "aShare": 0.65,
        "firstTerm": "2021-fa",
        "lastTerm": "2024-sp",
        "difficulty": 5
      },
      {
        "name": "Adohinzin, Wilfried Doria",
        "students": 858,
        "averageGpa": 3.53,
        "aShare": 0.67,
        "firstTerm": "2021-fa",
        "lastTerm": "2024-sp",
        "difficulty": 5
      },
      {
        "name": "Niu, Mukun",
        "students": 810,
        "averageGpa": 3.56,
        "aShare": 0.71,
        "firstTerm": "2022-fa",
        "lastTerm": "2024-sp",
        "difficulty": 4
      },
      {
        "name": "Sun, Zhendong",
        "students": 742,
        "averageGpa": 3.65,
        "aShare": 0.76,
        "firstTerm": "2021-sp",
        "lastTerm": "2024-sp",
        "difficulty": 3
      },
      {
        "name": "Simon, Pedro V",
        "students": 659,
        "averageGpa": 3.49,
        "aShare": 0.65,
        "firstTerm": "2021-fa",
        "lastTerm": "2024-sp",
        "difficulty": 5
      },
      {
        "name": "Barreto Parra, Paula Nata",
        "students": 533,
        "averageGpa": 3.6,
        "aShare": 0.74,
        "firstTerm": "2023-fa",
        "lastTerm": "2024-sp",
        "difficulty": 4
      },
      {
        "name": "Yedomiffi, Mahounan Patri",
        "students": 466,
        "averageGpa": 3.48,
        "aShare": 0.69,
        "firstTerm": "2021-fa",
        "lastTerm": "2024-sp",
        "difficulty": 4
      },
      {
        "name": "Jung, Youngwook",
        "students": 369,
        "averageGpa": 3.5,
        "aShare": 0.65,
        "firstTerm": "2022-fa",
        "lastTerm": "2023-sp",
        "difficulty": 5
      },
      {
        "name": "Gholizadeh, Nasim",
        "students": 325,
        "averageGpa": 3.55,
        "aShare": 0.67,
        "firstTerm": "2022-fa",
        "lastTerm": "2023-sp",
        "difficulty": 5
      },
      {
        "name": "Oolman, Julian W",
        "students": 318,
        "averageGpa": 3.42,
        "aShare": 0.62,
        "firstTerm": "2022-sp",
        "lastTerm": "2023-fa",
        "difficulty": 6
      },
      {
        "name": "Pu, Hongrui",
        "students": 279,
        "averageGpa": 3.59,
        "aShare": 0.74,
        "firstTerm": "2024-fa",
        "lastTerm": "2024-sp",
        "difficulty": 4
      },
      {
        "name": "Arvind, Aditi",
        "students": 254,
        "averageGpa": 3.58,
        "aShare": 0.73,
        "firstTerm": "2021-sp",
        "lastTerm": "2024-sp",
        "difficulty": 4
      },
      {
        "name": "Violaris, Andreas Entony",
        "students": 246,
        "averageGpa": 3.39,
        "aShare": 0.61,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-sp",
        "difficulty": 6
      },
      {
        "name": "Morais Santos, Italo",
        "students": 212,
        "averageGpa": 3.44,
        "aShare": 0.67,
        "firstTerm": "2021-sp",
        "lastTerm": "2023-sp",
        "difficulty": 5
      },
      {
        "name": "Rodrigues Silva, Daniel",
        "students": 212,
        "averageGpa": 3.44,
        "aShare": 0.64,
        "firstTerm": "2021-fa",
        "lastTerm": "2022-sp",
        "difficulty": 5
      },
      {
        "name": "Hoque, Md Nurul",
        "students": 195,
        "averageGpa": 3.55,
        "aShare": 0.77,
        "firstTerm": "2024-fa",
        "lastTerm": "2024-fa",
        "difficulty": 3
      },
      {
        "name": "McDermott, Eric M",
        "students": 182,
        "averageGpa": 3.32,
        "aShare": 0.58,
        "firstTerm": "2021-su",
        "lastTerm": "2021-wi",
        "difficulty": 6
      },
      {
        "name": "Yang, Bei",
        "students": 169,
        "averageGpa": 3.48,
        "aShare": 0.75,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 3
      },
      {
        "name": "Ahmadizadeh, Mohammad",
        "students": 164,
        "averageGpa": 3.36,
        "aShare": 0.62,
        "firstTerm": "2022-sp",
        "lastTerm": "2022-sp",
        "difficulty": 6
      },
      {
        "name": "He, Shan",
        "students": 132,
        "averageGpa": 3.58,
        "aShare": 0.7,
        "firstTerm": "2021-fa",
        "lastTerm": "2022-sp",
        "difficulty": 4
      },
      {
        "name": "Liu, Zichang",
        "students": 113,
        "averageGpa": 3.56,
        "aShare": 0.67,
        "firstTerm": "2023-sp",
        "lastTerm": "2023-sp",
        "difficulty": 5
      },
      {
        "name": "Cho, Minyoung",
        "students": 98,
        "averageGpa": 3.42,
        "aShare": 0.65,
        "firstTerm": "2022-fa",
        "lastTerm": "2023-sp",
        "difficulty": 5
      },
      {
        "name": "Lu, Chang",
        "students": 86,
        "averageGpa": 3.39,
        "aShare": 0.57,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 6
      },
      {
        "name": "Ding, Chen",
        "students": 85,
        "averageGpa": 3.41,
        "aShare": 0.66,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 5
      },
      {
        "name": "Armendariz Buau, Ramses Y",
        "students": 81,
        "averageGpa": 3.47,
        "aShare": 0.63,
        "firstTerm": "2022-wi",
        "lastTerm": "2022-wi",
        "difficulty": 6
      },
      {
        "name": "Sadeghi, Mohammad",
        "students": 41,
        "averageGpa": 3.46,
        "aShare": 0.68,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 4
      },
      {
        "name": "Cenerini, Francesco",
        "students": 32,
        "averageGpa": 3.53,
        "aShare": 0.63,
        "firstTerm": "2022-sp",
        "lastTerm": "2022-sp",
        "difficulty": 6
      },
      {
        "name": "Parente, Stephen L",
        "students": 21,
        "averageGpa": 3.83,
        "aShare": 0.81,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 2
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Vazquez, J",
          "grades": {
            "name": "Vazquez, Jose J",
            "students": 4086,
            "averageGpa": 3.71,
            "aShare": 0.82,
            "firstTerm": "2022-su",
            "lastTerm": "2026-wi",
            "difficulty": 2
          }
        }
      ]
    },
    "difficulty": 4
  },
  "ENG 100": {
    "students": 3975,
    "averageGpa": 3.87,
    "aShare": 0.91,
    "instructors": [
      {
        "name": "Soranso, Murillo S",
        "students": 1582,
        "averageGpa": 3.86,
        "aShare": 0.91,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 1
      },
      {
        "name": "Woodard, Brian S",
        "students": 1242,
        "averageGpa": 3.88,
        "aShare": 0.92,
        "firstTerm": "2022-fa",
        "lastTerm": "2022-fa",
        "difficulty": 1
      },
      {
        "name": "Powers, Kimberly",
        "students": 1127,
        "averageGpa": 3.88,
        "aShare": 0.91,
        "firstTerm": "2023-fa",
        "lastTerm": "2024-fa",
        "difficulty": 1
      },
      {
        "name": "Forman, Gretchen M",
        "students": 24,
        "averageGpa": 3.96,
        "aShare": 0.96,
        "firstTerm": "2022-fa",
        "lastTerm": "2022-fa",
        "difficulty": 1
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Soranso, M",
          "grades": {
            "name": "Soranso, Murillo S",
            "students": 1582,
            "averageGpa": 3.86,
            "aShare": 0.91,
            "firstTerm": "2025-fa",
            "lastTerm": "2025-fa",
            "difficulty": 1
          }
        }
      ]
    },
    "difficulty": 1
  },
  "IE 300": {
    "students": 1426,
    "averageGpa": 3.04,
    "aShare": 0.37,
    "instructors": [
      {
        "name": "Vogiatzis, Chrysafis",
        "students": 570,
        "averageGpa": 2.92,
        "aShare": 0.31,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-sp",
        "difficulty": 10
      },
      {
        "name": "King, Douglas M",
        "students": 358,
        "averageGpa": 2.88,
        "aShare": 0.32,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-sp",
        "difficulty": 10
      },
      {
        "name": "Dong, Roy",
        "students": 164,
        "averageGpa": 3.45,
        "aShare": 0.59,
        "firstTerm": "2024-sp",
        "lastTerm": "2025-fa",
        "difficulty": 6
      },
      {
        "name": "Beck, Carolyn L",
        "students": 139,
        "averageGpa": 2.95,
        "aShare": 0.25,
        "firstTerm": "2023-fa",
        "lastTerm": "2024-fa",
        "difficulty": 10
      },
      {
        "name": "Sang, I-Chen",
        "students": 79,
        "averageGpa": 3.63,
        "aShare": 0.72,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 4
      },
      {
        "name": "Marla, Lavanya",
        "students": 64,
        "averageGpa": 3.58,
        "aShare": 0.59,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 6
      },
      {
        "name": "Gopalan, Aditya S",
        "students": 52,
        "averageGpa": 2.8,
        "aShare": 0.31,
        "firstTerm": "2024-fa",
        "lastTerm": "2024-fa",
        "difficulty": 10
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "King, D",
          "grades": {
            "name": "King, Douglas M",
            "students": 358,
            "averageGpa": 2.88,
            "aShare": 0.32,
            "firstTerm": "2021-fa",
            "lastTerm": "2025-sp",
            "difficulty": 10
          }
        },
        {
          "name": "Dong, R",
          "grades": {
            "name": "Dong, Roy",
            "students": 164,
            "averageGpa": 3.45,
            "aShare": 0.59,
            "firstTerm": "2024-sp",
            "lastTerm": "2025-fa",
            "difficulty": 6
          }
        }
      ]
    },
    "difficulty": 10
  },
  "IE 310": {
    "students": 1066,
    "averageGpa": 3.56,
    "aShare": 0.64,
    "instructors": [
      {
        "name": "Ray Chaudhury, Bhaskar",
        "students": 324,
        "averageGpa": 3.58,
        "aShare": 0.53,
        "firstTerm": "2024-sp",
        "lastTerm": "2026-sp",
        "difficulty": 7
      },
      {
        "name": "Sun, Ruoyu",
        "students": 225,
        "averageGpa": 3.26,
        "aShare": 0.53,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-sp",
        "difficulty": 7
      },
      {
        "name": "Chandrasekaran, Karthekey",
        "students": 223,
        "averageGpa": 3.61,
        "aShare": 0.74,
        "firstTerm": "2022-sp",
        "lastTerm": "2024-fa",
        "difficulty": 4
      },
      {
        "name": "Xu, Yunzong",
        "students": 104,
        "averageGpa": 3.69,
        "aShare": 0.71,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 4
      },
      {
        "name": "Ye, Zikun",
        "students": 96,
        "averageGpa": 3.82,
        "aShare": 0.89,
        "firstTerm": "2022-fa",
        "lastTerm": "2022-fa",
        "difficulty": 2
      },
      {
        "name": "Garg, Jugal",
        "students": 94,
        "averageGpa": 3.66,
        "aShare": 0.69,
        "firstTerm": "2023-sp",
        "lastTerm": "2023-sp",
        "difficulty": 4
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Xu, Y",
          "grades": {
            "name": "Xu, Yunzong",
            "students": 104,
            "averageGpa": 3.69,
            "aShare": 0.71,
            "firstTerm": "2025-fa",
            "lastTerm": "2025-fa",
            "difficulty": 4
          }
        }
      ]
    },
    "difficulty": 5
  },
  "IE 360": {
    "students": 326,
    "averageGpa": 3.52,
    "aShare": 0.66,
    "instructors": [
      {
        "name": "Gupta, Avinash",
        "students": 326,
        "averageGpa": 3.52,
        "aShare": 0.66,
        "firstTerm": "2022-fa",
        "lastTerm": "2025-fa",
        "difficulty": 5
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 5
  },
  "IE 361": {
    "students": 494,
    "averageGpa": 3.37,
    "aShare": 0.48,
    "instructors": [
      {
        "name": "Wang, Qiong",
        "students": 494,
        "averageGpa": 3.37,
        "aShare": 0.48,
        "firstTerm": "2021-sp",
        "lastTerm": "2026-sp",
        "difficulty": 8
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Wang, Q",
          "grades": {
            "name": "Wang, Qiong",
            "students": 494,
            "averageGpa": 3.37,
            "aShare": 0.48,
            "firstTerm": "2021-sp",
            "lastTerm": "2026-sp",
            "difficulty": 8
          }
        }
      ]
    },
    "difficulty": 8
  },
  "IE 370": {
    "students": 481,
    "averageGpa": 2.95,
    "aShare": 0.35,
    "instructors": [
      {
        "name": "Stolyar, Aleksandr",
        "students": 481,
        "averageGpa": 2.95,
        "aShare": 0.35,
        "firstTerm": "2021-sp",
        "lastTerm": "2026-sp",
        "difficulty": 10
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Stolyar, A",
          "grades": {
            "name": "Stolyar, Aleksandr",
            "students": 481,
            "averageGpa": 2.95,
            "aShare": 0.35,
            "firstTerm": "2021-sp",
            "lastTerm": "2026-sp",
            "difficulty": 10
          }
        }
      ]
    },
    "difficulty": 10
  },
  "IE 371": {
    "students": 331,
    "averageGpa": 3.69,
    "aShare": 0.77,
    "instructors": [
      {
        "name": "Gupta, Avinash",
        "students": 176,
        "averageGpa": 3.8,
        "aShare": 0.86,
        "firstTerm": "2024-sp",
        "lastTerm": "2026-sp",
        "difficulty": 2
      },
      {
        "name": "Vogiatzis, Chrysafis",
        "students": 155,
        "averageGpa": 3.57,
        "aShare": 0.67,
        "firstTerm": "2023-sp",
        "lastTerm": "2025-sp",
        "difficulty": 5
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Gupta, A",
          "grades": {
            "name": "Gupta, Avinash",
            "students": 176,
            "averageGpa": 3.8,
            "aShare": 0.86,
            "firstTerm": "2024-sp",
            "lastTerm": "2026-sp",
            "difficulty": 2
          }
        }
      ]
    },
    "difficulty": 3
  },
  "IE 400": {
    "students": 420,
    "averageGpa": 3.31,
    "aShare": 0.51,
    "instructors": [
      {
        "name": "King, Douglas M",
        "students": 336,
        "averageGpa": 3.22,
        "aShare": 0.47,
        "firstTerm": "2022-fa",
        "lastTerm": "2025-fa",
        "difficulty": 8
      },
      {
        "name": "Cottrell, Brittany S",
        "students": 84,
        "averageGpa": 3.67,
        "aShare": 0.67,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 5
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 8
  },
  "IS 467": {
    "students": 981,
    "averageGpa": 3.78,
    "aShare": 0.86,
    "instructors": [
      {
        "name": "Darch, Peter T",
        "students": 452,
        "averageGpa": 3.66,
        "aShare": 0.78,
        "firstTerm": "2022-fa",
        "lastTerm": "2025-sp",
        "difficulty": 3
      },
      {
        "name": "Tibebu, Haileleol",
        "students": 357,
        "averageGpa": 3.9,
        "aShare": 0.94,
        "firstTerm": "2025-fa",
        "lastTerm": "2026-sp",
        "difficulty": 1
      },
      {
        "name": "Gumusel, Ece",
        "students": 91,
        "averageGpa": 3.77,
        "aShare": 0.84,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 2
      },
      {
        "name": "Verma, Nitin",
        "students": 81,
        "averageGpa": 3.95,
        "aShare": 0.98,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 0
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Tibebu, H",
          "grades": {
            "name": "Tibebu, Haileleol",
            "students": 357,
            "averageGpa": 3.9,
            "aShare": 0.94,
            "firstTerm": "2025-fa",
            "lastTerm": "2026-sp",
            "difficulty": 1
          }
        },
        {
          "name": "Darch, P",
          "grades": {
            "name": "Darch, Peter T",
            "students": 452,
            "averageGpa": 3.66,
            "aShare": 0.78,
            "firstTerm": "2022-fa",
            "lastTerm": "2025-sp",
            "difficulty": 3
          }
        },
        {
          "name": "Verma, N",
          "grades": {
            "name": "Verma, Nitin",
            "students": 81,
            "averageGpa": 3.95,
            "aShare": 0.98,
            "firstTerm": "2026-sp",
            "lastTerm": "2026-sp",
            "difficulty": 0
          }
        }
      ]
    },
    "difficulty": 2
  },
  "IS 477": {
    "students": 655,
    "averageGpa": 3.7,
    "aShare": 0.8,
    "instructors": [
      {
        "name": "Ludaescher, Bertram",
        "students": 452,
        "averageGpa": 3.78,
        "aShare": 0.86,
        "firstTerm": "2023-fa",
        "lastTerm": "2026-sp",
        "difficulty": 2
      },
      {
        "name": "Carboni, Nicola",
        "students": 177,
        "averageGpa": 3.5,
        "aShare": 0.66,
        "firstTerm": "2025-fa",
        "lastTerm": "2026-sp",
        "difficulty": 5
      },
      {
        "name": "Maemura, Emily",
        "students": 26,
        "averageGpa": 3.46,
        "aShare": 0.65,
        "firstTerm": "2022-fa",
        "lastTerm": "2022-fa",
        "difficulty": 5
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Ludaescher, B",
          "grades": {
            "name": "Ludaescher, Bertram",
            "students": 452,
            "averageGpa": 3.78,
            "aShare": 0.86,
            "firstTerm": "2023-fa",
            "lastTerm": "2026-sp",
            "difficulty": 2
          }
        },
        {
          "name": "Carboni, N",
          "grades": {
            "name": "Carboni, Nicola",
            "students": 177,
            "averageGpa": 3.5,
            "aShare": 0.66,
            "firstTerm": "2025-fa",
            "lastTerm": "2026-sp",
            "difficulty": 5
          }
        }
      ]
    },
    "difficulty": 2
  },
  "MATH 101": {
    "students": 488,
    "averageGpa": 2.95,
    "aShare": 0.4,
    "instructors": [
      {
        "name": "Dobbs, Theresa M",
        "students": 392,
        "averageGpa": 2.95,
        "aShare": 0.4,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-fa",
        "difficulty": 9
      },
      {
        "name": "Le, Thanh Thi T",
        "students": 96,
        "averageGpa": 2.93,
        "aShare": 0.42,
        "firstTerm": "2022-fa",
        "lastTerm": "2022-fa",
        "difficulty": 9
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 9
  },
  "MATH 103": {
    "students": 716,
    "averageGpa": 3.27,
    "aShare": 0.53,
    "instructors": [
      {
        "name": "Dobbs, Theresa M",
        "students": 264,
        "averageGpa": 3.32,
        "aShare": 0.55,
        "firstTerm": "2021-fa",
        "lastTerm": "2024-sp",
        "difficulty": 7
      },
      {
        "name": "Pinto, Anisha Adolphus",
        "students": 135,
        "averageGpa": 3.02,
        "aShare": 0.42,
        "firstTerm": "2024-fa",
        "lastTerm": "2025-sp",
        "difficulty": 9
      },
      {
        "name": "Perez, Yansy E",
        "students": 133,
        "averageGpa": 3.34,
        "aShare": 0.59,
        "firstTerm": "2025-fa",
        "lastTerm": "2026-sp",
        "difficulty": 6
      },
      {
        "name": "Jewell, Matthew",
        "students": 84,
        "averageGpa": 3.08,
        "aShare": 0.36,
        "firstTerm": "2022-fa",
        "lastTerm": "2022-fa",
        "difficulty": 10
      },
      {
        "name": "Placzek, Laura E",
        "students": 54,
        "averageGpa": 3.47,
        "aShare": 0.67,
        "firstTerm": "2023-sp",
        "lastTerm": "2023-sp",
        "difficulty": 5
      },
      {
        "name": "Hoffmeister, April M",
        "students": 46,
        "averageGpa": 3.68,
        "aShare": 0.7,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 4
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Thompson, E",
          "grades": null
        }
      ]
    },
    "difficulty": 7
  },
  "MATH 112": {
    "students": 2314,
    "averageGpa": 2.96,
    "aShare": 0.42,
    "instructors": [
      {
        "name": "Dobbs, Theresa M",
        "students": 1227,
        "averageGpa": 3.01,
        "aShare": 0.42,
        "firstTerm": "2023-fa",
        "lastTerm": "2025-fa",
        "difficulty": 9
      },
      {
        "name": "Reddy, Alison",
        "students": 668,
        "averageGpa": 3,
        "aShare": 0.45,
        "firstTerm": "2021-fa",
        "lastTerm": "2022-fa",
        "difficulty": 9
      },
      {
        "name": "Placzek, Laura E",
        "students": 277,
        "averageGpa": 2.84,
        "aShare": 0.37,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-sp",
        "difficulty": 10
      },
      {
        "name": "Jewell, Matthew",
        "students": 79,
        "averageGpa": 2.64,
        "aShare": 0.28,
        "firstTerm": "2022-sp",
        "lastTerm": "2022-sp",
        "difficulty": 10
      },
      {
        "name": "Le, Thanh Thi T",
        "students": 63,
        "averageGpa": 2.61,
        "aShare": 0.4,
        "firstTerm": "2023-sp",
        "lastTerm": "2023-sp",
        "difficulty": 9
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Placzek, L",
          "grades": {
            "name": "Placzek, Laura E",
            "students": 277,
            "averageGpa": 2.84,
            "aShare": 0.37,
            "firstTerm": "2021-fa",
            "lastTerm": "2026-sp",
            "difficulty": 10
          }
        }
      ]
    },
    "difficulty": 9
  },
  "MATH 115": {
    "students": 3356,
    "averageGpa": 2.65,
    "aShare": 0.29,
    "instructors": [
      {
        "name": "Placzek, Laura E",
        "students": 1872,
        "averageGpa": 2.57,
        "aShare": 0.26,
        "firstTerm": "2023-fa",
        "lastTerm": "2026-sp",
        "difficulty": 10
      },
      {
        "name": "Hoffmeister, April M",
        "students": 1281,
        "averageGpa": 2.76,
        "aShare": 0.34,
        "firstTerm": "2021-fa",
        "lastTerm": "2023-sp",
        "difficulty": 10
      },
      {
        "name": "Srikant, Jenny J",
        "students": 177,
        "averageGpa": 2.66,
        "aShare": 0.29,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 10
      },
      {
        "name": "Reddy, Alison",
        "students": 26,
        "averageGpa": 3,
        "aShare": 0.38,
        "firstTerm": "2025-su",
        "lastTerm": "2025-su",
        "difficulty": 10
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Placzek, L",
          "grades": {
            "name": "Placzek, Laura E",
            "students": 1872,
            "averageGpa": 2.57,
            "aShare": 0.26,
            "firstTerm": "2023-fa",
            "lastTerm": "2026-sp",
            "difficulty": 10
          }
        }
      ]
    },
    "difficulty": 10
  },
  "MATH 117": {
    "students": 124,
    "averageGpa": 3.36,
    "aShare": 0.56,
    "instructors": [
      {
        "name": "Hoffmeister, April M",
        "students": 48,
        "averageGpa": 3.75,
        "aShare": 0.79,
        "firstTerm": "2021-sp",
        "lastTerm": "2022-sp",
        "difficulty": 3
      },
      {
        "name": "Dobbs, Theresa M",
        "students": 28,
        "averageGpa": 2.94,
        "aShare": 0.32,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 10
      },
      {
        "name": "Chesser, Marissa E",
        "students": 25,
        "averageGpa": 3.17,
        "aShare": 0.48,
        "firstTerm": "2022-fa",
        "lastTerm": "2022-fa",
        "difficulty": 8
      },
      {
        "name": "Manthripragada, Jaya Mahe",
        "students": 23,
        "averageGpa": 3.23,
        "aShare": 0.43,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 9
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Navas, F",
          "grades": null
        }
      ]
    },
    "difficulty": 7
  },
  "MATH 119": {
    "students": 27,
    "averageGpa": 3.27,
    "aShare": 0.44,
    "instructors": [
      {
        "name": "Orelowitz, Gidon R",
        "students": 27,
        "averageGpa": 3.27,
        "aShare": 0.44,
        "firstTerm": "2023-sp",
        "lastTerm": "2023-sp",
        "difficulty": 9
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 9
  },
  "MATH 124": {
    "students": 775,
    "averageGpa": 2.89,
    "aShare": 0.37,
    "instructors": [
      {
        "name": "Lense, Daniel P",
        "students": 187,
        "averageGpa": 3.08,
        "aShare": 0.47,
        "firstTerm": "2022-fa",
        "lastTerm": "2023-sp",
        "difficulty": 8
      },
      {
        "name": "Gregory, David J",
        "students": 152,
        "averageGpa": 3.01,
        "aShare": 0.48,
        "firstTerm": "2022-fa",
        "lastTerm": "2023-sp",
        "difficulty": 8
      },
      {
        "name": "Arbelo Ramos, Jose P",
        "students": 65,
        "averageGpa": 2.55,
        "aShare": 0.18,
        "firstTerm": "2024-fa",
        "lastTerm": "2024-fa",
        "difficulty": 10
      },
      {
        "name": "Khawaja, Arhum N",
        "students": 60,
        "averageGpa": 3.11,
        "aShare": 0.43,
        "firstTerm": "2024-fa",
        "lastTerm": "2024-fa",
        "difficulty": 9
      },
      {
        "name": "Ebel, Sterling",
        "students": 56,
        "averageGpa": 2.81,
        "aShare": 0.38,
        "firstTerm": "2024-fa",
        "lastTerm": "2024-fa",
        "difficulty": 10
      },
      {
        "name": "Govindarajan, Advith",
        "students": 49,
        "averageGpa": 3.35,
        "aShare": 0.49,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-sp",
        "difficulty": 8
      },
      {
        "name": "Dao, Quang N",
        "students": 47,
        "averageGpa": 2.18,
        "aShare": 0.17,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 10
      },
      {
        "name": "Long, Meghann V",
        "students": 43,
        "averageGpa": 2.29,
        "aShare": 0.14,
        "firstTerm": "2022-sp",
        "lastTerm": "2022-sp",
        "difficulty": 10
      },
      {
        "name": "Pinto, Anisha Adolphus",
        "students": 25,
        "averageGpa": 2.72,
        "aShare": 0.2,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 10
      },
      {
        "name": "Ritter, Madeline G",
        "students": 24,
        "averageGpa": 3.1,
        "aShare": 0.29,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 10
      },
      {
        "name": "Rachfal, Emily T",
        "students": 24,
        "averageGpa": 3.04,
        "aShare": 0.38,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 10
      },
      {
        "name": "Wang, Haoyi",
        "students": 22,
        "averageGpa": 2.89,
        "aShare": 0.27,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 10
      },
      {
        "name": "McConnell, Ryan M",
        "students": 21,
        "averageGpa": 2.52,
        "aShare": 0.24,
        "firstTerm": "2022-sp",
        "lastTerm": "2022-sp",
        "difficulty": 10
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 10
  },
  "MATH 181": {
    "students": 154,
    "averageGpa": 3.47,
    "aShare": 0.72,
    "instructors": [
      {
        "name": "Rennie, Robert J",
        "students": 54,
        "averageGpa": 3.58,
        "aShare": 0.85,
        "firstTerm": "2021-fa",
        "lastTerm": "2022-sp",
        "difficulty": 2
      },
      {
        "name": "Donepudi, Ravi Kiran",
        "students": 27,
        "averageGpa": 3.09,
        "aShare": 0.44,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 9
      },
      {
        "name": "Reddy, Alison",
        "students": 26,
        "averageGpa": 3.14,
        "aShare": 0.58,
        "firstTerm": "2025-sp",
        "lastTerm": "2025-sp",
        "difficulty": 6
      },
      {
        "name": "Dobbs, Theresa M",
        "students": 24,
        "averageGpa": 3.88,
        "aShare": 0.92,
        "firstTerm": "2023-sp",
        "lastTerm": "2023-sp",
        "difficulty": 1
      },
      {
        "name": "Ozbay, Zeynep D",
        "students": 23,
        "averageGpa": 3.61,
        "aShare": 0.7,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 4
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Reddy, A",
          "grades": {
            "name": "Reddy, Alison",
            "students": 26,
            "averageGpa": 3.14,
            "aShare": 0.58,
            "firstTerm": "2025-sp",
            "lastTerm": "2025-sp",
            "difficulty": 6
          }
        }
      ]
    },
    "difficulty": 4
  },
  "MATH 199": {
    "students": 459,
    "averageGpa": 3.84,
    "aShare": 0.92,
    "instructors": [
      {
        "name": "McNeilly, Jennifer R",
        "students": 210,
        "averageGpa": 3.86,
        "aShare": 0.93,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 1
      },
      {
        "name": "Morales Miranda, Adriana",
        "students": 47,
        "averageGpa": 3.88,
        "aShare": 0.94,
        "firstTerm": "2021-sp",
        "lastTerm": "2022-fa",
        "difficulty": 1
      },
      {
        "name": "Schideman, Katrina E",
        "students": 45,
        "averageGpa": 3.64,
        "aShare": 0.87,
        "firstTerm": "2024-fa",
        "lastTerm": "2024-fa",
        "difficulty": 2
      },
      {
        "name": "Venegas, Annika K",
        "students": 44,
        "averageGpa": 3.95,
        "aShare": 0.95,
        "firstTerm": "2025-fa",
        "lastTerm": "2026-sp",
        "difficulty": 1
      },
      {
        "name": "Song, Zhuo Qun",
        "students": 23,
        "averageGpa": 3.65,
        "aShare": 0.91,
        "firstTerm": "2024-fa",
        "lastTerm": "2024-fa",
        "difficulty": 1
      },
      {
        "name": "Goldman-Nagel, Abigail H",
        "students": 23,
        "averageGpa": 3.78,
        "aShare": 0.87,
        "firstTerm": "2023-fa",
        "lastTerm": "2023-fa",
        "difficulty": 2
      },
      {
        "name": "Garg, Manisha",
        "students": 23,
        "averageGpa": 3.97,
        "aShare": 0.96,
        "firstTerm": "2023-fa",
        "lastTerm": "2023-fa",
        "difficulty": 1
      },
      {
        "name": "Kamel, Yigal",
        "students": 22,
        "averageGpa": 3.86,
        "aShare": 0.91,
        "firstTerm": "2024-fa",
        "lastTerm": "2024-fa",
        "difficulty": 1
      },
      {
        "name": "McCourt, Grace",
        "students": 22,
        "averageGpa": 3.8,
        "aShare": 0.91,
        "firstTerm": "2022-fa",
        "lastTerm": "2022-fa",
        "difficulty": 1
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "McNeilly, J",
          "grades": {
            "name": "McNeilly, Jennifer R",
            "students": 210,
            "averageGpa": 3.86,
            "aShare": 0.93,
            "firstTerm": "2021-sp",
            "lastTerm": "2021-sp",
            "difficulty": 1
          }
        },
        {
          "name": "Yong, A",
          "grades": null
        },
        {
          "name": "Tyson, J",
          "grades": null
        }
      ]
    },
    "difficulty": 1
  },
  "MATH 213": {
    "students": 811,
    "averageGpa": 3.16,
    "aShare": 0.49,
    "instructors": [
      {
        "name": "Ivanov, Sergei V",
        "students": 278,
        "averageGpa": 3.05,
        "aShare": 0.46,
        "firstTerm": "2021-fa",
        "lastTerm": "2024-sp",
        "difficulty": 8
      },
      {
        "name": "Bodish, Holt W",
        "students": 122,
        "averageGpa": 3.5,
        "aShare": 0.66,
        "firstTerm": "2025-fa",
        "lastTerm": "2026-sp",
        "difficulty": 5
      },
      {
        "name": "Wigal, Michael C",
        "students": 80,
        "averageGpa": 2.94,
        "aShare": 0.44,
        "firstTerm": "2023-fa",
        "lastTerm": "2023-fa",
        "difficulty": 9
      },
      {
        "name": "Hardt, Andrew B",
        "students": 70,
        "averageGpa": 3.4,
        "aShare": 0.56,
        "firstTerm": "2024-fa",
        "lastTerm": "2026-sp",
        "difficulty": 7
      },
      {
        "name": "Kirr, Eduard-Wilhelm",
        "students": 61,
        "averageGpa": 2.78,
        "aShare": 0.38,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-sp",
        "difficulty": 10
      },
      {
        "name": "Kelley, Elizabeth M",
        "students": 47,
        "averageGpa": 2.92,
        "aShare": 0.32,
        "firstTerm": "2022-sp",
        "lastTerm": "2022-sp",
        "difficulty": 10
      },
      {
        "name": "Castle, Benjamin T",
        "students": 44,
        "averageGpa": 3.16,
        "aShare": 0.48,
        "firstTerm": "2024-fa",
        "lastTerm": "2024-fa",
        "difficulty": 8
      },
      {
        "name": "Shaw, Eve M",
        "students": 38,
        "averageGpa": 3.33,
        "aShare": 0.55,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 7
      },
      {
        "name": "Dias Mattos, Leticia",
        "students": 36,
        "averageGpa": 3.51,
        "aShare": 0.53,
        "firstTerm": "2023-sp",
        "lastTerm": "2023-sp",
        "difficulty": 7
      },
      {
        "name": "Rasmussen, Jacob A",
        "students": 35,
        "averageGpa": 3.26,
        "aShare": 0.49,
        "firstTerm": "2025-sp",
        "lastTerm": "2025-sp",
        "difficulty": 8
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Ivanov, S",
          "grades": {
            "name": "Ivanov, Sergei V",
            "students": 278,
            "averageGpa": 3.05,
            "aShare": 0.46,
            "firstTerm": "2021-fa",
            "lastTerm": "2024-sp",
            "difficulty": 8
          }
        }
      ]
    },
    "difficulty": 8
  },
  "MATH 220": {
    "students": 7458,
    "averageGpa": 2.69,
    "aShare": 0.36,
    "instructors": [
      {
        "name": "Srikant, Jenny J",
        "students": 2202,
        "averageGpa": 2.64,
        "aShare": 0.36,
        "firstTerm": "2022-fa",
        "lastTerm": "2026-sp",
        "difficulty": 10
      },
      {
        "name": "Petrickova, Sarka",
        "students": 1307,
        "averageGpa": 2.9,
        "aShare": 0.43,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-sp",
        "difficulty": 9
      },
      {
        "name": "Hoffmeister, April M",
        "students": 894,
        "averageGpa": 2.78,
        "aShare": 0.39,
        "firstTerm": "2023-fa",
        "lastTerm": "2024-sp",
        "difficulty": 9
      },
      {
        "name": "Placzek, Laura E",
        "students": 776,
        "averageGpa": 2.5,
        "aShare": 0.31,
        "firstTerm": "2022-fa",
        "lastTerm": "2022-sp",
        "difficulty": 10
      },
      {
        "name": "Whittlesey, Kim",
        "students": 531,
        "averageGpa": 2.43,
        "aShare": 0.3,
        "firstTerm": "2022-sp",
        "lastTerm": "2025-sp",
        "difficulty": 10
      },
      {
        "name": "Cavey, Ian R",
        "students": 410,
        "averageGpa": 2.56,
        "aShare": 0.35,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 10
      },
      {
        "name": "Tumanov, Alexander E",
        "students": 379,
        "averageGpa": 2.54,
        "aShare": 0.16,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 10
      },
      {
        "name": "Louis, Ruben",
        "students": 372,
        "averageGpa": 3.16,
        "aShare": 0.46,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 8
      },
      {
        "name": "Genlik, Deniz",
        "students": 367,
        "averageGpa": 2.57,
        "aShare": 0.35,
        "firstTerm": "2024-fa",
        "lastTerm": "2024-fa",
        "difficulty": 10
      },
      {
        "name": "Palmer, Joseph A",
        "students": 110,
        "averageGpa": 2.79,
        "aShare": 0.39,
        "firstTerm": "2021-sp",
        "lastTerm": "2023-sp",
        "difficulty": 9
      },
      {
        "name": "Barron, Alexander A",
        "students": 58,
        "averageGpa": 2.96,
        "aShare": 0.45,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 9
      },
      {
        "name": "Neidinger, Dana M",
        "students": 26,
        "averageGpa": 2.33,
        "aShare": 0.23,
        "firstTerm": "2021-su",
        "lastTerm": "2021-su",
        "difficulty": 10
      },
      {
        "name": "Carpenter, Bruce",
        "students": 26,
        "averageGpa": 2.71,
        "aShare": 0.15,
        "firstTerm": "2021-wi",
        "lastTerm": "2021-wi",
        "difficulty": 10
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Wang, Y",
          "grades": null
        }
      ]
    },
    "difficulty": 10
  },
  "MATH 221": {
    "students": 3944,
    "averageGpa": 3.02,
    "aShare": 0.42,
    "instructors": [
      {
        "name": "Whittlesey, Kim",
        "students": 1217,
        "averageGpa": 2.84,
        "aShare": 0.32,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-fa",
        "difficulty": 10
      },
      {
        "name": "Dobbs, Theresa M",
        "students": 899,
        "averageGpa": 3.38,
        "aShare": 0.6,
        "firstTerm": "2022-fa",
        "lastTerm": "2022-fa",
        "difficulty": 6
      },
      {
        "name": "Petrickova, Sarka",
        "students": 788,
        "averageGpa": 3.08,
        "aShare": 0.44,
        "firstTerm": "2023-fa",
        "lastTerm": "2024-fa",
        "difficulty": 9
      },
      {
        "name": "Placzek, Laura E",
        "students": 424,
        "averageGpa": 2.78,
        "aShare": 0.3,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 10
      },
      {
        "name": "Clark, Carrie J",
        "students": 383,
        "averageGpa": 3.13,
        "aShare": 0.45,
        "firstTerm": "2023-fa",
        "lastTerm": "2023-fa",
        "difficulty": 9
      },
      {
        "name": "Srikant, Jenny J",
        "students": 233,
        "averageGpa": 2.68,
        "aShare": 0.31,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 10
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 9
  },
  "MATH 225": {
    "students": 1268,
    "averageGpa": 2.77,
    "aShare": 0.32,
    "instructors": [
      {
        "name": "Bradlow, Steven B",
        "students": 466,
        "averageGpa": 2.68,
        "aShare": 0.23,
        "firstTerm": "2022-fa",
        "lastTerm": "2024-fa",
        "difficulty": 10
      },
      {
        "name": "Guzman, Rosemary K",
        "students": 279,
        "averageGpa": 2.61,
        "aShare": 0.27,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 10
      },
      {
        "name": "Srikant, Jenny J",
        "students": 253,
        "averageGpa": 3.13,
        "aShare": 0.5,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 8
      },
      {
        "name": "Jiang, Yucong",
        "students": 92,
        "averageGpa": 2.84,
        "aShare": 0.4,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 9
      },
      {
        "name": "Chen, Eric C",
        "students": 68,
        "averageGpa": 3.12,
        "aShare": 0.47,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 8
      },
      {
        "name": "Dutta, Sankar P",
        "students": 58,
        "averageGpa": 2.64,
        "aShare": 0.31,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 10
      },
      {
        "name": "Kirr, Eduard-Wilhelm",
        "students": 52,
        "averageGpa": 2.28,
        "aShare": 0.27,
        "firstTerm": "2023-sp",
        "lastTerm": "2023-sp",
        "difficulty": 10
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Louis, R",
          "grades": null
        }
      ]
    },
    "difficulty": 10
  },
  "MATH 227": {
    "students": 832,
    "averageGpa": 3.66,
    "aShare": 0.76,
    "instructors": [
      {
        "name": "Srikant, Jenny J",
        "students": 477,
        "averageGpa": 3.77,
        "aShare": 0.81,
        "firstTerm": "2024-sp",
        "lastTerm": "2026-sp",
        "difficulty": 2
      },
      {
        "name": "Petrickova, Sarka",
        "students": 297,
        "averageGpa": 3.44,
        "aShare": 0.63,
        "firstTerm": "2025-sp",
        "lastTerm": "2025-sp",
        "difficulty": 6
      },
      {
        "name": "Ando, Matthew A",
        "students": 58,
        "averageGpa": 3.9,
        "aShare": 0.93,
        "firstTerm": "2023-sp",
        "lastTerm": "2023-sp",
        "difficulty": 1
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Srikant, J",
          "grades": {
            "name": "Srikant, Jenny J",
            "students": 477,
            "averageGpa": 3.77,
            "aShare": 0.81,
            "firstTerm": "2024-sp",
            "lastTerm": "2026-sp",
            "difficulty": 2
          }
        }
      ]
    },
    "difficulty": 3
  },
  "MATH 231": {
    "students": 11916,
    "averageGpa": 3.14,
    "aShare": 0.46,
    "instructors": [
      {
        "name": "Bahreini Esfaha, Manijeh",
        "students": 5298,
        "averageGpa": 3.14,
        "aShare": 0.45,
        "firstTerm": "2022-fa",
        "lastTerm": "2026-sp",
        "difficulty": 9
      },
      {
        "name": "Folwaczny, Lena C",
        "students": 1147,
        "averageGpa": 3.3,
        "aShare": 0.58,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-wi",
        "difficulty": 6
      },
      {
        "name": "La Nave, Gabriele",
        "students": 972,
        "averageGpa": 3.31,
        "aShare": 0.52,
        "firstTerm": "2023-fa",
        "lastTerm": "2024-fa",
        "difficulty": 7
      },
      {
        "name": "Berwick Evans, Daniel",
        "students": 959,
        "averageGpa": 2.97,
        "aShare": 0.33,
        "firstTerm": "2021-fa",
        "lastTerm": "2022-fa",
        "difficulty": 10
      },
      {
        "name": "Guzman, Rosemary K",
        "students": 821,
        "averageGpa": 2.57,
        "aShare": 0.25,
        "firstTerm": "2021-fa",
        "lastTerm": "2022-sp",
        "difficulty": 10
      },
      {
        "name": "Hoffmeister, April M",
        "students": 593,
        "averageGpa": 3.38,
        "aShare": 0.61,
        "firstTerm": "2025-fa",
        "lastTerm": "2026-sp",
        "difficulty": 6
      },
      {
        "name": "Guo, Meng",
        "students": 532,
        "averageGpa": 3.2,
        "aShare": 0.48,
        "firstTerm": "2024-sp",
        "lastTerm": "2025-sp",
        "difficulty": 8
      },
      {
        "name": "Dobbs, Theresa M",
        "students": 519,
        "averageGpa": 3.39,
        "aShare": 0.53,
        "firstTerm": "2021-sp",
        "lastTerm": "2023-sp",
        "difficulty": 7
      },
      {
        "name": "Bronski, Jared C",
        "students": 248,
        "averageGpa": 3.17,
        "aShare": 0.44,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 9
      },
      {
        "name": "Placzek, Laura E",
        "students": 226,
        "averageGpa": 3.15,
        "aShare": 0.49,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 8
      },
      {
        "name": "Shemtaga, Hewan",
        "students": 214,
        "averageGpa": 3.19,
        "aShare": 0.49,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 8
      },
      {
        "name": "Wang, Yi",
        "students": 115,
        "averageGpa": 3.35,
        "aShare": 0.66,
        "firstTerm": "2024-fa",
        "lastTerm": "2024-fa",
        "difficulty": 5
      },
      {
        "name": "Wu, Xuan",
        "students": 109,
        "averageGpa": 2.96,
        "aShare": 0.4,
        "firstTerm": "2023-fa",
        "lastTerm": "2023-fa",
        "difficulty": 9
      },
      {
        "name": "Carpenter, Bruce",
        "students": 71,
        "averageGpa": 2.47,
        "aShare": 0.2,
        "firstTerm": "2021-wi",
        "lastTerm": "2022-su",
        "difficulty": 10
      },
      {
        "name": "Liu, Yichen",
        "students": 45,
        "averageGpa": 3.3,
        "aShare": 0.49,
        "firstTerm": "2023-sp",
        "lastTerm": "2024-sp",
        "difficulty": 8
      },
      {
        "name": "Murley, Cassie L",
        "students": 25,
        "averageGpa": 2.24,
        "aShare": 0.32,
        "firstTerm": "2021-su",
        "lastTerm": "2021-su",
        "difficulty": 10
      },
      {
        "name": "McCourt, Grace",
        "students": 22,
        "averageGpa": 3.32,
        "aShare": 0.55,
        "firstTerm": "2022-su",
        "lastTerm": "2022-su",
        "difficulty": 7
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Hoffmeister, A",
          "grades": {
            "name": "Hoffmeister, April M",
            "students": 593,
            "averageGpa": 3.38,
            "aShare": 0.61,
            "firstTerm": "2025-fa",
            "lastTerm": "2026-sp",
            "difficulty": 6
          }
        },
        {
          "name": "Bahreini Esfahani, M",
          "grades": null
        }
      ]
    },
    "difficulty": 8
  },
  "MATH 234": {
    "students": 2608,
    "averageGpa": 3.07,
    "aShare": 0.45,
    "instructors": [
      {
        "name": "Dobbs, Theresa M",
        "students": 1395,
        "averageGpa": 3.05,
        "aShare": 0.47,
        "firstTerm": "2022-sp",
        "lastTerm": "2026-sp",
        "difficulty": 8
      },
      {
        "name": "Placzek, Laura E",
        "students": 859,
        "averageGpa": 3.09,
        "aShare": 0.42,
        "firstTerm": "2021-sp",
        "lastTerm": "2023-sp",
        "difficulty": 9
      },
      {
        "name": "Zeiser, Florian M",
        "students": 354,
        "averageGpa": 3.11,
        "aShare": 0.44,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 9
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Dobbs, T",
          "grades": {
            "name": "Dobbs, Theresa M",
            "students": 1395,
            "averageGpa": 3.05,
            "aShare": 0.47,
            "firstTerm": "2022-sp",
            "lastTerm": "2026-sp",
            "difficulty": 8
          }
        }
      ]
    },
    "difficulty": 9
  },
  "MATH 241": {
    "students": 15296,
    "averageGpa": 3.02,
    "aShare": 0.42,
    "instructors": [
      {
        "name": "Russell, Matthew C",
        "students": 2532,
        "averageGpa": 3.07,
        "aShare": 0.45,
        "firstTerm": "2022-fa",
        "lastTerm": "2024-sp",
        "difficulty": 9
      },
      {
        "name": "Heller, Jeremiah B",
        "students": 1784,
        "averageGpa": 2.92,
        "aShare": 0.37,
        "firstTerm": "2021-fa",
        "lastTerm": "2024-fa",
        "difficulty": 10
      },
      {
        "name": "Stojanoska, Vesna",
        "students": 1300,
        "averageGpa": 2.78,
        "aShare": 0.32,
        "firstTerm": "2021-fa",
        "lastTerm": "2024-fa",
        "difficulty": 10
      },
      {
        "name": "Petrickova, Sarka",
        "students": 1024,
        "averageGpa": 2.97,
        "aShare": 0.4,
        "firstTerm": "2023-sp",
        "lastTerm": "2025-sp",
        "difficulty": 9
      },
      {
        "name": "Ivanov, Sergei V",
        "students": 928,
        "averageGpa": 3.2,
        "aShare": 0.5,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-sp",
        "difficulty": 8
      },
      {
        "name": "Manfroi, Aldo J",
        "students": 919,
        "averageGpa": 3.16,
        "aShare": 0.52,
        "firstTerm": "2022-fa",
        "lastTerm": "2022-sp",
        "difficulty": 7
      },
      {
        "name": "Ahmed, Iftikhar",
        "students": 916,
        "averageGpa": 3.14,
        "aShare": 0.5,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-wi",
        "difficulty": 8
      },
      {
        "name": "Dunfield, Nathan M",
        "students": 582,
        "averageGpa": 3.07,
        "aShare": 0.42,
        "firstTerm": "2024-fa",
        "lastTerm": "2025-fa",
        "difficulty": 9
      },
      {
        "name": "Sowers, Richard B",
        "students": 526,
        "averageGpa": 2.56,
        "aShare": 0.29,
        "firstTerm": "2024-fa",
        "lastTerm": "2024-fa",
        "difficulty": 10
      },
      {
        "name": "Rasmussen, Jacob A",
        "students": 509,
        "averageGpa": 2.95,
        "aShare": 0.32,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 10
      },
      {
        "name": "Cavey, Ian R",
        "students": 507,
        "averageGpa": 3.04,
        "aShare": 0.49,
        "firstTerm": "2023-fa",
        "lastTerm": "2023-fa",
        "difficulty": 8
      },
      {
        "name": "Genlik, Deniz",
        "students": 506,
        "averageGpa": 3,
        "aShare": 0.38,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 10
      },
      {
        "name": "Zharnitsky, Vadim",
        "students": 476,
        "averageGpa": 3.25,
        "aShare": 0.47,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 8
      },
      {
        "name": "Ahlgren, Scott D",
        "students": 470,
        "averageGpa": 3.14,
        "aShare": 0.46,
        "firstTerm": "2025-sp",
        "lastTerm": "2025-sp",
        "difficulty": 8
      },
      {
        "name": "Whittlesey, Kim",
        "students": 438,
        "averageGpa": 2.78,
        "aShare": 0.34,
        "firstTerm": "2022-fa",
        "lastTerm": "2022-fa",
        "difficulty": 10
      },
      {
        "name": "Tolman, Susan",
        "students": 392,
        "averageGpa": 3.04,
        "aShare": 0.43,
        "firstTerm": "2024-fa",
        "lastTerm": "2024-fa",
        "difficulty": 9
      },
      {
        "name": "Klajbor-Goderic, Stefanie",
        "students": 287,
        "averageGpa": 3.14,
        "aShare": 0.49,
        "firstTerm": "2024-su",
        "lastTerm": "2026-su",
        "difficulty": 8
      },
      {
        "name": "Shemtaga, Hewan",
        "students": 238,
        "averageGpa": 3.17,
        "aShare": 0.46,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 8
      },
      {
        "name": "Nie, Zipei",
        "students": 222,
        "averageGpa": 2.96,
        "aShare": 0.36,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 10
      },
      {
        "name": "Jiang, Yucong",
        "students": 186,
        "averageGpa": 3.2,
        "aShare": 0.44,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 9
      },
      {
        "name": "Hildebrand, A J",
        "students": 155,
        "averageGpa": 3.36,
        "aShare": 0.52,
        "firstTerm": "2021-fa",
        "lastTerm": "2022-fa",
        "difficulty": 7
      },
      {
        "name": "Palmer, Joseph A",
        "students": 128,
        "averageGpa": 2.86,
        "aShare": 0.33,
        "firstTerm": "2022-fa",
        "lastTerm": "2022-fa",
        "difficulty": 10
      },
      {
        "name": "Carpenter, Bruce",
        "students": 104,
        "averageGpa": 2.66,
        "aShare": 0.39,
        "firstTerm": "2021-su",
        "lastTerm": "2022-su",
        "difficulty": 9
      },
      {
        "name": "Rezk, Charles W",
        "students": 87,
        "averageGpa": 3.48,
        "aShare": 0.62,
        "firstTerm": "2023-fa",
        "lastTerm": "2023-fa",
        "difficulty": 6
      },
      {
        "name": "Stadlmann, Julia",
        "students": 80,
        "averageGpa": 3.37,
        "aShare": 0.59,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 6
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Pascaleff, J",
          "grades": {
            "name": "Pascaleff, James",
            "students": 909,
            "averageGpa": 2.81,
            "aShare": 0.28,
            "firstTerm": "2016-fa",
            "lastTerm": "2018-fa",
            "older": true,
            "difficulty": 10
          }
        },
        {
          "name": "Stadlmann, J",
          "grades": {
            "name": "Stadlmann, Julia",
            "students": 80,
            "averageGpa": 3.37,
            "aShare": 0.59,
            "firstTerm": "2025-fa",
            "lastTerm": "2025-fa",
            "difficulty": 6
          }
        },
        {
          "name": "Fluck, H",
          "grades": null
        }
      ]
    },
    "difficulty": 9
  },
  "MATH 257": {
    "students": 11895,
    "averageGpa": 3.29,
    "aShare": 0.54,
    "instructors": [
      {
        "name": "Chuang, Jer-Chin",
        "students": 7230,
        "averageGpa": 3.29,
        "aShare": 0.55,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-sp",
        "difficulty": 7
      },
      {
        "name": "Leditzky, Felix",
        "students": 1152,
        "averageGpa": 3.26,
        "aShare": 0.51,
        "firstTerm": "2024-sp",
        "lastTerm": "2026-sp",
        "difficulty": 8
      },
      {
        "name": "Luecke, Kiran D",
        "students": 1095,
        "averageGpa": 3.19,
        "aShare": 0.48,
        "firstTerm": "2024-fa",
        "lastTerm": "2024-sp",
        "difficulty": 8
      },
      {
        "name": "Srikant, Jenny J",
        "students": 772,
        "averageGpa": 3.49,
        "aShare": 0.67,
        "firstTerm": "2022-sp",
        "lastTerm": "2023-fa",
        "difficulty": 5
      },
      {
        "name": "Berwick Evans, Daniel",
        "students": 552,
        "averageGpa": 3.22,
        "aShare": 0.47,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 8
      },
      {
        "name": "Hirani, Anil N",
        "students": 531,
        "averageGpa": 3.19,
        "aShare": 0.5,
        "firstTerm": "2025-sp",
        "lastTerm": "2026-sp",
        "difficulty": 8
      },
      {
        "name": "Nawaz, Tayyab",
        "students": 363,
        "averageGpa": 3.3,
        "aShare": 0.52,
        "firstTerm": "2024-su",
        "lastTerm": "2026-su",
        "difficulty": 7
      },
      {
        "name": "McCarthy, Randy",
        "students": 200,
        "averageGpa": 3.45,
        "aShare": 0.64,
        "firstTerm": "2021-su",
        "lastTerm": "2022-su",
        "difficulty": 5
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Chuang, J",
          "grades": {
            "name": "Chuang, Jer-Chin",
            "students": 7230,
            "averageGpa": 3.29,
            "aShare": 0.55,
            "firstTerm": "2021-fa",
            "lastTerm": "2026-sp",
            "difficulty": 7
          }
        },
        {
          "name": "Leditzky, F",
          "grades": {
            "name": "Leditzky, Felix",
            "students": 1152,
            "averageGpa": 3.26,
            "aShare": 0.51,
            "firstTerm": "2024-sp",
            "lastTerm": "2026-sp",
            "difficulty": 8
          }
        },
        {
          "name": "Hirani, A",
          "grades": {
            "name": "Hirani, Anil N",
            "students": 531,
            "averageGpa": 3.19,
            "aShare": 0.5,
            "firstTerm": "2025-sp",
            "lastTerm": "2026-sp",
            "difficulty": 8
          }
        }
      ]
    },
    "difficulty": 7
  },
  "MATH 285": {
    "students": 10326,
    "averageGpa": 3.49,
    "aShare": 0.67,
    "instructors": [
      {
        "name": "Manfroi, Aldo J",
        "students": 5581,
        "averageGpa": 3.56,
        "aShare": 0.71,
        "firstTerm": "2021-sp",
        "lastTerm": "2026-su",
        "difficulty": 4
      },
      {
        "name": "Bronski, Jared C",
        "students": 1696,
        "averageGpa": 3.33,
        "aShare": 0.59,
        "firstTerm": "2021-fa",
        "lastTerm": "2023-sp",
        "difficulty": 6
      },
      {
        "name": "Clifton, Olivia C",
        "students": 600,
        "averageGpa": 3.62,
        "aShare": 0.73,
        "firstTerm": "2025-sp",
        "lastTerm": "2026-sp",
        "difficulty": 4
      },
      {
        "name": "Albin, Pierre",
        "students": 336,
        "averageGpa": 3.5,
        "aShare": 0.67,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 5
      },
      {
        "name": "Oikhberg, Timur",
        "students": 289,
        "averageGpa": 3.47,
        "aShare": 0.67,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 5
      },
      {
        "name": "Hung, Pei Ken",
        "students": 277,
        "averageGpa": 3.5,
        "aShare": 0.64,
        "firstTerm": "2025-sp",
        "lastTerm": "2025-sp",
        "difficulty": 5
      },
      {
        "name": "Li, Mao",
        "students": 275,
        "averageGpa": 3.36,
        "aShare": 0.69,
        "firstTerm": "2022-fa",
        "lastTerm": "2022-fa",
        "difficulty": 4
      },
      {
        "name": "Yu, Polly W",
        "students": 250,
        "averageGpa": 3.41,
        "aShare": 0.64,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 5
      },
      {
        "name": "Barron, Alexander A",
        "students": 237,
        "averageGpa": 3.09,
        "aShare": 0.37,
        "firstTerm": "2022-sp",
        "lastTerm": "2022-sp",
        "difficulty": 10
      },
      {
        "name": "Cavey, Ian R",
        "students": 200,
        "averageGpa": 3.59,
        "aShare": 0.73,
        "firstTerm": "2024-fa",
        "lastTerm": "2024-fa",
        "difficulty": 4
      },
      {
        "name": "Fernando, Ravi K",
        "students": 184,
        "averageGpa": 3.69,
        "aShare": 0.77,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 3
      },
      {
        "name": "Mor, Itamar A",
        "students": 171,
        "averageGpa": 3.62,
        "aShare": 0.74,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 4
      },
      {
        "name": "Carpenter, Bruce",
        "students": 134,
        "averageGpa": 3.09,
        "aShare": 0.47,
        "firstTerm": "2021-su",
        "lastTerm": "2022-su",
        "difficulty": 8
      },
      {
        "name": "Yang, Zhao",
        "students": 96,
        "averageGpa": 2.23,
        "aShare": 0.23,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 10
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Chen, E",
          "grades": null
        },
        {
          "name": "Hung, P",
          "grades": {
            "name": "Hung, Pei Ken",
            "students": 277,
            "averageGpa": 3.5,
            "aShare": 0.64,
            "firstTerm": "2025-sp",
            "lastTerm": "2025-sp",
            "difficulty": 5
          }
        },
        {
          "name": "Manfroi, A",
          "grades": {
            "name": "Manfroi, Aldo J",
            "students": 5581,
            "averageGpa": 3.56,
            "aShare": 0.71,
            "firstTerm": "2021-sp",
            "lastTerm": "2026-su",
            "difficulty": 4
          }
        },
        {
          "name": "Tzirakis, N",
          "grades": null
        },
        {
          "name": "Yu, P",
          "grades": {
            "name": "Yu, Polly W",
            "students": 250,
            "averageGpa": 3.41,
            "aShare": 0.64,
            "firstTerm": "2025-fa",
            "lastTerm": "2025-fa",
            "difficulty": 5
          }
        }
      ]
    },
    "difficulty": 5
  },
  "MATH 299": {
    "students": 2409,
    "averageGpa": 3.14,
    "aShare": 0.43,
    "instructors": [
      {
        "name": "La Nave, Gabriele",
        "students": 974,
        "averageGpa": 3.31,
        "aShare": 0.52,
        "firstTerm": "2023-fa",
        "lastTerm": "2024-fa",
        "difficulty": 7
      },
      {
        "name": "Berwick Evans, Daniel",
        "students": 973,
        "averageGpa": 2.96,
        "aShare": 0.33,
        "firstTerm": "2021-fa",
        "lastTerm": "2022-fa",
        "difficulty": 10
      },
      {
        "name": "Bronski, Jared C",
        "students": 248,
        "averageGpa": 3.17,
        "aShare": 0.44,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 9
      },
      {
        "name": "Shemtaga, Hewan",
        "students": 214,
        "averageGpa": 3.19,
        "aShare": 0.49,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 8
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 9
  },
  "MATH 314": {
    "students": 688,
    "averageGpa": 3.22,
    "aShare": 0.5,
    "instructors": [
      {
        "name": "Dodd, Christopher S",
        "students": 411,
        "averageGpa": 3.25,
        "aShare": 0.55,
        "firstTerm": "2024-fa",
        "lastTerm": "2025-sp",
        "difficulty": 7
      },
      {
        "name": "Thorner, Jesse A",
        "students": 223,
        "averageGpa": 3.09,
        "aShare": 0.36,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 10
      },
      {
        "name": "Shaw, Eve M",
        "students": 28,
        "averageGpa": 3.45,
        "aShare": 0.57,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 6
      },
      {
        "name": "Spinoza, Hannah R",
        "students": 26,
        "averageGpa": 3.5,
        "aShare": 0.65,
        "firstTerm": "2026-su",
        "lastTerm": "2026-su",
        "difficulty": 5
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Ahlgren, S",
          "grades": null
        },
        {
          "name": "Yong, A",
          "grades": null
        }
      ]
    },
    "difficulty": 8
  },
  "MATH 402": {
    "students": 244,
    "averageGpa": 3.27,
    "aShare": 0.53,
    "instructors": [
      {
        "name": "Mortensen, Karen P",
        "students": 80,
        "averageGpa": 3.47,
        "aShare": 0.61,
        "firstTerm": "2022-fa",
        "lastTerm": "2023-fa",
        "difficulty": 6
      },
      {
        "name": "Chen, Eric C",
        "students": 51,
        "averageGpa": 3.27,
        "aShare": 0.53,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-sp",
        "difficulty": 7
      },
      {
        "name": "Guo, Meng",
        "students": 27,
        "averageGpa": 3.23,
        "aShare": 0.52,
        "firstTerm": "2023-sp",
        "lastTerm": "2023-sp",
        "difficulty": 7
      },
      {
        "name": "Samperton, Eric G",
        "students": 23,
        "averageGpa": 2.86,
        "aShare": 0.39,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 9
      },
      {
        "name": "Mineyev, Igor",
        "students": 21,
        "averageGpa": 3.32,
        "aShare": 0.71,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 4
      },
      {
        "name": "Zeiser, Florian M",
        "students": 21,
        "averageGpa": 3.46,
        "aShare": 0.43,
        "firstTerm": "2024-fa",
        "lastTerm": "2024-fa",
        "difficulty": 9
      },
      {
        "name": "Stojanoska, Vesna",
        "students": 21,
        "averageGpa": 2.81,
        "aShare": 0.33,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 10
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Louis, R",
          "grades": null
        }
      ]
    },
    "difficulty": 7
  },
  "MATH 403": {
    "students": 210,
    "averageGpa": 3.48,
    "aShare": 0.62,
    "instructors": [
      {
        "name": "Mortensen, Karen P",
        "students": 78,
        "averageGpa": 3.53,
        "aShare": 0.67,
        "firstTerm": "2023-sp",
        "lastTerm": "2025-fa",
        "difficulty": 5
      },
      {
        "name": "Guo, Meng",
        "students": 50,
        "averageGpa": 3.7,
        "aShare": 0.8,
        "firstTerm": "2022-fa",
        "lastTerm": "2023-fa",
        "difficulty": 2
      },
      {
        "name": "Zharnitsky, Vadim",
        "students": 33,
        "averageGpa": 3.16,
        "aShare": 0.36,
        "firstTerm": "2025-sp",
        "lastTerm": "2025-sp",
        "difficulty": 10
      },
      {
        "name": "Chavarria Gomez, Nicolas",
        "students": 27,
        "averageGpa": 3.12,
        "aShare": 0.37,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 10
      },
      {
        "name": "Zhang, Hao",
        "students": 22,
        "averageGpa": 3.74,
        "aShare": 0.73,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 4
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Mineyev, I",
          "grades": {
            "name": "Mineyev, Igor",
            "students": 99,
            "averageGpa": 3.56,
            "aShare": 0.69,
            "firstTerm": "2005-fa",
            "lastTerm": "2020-fa",
            "older": true,
            "difficulty": 4
          }
        }
      ]
    },
    "difficulty": 6
  },
  "MATH 405": {
    "students": 53,
    "averageGpa": 3.96,
    "aShare": 0.96,
    "instructors": [
      {
        "name": "Hoffmeister, April M",
        "students": 53,
        "averageGpa": 3.96,
        "aShare": 0.96,
        "firstTerm": "2021-fa",
        "lastTerm": "2023-fa",
        "difficulty": 1
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 1
  },
  "MATH 412": {
    "students": 592,
    "averageGpa": 3.09,
    "aShare": 0.47,
    "instructors": [
      {
        "name": "Kostochka, Alexandr V",
        "students": 370,
        "averageGpa": 3.13,
        "aShare": 0.48,
        "firstTerm": "2021-sp",
        "lastTerm": "2025-sp",
        "difficulty": 8
      },
      {
        "name": "Dhawan, Abhishek",
        "students": 81,
        "averageGpa": 3.28,
        "aShare": 0.53,
        "firstTerm": "2024-fa",
        "lastTerm": "2026-sp",
        "difficulty": 7
      },
      {
        "name": "Wigal, Michael C",
        "students": 38,
        "averageGpa": 2.33,
        "aShare": 0.34,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 10
      },
      {
        "name": "Hardt, Andrew B",
        "students": 36,
        "averageGpa": 3.07,
        "aShare": 0.42,
        "firstTerm": "2023-fa",
        "lastTerm": "2023-fa",
        "difficulty": 9
      },
      {
        "name": "St Dizier, Avery J",
        "students": 34,
        "averageGpa": 3.27,
        "aShare": 0.62,
        "firstTerm": "2022-fa",
        "lastTerm": "2022-fa",
        "difficulty": 6
      },
      {
        "name": "Kelley, Elizabeth M",
        "students": 33,
        "averageGpa": 2.96,
        "aShare": 0.39,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 9
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Basu, A",
          "grades": null
        }
      ]
    },
    "difficulty": 8
  },
  "MATH 413": {
    "students": 606,
    "averageGpa": 3.13,
    "aShare": 0.54,
    "instructors": [
      {
        "name": "Yong, Alexander N",
        "students": 215,
        "averageGpa": 3.22,
        "aShare": 0.58,
        "firstTerm": "2022-fa",
        "lastTerm": "2025-sp",
        "difficulty": 6
      },
      {
        "name": "Keating, David A",
        "students": 107,
        "averageGpa": 3.17,
        "aShare": 0.5,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 8
      },
      {
        "name": "Ford, Kevin",
        "students": 66,
        "averageGpa": 2.77,
        "aShare": 0.45,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 9
      },
      {
        "name": "Li, Xiaochun",
        "students": 64,
        "averageGpa": 3.44,
        "aShare": 0.56,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 7
      },
      {
        "name": "St Dizier, Avery J",
        "students": 44,
        "averageGpa": 3.07,
        "aShare": 0.59,
        "firstTerm": "2022-sp",
        "lastTerm": "2022-sp",
        "difficulty": 6
      },
      {
        "name": "Bradshaw, Peter",
        "students": 42,
        "averageGpa": 3.28,
        "aShare": 0.64,
        "firstTerm": "2023-sp",
        "lastTerm": "2023-sp",
        "difficulty": 5
      },
      {
        "name": "English, Sean J",
        "students": 36,
        "averageGpa": 2.53,
        "aShare": 0.36,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 10
      },
      {
        "name": "White, Ethan P",
        "students": 32,
        "averageGpa": 3.04,
        "aShare": 0.47,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 8
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Methuku, A",
          "grades": null
        }
      ]
    },
    "difficulty": 7
  },
  "MATH 414": {
    "students": 50,
    "averageGpa": 2.73,
    "aShare": 0.36,
    "instructors": [
      {
        "name": "Chavarria Gomez, Nicolas",
        "students": 28,
        "averageGpa": 3.11,
        "aShare": 0.5,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 8
      },
      {
        "name": "Chen, Ruiyuan",
        "students": 22,
        "averageGpa": 2.26,
        "aShare": 0.18,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 10
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Castle, B",
          "grades": null
        }
      ]
    },
    "difficulty": 10
  },
  "MATH 415": {
    "students": 2568,
    "averageGpa": 3.14,
    "aShare": 0.49,
    "instructors": [
      {
        "name": "Chuang, Jer-Chin",
        "students": 872,
        "averageGpa": 3.17,
        "aShare": 0.56,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 7
      },
      {
        "name": "Araiza, Roy M",
        "students": 553,
        "averageGpa": 2.97,
        "aShare": 0.35,
        "firstTerm": "2022-fa",
        "lastTerm": "2023-sp",
        "difficulty": 10
      },
      {
        "name": "Gabdullin, Mikhail",
        "students": 443,
        "averageGpa": 3.47,
        "aShare": 0.65,
        "firstTerm": "2023-fa",
        "lastTerm": "2026-sp",
        "difficulty": 5
      },
      {
        "name": "Carpenter, Bruce",
        "students": 181,
        "averageGpa": 2.98,
        "aShare": 0.43,
        "firstTerm": "2021-su",
        "lastTerm": "2022-su",
        "difficulty": 9
      },
      {
        "name": "La Nave, Gabriele",
        "students": 179,
        "averageGpa": 3.09,
        "aShare": 0.5,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 8
      },
      {
        "name": "Hirani, Anil N",
        "students": 151,
        "averageGpa": 3.1,
        "aShare": 0.46,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 8
      },
      {
        "name": "Chen, William Y",
        "students": 137,
        "averageGpa": 2.91,
        "aShare": 0.26,
        "firstTerm": "2024-fa",
        "lastTerm": "2024-fa",
        "difficulty": 10
      },
      {
        "name": "Kirr, Eduard-Wilhelm",
        "students": 52,
        "averageGpa": 3.01,
        "aShare": 0.37,
        "firstTerm": "2025-sp",
        "lastTerm": "2025-sp",
        "difficulty": 10
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Haboush, W",
          "grades": {
            "name": "Haboush, William J",
            "students": 898,
            "averageGpa": 2.89,
            "aShare": 0.35,
            "firstTerm": "2005-fa",
            "lastTerm": "2019-sp",
            "older": true,
            "difficulty": 10
          }
        }
      ]
    },
    "difficulty": 8
  },
  "MATH 416": {
    "students": 1395,
    "averageGpa": 3.24,
    "aShare": 0.57,
    "instructors": [
      {
        "name": "Albin, Pierre",
        "students": 308,
        "averageGpa": 3.47,
        "aShare": 0.71,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-su",
        "difficulty": 4
      },
      {
        "name": "Kerman, Ely",
        "students": 175,
        "averageGpa": 2.72,
        "aShare": 0.41,
        "firstTerm": "2022-fa",
        "lastTerm": "2026-sp",
        "difficulty": 9
      },
      {
        "name": "Di Francesco, Philippe",
        "students": 137,
        "averageGpa": 3.47,
        "aShare": 0.69,
        "firstTerm": "2023-sp",
        "lastTerm": "2025-sp",
        "difficulty": 4
      },
      {
        "name": "Maitra, Neeladri",
        "students": 123,
        "averageGpa": 3.36,
        "aShare": 0.51,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-su",
        "difficulty": 8
      },
      {
        "name": "Na, Xuesen",
        "students": 78,
        "averageGpa": 3.03,
        "aShare": 0.42,
        "firstTerm": "2023-fa",
        "lastTerm": "2023-sp",
        "difficulty": 9
      },
      {
        "name": "Leditzky, Felix",
        "students": 59,
        "averageGpa": 3.11,
        "aShare": 0.59,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 6
      },
      {
        "name": "Piliththuwasam, Theshani",
        "students": 54,
        "averageGpa": 3.72,
        "aShare": 0.8,
        "firstTerm": "2025-fa",
        "lastTerm": "2026-sp",
        "difficulty": 2
      },
      {
        "name": "Ji, Lena M",
        "students": 53,
        "averageGpa": 3.05,
        "aShare": 0.51,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 8
      },
      {
        "name": "Yu, Polly W",
        "students": 47,
        "averageGpa": 3.05,
        "aShare": 0.45,
        "firstTerm": "2025-sp",
        "lastTerm": "2025-sp",
        "difficulty": 9
      },
      {
        "name": "McCarthy, Randy",
        "students": 41,
        "averageGpa": 2.84,
        "aShare": 0.39,
        "firstTerm": "2021-wi",
        "lastTerm": "2021-wi",
        "difficulty": 9
      },
      {
        "name": "Tolman, Susan",
        "students": 31,
        "averageGpa": 2.81,
        "aShare": 0.39,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 9
      },
      {
        "name": "Beckey, Jacob L",
        "students": 29,
        "averageGpa": 3.89,
        "aShare": 0.93,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 1
      },
      {
        "name": "Chuang, Jer-Chin",
        "students": 29,
        "averageGpa": 3.15,
        "aShare": 0.48,
        "firstTerm": "2024-fa",
        "lastTerm": "2024-fa",
        "difficulty": 8
      },
      {
        "name": "Fernando, Ravi K",
        "students": 29,
        "averageGpa": 3.21,
        "aShare": 0.55,
        "firstTerm": "2024-fa",
        "lastTerm": "2024-fa",
        "difficulty": 7
      },
      {
        "name": "Dunfield, Nathan M",
        "students": 27,
        "averageGpa": 3.36,
        "aShare": 0.56,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 7
      },
      {
        "name": "Zhang, Hao",
        "students": 27,
        "averageGpa": 3.74,
        "aShare": 0.81,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 2
      },
      {
        "name": "Palmer, Joseph A",
        "students": 27,
        "averageGpa": 2.91,
        "aShare": 0.41,
        "firstTerm": "2024-su",
        "lastTerm": "2024-su",
        "difficulty": 9
      },
      {
        "name": "Lerman, Eugene M",
        "students": 26,
        "averageGpa": 3.37,
        "aShare": 0.58,
        "firstTerm": "2024-fa",
        "lastTerm": "2024-fa",
        "difficulty": 6
      },
      {
        "name": "Luecke, Kiran D",
        "students": 26,
        "averageGpa": 3.03,
        "aShare": 0.42,
        "firstTerm": "2023-fa",
        "lastTerm": "2023-fa",
        "difficulty": 9
      },
      {
        "name": "",
        "students": 25,
        "averageGpa": 3.13,
        "aShare": 0.44,
        "firstTerm": "2022-fa",
        "lastTerm": "2022-fa",
        "difficulty": 9
      },
      {
        "name": "Dey, Partha S",
        "students": 22,
        "averageGpa": 3.48,
        "aShare": 0.64,
        "firstTerm": "2022-sp",
        "lastTerm": "2022-sp",
        "difficulty": 5
      },
      {
        "name": "Katz, Sheldon",
        "students": 22,
        "averageGpa": 2.8,
        "aShare": 0.41,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 9
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Young, A",
          "grades": null
        },
        {
          "name": "Mor, I",
          "grades": null
        },
        {
          "name": "Tolman, S",
          "grades": {
            "name": "Tolman, Susan",
            "students": 31,
            "averageGpa": 2.81,
            "aShare": 0.39,
            "firstTerm": "2026-sp",
            "lastTerm": "2026-sp",
            "difficulty": 9
          }
        }
      ]
    },
    "difficulty": 6
  },
  "MATH 417": {
    "students": 608,
    "averageGpa": 2.87,
    "aShare": 0.35,
    "instructors": [
      {
        "name": "Ahlgren, Scott D",
        "students": 80,
        "averageGpa": 3.03,
        "aShare": 0.39,
        "firstTerm": "2024-sp",
        "lastTerm": "2026-sp",
        "difficulty": 9
      },
      {
        "name": "Pascaleff, James",
        "students": 70,
        "averageGpa": 2.5,
        "aShare": 0.16,
        "firstTerm": "2021-sp",
        "lastTerm": "2023-fa",
        "difficulty": 10
      },
      {
        "name": "Elliot, Jason W",
        "students": 60,
        "averageGpa": 2.91,
        "aShare": 0.45,
        "firstTerm": "2025-su",
        "lastTerm": "2026-su",
        "difficulty": 9
      },
      {
        "name": "Dodd, Christopher S",
        "students": 55,
        "averageGpa": 3.04,
        "aShare": 0.29,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 10
      },
      {
        "name": "Gabdullin, Mikhail",
        "students": 50,
        "averageGpa": 2.73,
        "aShare": 0.32,
        "firstTerm": "2025-sp",
        "lastTerm": "2025-sp",
        "difficulty": 10
      },
      {
        "name": "Loja Fernandes, Rui A",
        "students": 44,
        "averageGpa": 2.77,
        "aShare": 0.3,
        "firstTerm": "2022-fa",
        "lastTerm": "2024-fa",
        "difficulty": 10
      },
      {
        "name": "McCarthy, Randy",
        "students": 32,
        "averageGpa": 3.06,
        "aShare": 0.38,
        "firstTerm": "2021-wi",
        "lastTerm": "2021-wi",
        "difficulty": 10
      },
      {
        "name": "Bodish, Holt W",
        "students": 28,
        "averageGpa": 2.68,
        "aShare": 0.43,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 9
      },
      {
        "name": "Rezk, Charles W",
        "students": 27,
        "averageGpa": 3.2,
        "aShare": 0.48,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 8
      },
      {
        "name": "Janda, Felix",
        "students": 27,
        "averageGpa": 2.91,
        "aShare": 0.48,
        "firstTerm": "2024-fa",
        "lastTerm": "2024-fa",
        "difficulty": 8
      },
      {
        "name": "Berwick Evans, Daniel",
        "students": 24,
        "averageGpa": 3.25,
        "aShare": 0.5,
        "firstTerm": "2023-fa",
        "lastTerm": "2023-fa",
        "difficulty": 8
      },
      {
        "name": "Rasmussen, Jacob A",
        "students": 24,
        "averageGpa": 3.06,
        "aShare": 0.46,
        "firstTerm": "2023-fa",
        "lastTerm": "2023-fa",
        "difficulty": 8
      },
      {
        "name": "Stojanoska, Vesna",
        "students": 23,
        "averageGpa": 2.25,
        "aShare": 0.13,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 10
      },
      {
        "name": "Heller, Jeremiah B",
        "students": 22,
        "averageGpa": 2.77,
        "aShare": 0.36,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 10
      },
      {
        "name": "Jiang, Yucong",
        "students": 21,
        "averageGpa": 3.02,
        "aShare": 0.38,
        "firstTerm": "2025-sp",
        "lastTerm": "2025-sp",
        "difficulty": 10
      },
      {
        "name": "Duursma, Iwan M",
        "students": 21,
        "averageGpa": 3.02,
        "aShare": 0.43,
        "firstTerm": "2022-sp",
        "lastTerm": "2022-sp",
        "difficulty": 9
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Bodish, H",
          "grades": {
            "name": "Bodish, Holt W",
            "students": 28,
            "averageGpa": 2.68,
            "aShare": 0.43,
            "firstTerm": "2026-sp",
            "lastTerm": "2026-sp",
            "difficulty": 9
          }
        },
        {
          "name": "Albin, P",
          "grades": null
        },
        {
          "name": "Ji, L",
          "grades": null
        }
      ]
    },
    "difficulty": 10
  },
  "MATH 418": {
    "students": 70,
    "averageGpa": 3.53,
    "aShare": 0.64,
    "instructors": [
      {
        "name": "Hardt, Andrew B",
        "students": 48,
        "averageGpa": 3.4,
        "aShare": 0.54,
        "firstTerm": "2024-sp",
        "lastTerm": "2025-sp",
        "difficulty": 7
      },
      {
        "name": "Mineyev, Igor",
        "students": 22,
        "averageGpa": 3.8,
        "aShare": 0.86,
        "firstTerm": "2023-sp",
        "lastTerm": "2023-sp",
        "difficulty": 2
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Lerman, E",
          "grades": null
        }
      ]
    },
    "difficulty": 5
  },
  "MATH 423": {
    "students": 21,
    "averageGpa": 3.21,
    "aShare": 0.67,
    "instructors": [
      {
        "name": "Albin, Pierre",
        "students": 21,
        "averageGpa": 3.21,
        "aShare": 0.67,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 5
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 5
  },
  "MATH 424": {
    "students": 189,
    "averageGpa": 3.53,
    "aShare": 0.65,
    "instructors": [
      {
        "name": "Erdogan, Mehmet B",
        "students": 73,
        "averageGpa": 3.6,
        "aShare": 0.68,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-sp",
        "difficulty": 4
      },
      {
        "name": "Tyson, Jeremy",
        "students": 44,
        "averageGpa": 3.32,
        "aShare": 0.45,
        "firstTerm": "2025-fa",
        "lastTerm": "2026-sp",
        "difficulty": 9
      },
      {
        "name": "Lerman, Eugene M",
        "students": 28,
        "averageGpa": 3.6,
        "aShare": 0.82,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 2
      },
      {
        "name": "Young, Amanda M",
        "students": 23,
        "averageGpa": 3.49,
        "aShare": 0.61,
        "firstTerm": "2024-fa",
        "lastTerm": "2024-fa",
        "difficulty": 6
      },
      {
        "name": "Oikhberg, Timur",
        "students": 21,
        "averageGpa": 3.71,
        "aShare": 0.71,
        "firstTerm": "2023-fa",
        "lastTerm": "2023-fa",
        "difficulty": 4
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "DeVille, L",
          "grades": null
        }
      ]
    },
    "difficulty": 5
  },
  "MATH 427": {
    "students": 104,
    "averageGpa": 3.57,
    "aShare": 0.65,
    "instructors": [
      {
        "name": "Lerman, Eugene M",
        "students": 55,
        "averageGpa": 3.45,
        "aShare": 0.56,
        "firstTerm": "2024-fa",
        "lastTerm": "2025-sp",
        "difficulty": 7
      },
      {
        "name": "Berwick Evans, Daniel",
        "students": 25,
        "averageGpa": 3.73,
        "aShare": 0.8,
        "firstTerm": "2023-fa",
        "lastTerm": "2023-fa",
        "difficulty": 2
      },
      {
        "name": "Loja Fernandes, Rui A",
        "students": 24,
        "averageGpa": 3.67,
        "aShare": 0.71,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 4
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 5
  },
  "MATH 432": {
    "students": 49,
    "averageGpa": 3.14,
    "aShare": 0.53,
    "instructors": [
      {
        "name": "Araiza, Roy M",
        "students": 25,
        "averageGpa": 3.27,
        "aShare": 0.6,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 6
      },
      {
        "name": "Song, Renming",
        "students": 24,
        "averageGpa": 3.01,
        "aShare": 0.46,
        "firstTerm": "2025-sp",
        "lastTerm": "2025-sp",
        "difficulty": 8
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Chavarria Gomez, N",
          "grades": null
        }
      ]
    },
    "difficulty": 7
  },
  "MATH 441": {
    "students": 1431,
    "averageGpa": 3.12,
    "aShare": 0.48,
    "instructors": [
      {
        "name": "Tzirakis, Nikolaos",
        "students": 363,
        "averageGpa": 3.08,
        "aShare": 0.48,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-sp",
        "difficulty": 8
      },
      {
        "name": "Rapti, Zoi",
        "students": 316,
        "averageGpa": 2.95,
        "aShare": 0.46,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-fa",
        "difficulty": 8
      },
      {
        "name": "Zharnitsky, Vadim",
        "students": 204,
        "averageGpa": 3,
        "aShare": 0.36,
        "firstTerm": "2021-sp",
        "lastTerm": "2025-fa",
        "difficulty": 10
      },
      {
        "name": "Clark, Carrie J",
        "students": 127,
        "averageGpa": 3.27,
        "aShare": 0.5,
        "firstTerm": "2024-fa",
        "lastTerm": "2025-sp",
        "difficulty": 8
      },
      {
        "name": "Cooney, Daniel B",
        "students": 114,
        "averageGpa": 3.42,
        "aShare": 0.54,
        "firstTerm": "2023-fa",
        "lastTerm": "2025-fa",
        "difficulty": 7
      },
      {
        "name": "Keating, David A",
        "students": 71,
        "averageGpa": 3.19,
        "aShare": 0.48,
        "firstTerm": "2024-fa",
        "lastTerm": "2024-fa",
        "difficulty": 8
      },
      {
        "name": "McCarthy, Randy",
        "students": 51,
        "averageGpa": 3.22,
        "aShare": 0.57,
        "firstTerm": "2021-su",
        "lastTerm": "2021-wi",
        "difficulty": 6
      },
      {
        "name": "Provencher Lang, Gabriel",
        "students": 37,
        "averageGpa": 3.47,
        "aShare": 0.68,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 4
      },
      {
        "name": "Cho, Soobin",
        "students": 37,
        "averageGpa": 3.28,
        "aShare": 0.59,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 6
      },
      {
        "name": "Oikhberg, Timur",
        "students": 31,
        "averageGpa": 3.25,
        "aShare": 0.61,
        "firstTerm": "2022-fa",
        "lastTerm": "2022-fa",
        "difficulty": 6
      },
      {
        "name": "Liu, Yuan",
        "students": 28,
        "averageGpa": 3.19,
        "aShare": 0.46,
        "firstTerm": "2023-fa",
        "lastTerm": "2023-fa",
        "difficulty": 8
      },
      {
        "name": "Hussain, Qumar",
        "students": 27,
        "averageGpa": 3.38,
        "aShare": 0.67,
        "firstTerm": "2025-su",
        "lastTerm": "2025-su",
        "difficulty": 5
      },
      {
        "name": "DeVille, Lee X",
        "students": 25,
        "averageGpa": 3.16,
        "aShare": 0.48,
        "firstTerm": "2024-su",
        "lastTerm": "2024-su",
        "difficulty": 8
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Kirr, E",
          "grades": null
        },
        {
          "name": "Kirkpatrick, K",
          "grades": null
        }
      ]
    },
    "difficulty": 8
  },
  "MATH 442": {
    "students": 597,
    "averageGpa": 3.52,
    "aShare": 0.72,
    "instructors": [
      {
        "name": "Kirkpatrick, Kay L",
        "students": 302,
        "averageGpa": 3.84,
        "aShare": 0.89,
        "firstTerm": "2022-sp",
        "lastTerm": "2026-sp",
        "difficulty": 2
      },
      {
        "name": "Cho, Soobin",
        "students": 78,
        "averageGpa": 3.19,
        "aShare": 0.53,
        "firstTerm": "2024-fa",
        "lastTerm": "2025-sp",
        "difficulty": 7
      },
      {
        "name": "Barron, Alexander A",
        "students": 73,
        "averageGpa": 3.27,
        "aShare": 0.51,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 8
      },
      {
        "name": "Hung, Pei Ken",
        "students": 62,
        "averageGpa": 3.22,
        "aShare": 0.58,
        "firstTerm": "2023-fa",
        "lastTerm": "2024-sp",
        "difficulty": 6
      },
      {
        "name": "Cooney, Daniel B",
        "students": 56,
        "averageGpa": 3.48,
        "aShare": 0.7,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 4
      },
      {
        "name": "Tumanov, Alexander E",
        "students": 26,
        "averageGpa": 2.34,
        "aShare": 0.31,
        "firstTerm": "2022-fa",
        "lastTerm": "2022-fa",
        "difficulty": 10
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Shemtaga, H",
          "grades": null
        }
      ]
    },
    "difficulty": 4
  },
  "MATH 444": {
    "students": 883,
    "averageGpa": 3.26,
    "aShare": 0.52,
    "instructors": [
      {
        "name": "Hinkkanen, Aimo H",
        "students": 234,
        "averageGpa": 3.36,
        "aShare": 0.55,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-sp",
        "difficulty": 7
      },
      {
        "name": "Li, Xiaochun",
        "students": 79,
        "averageGpa": 3.29,
        "aShare": 0.51,
        "firstTerm": "2022-fa",
        "lastTerm": "2025-sp",
        "difficulty": 8
      },
      {
        "name": "Oikhberg, Timur",
        "students": 76,
        "averageGpa": 3.13,
        "aShare": 0.45,
        "firstTerm": "2022-sp",
        "lastTerm": "2026-sp",
        "difficulty": 9
      },
      {
        "name": "Walker, Barry J",
        "students": 71,
        "averageGpa": 3.55,
        "aShare": 0.73,
        "firstTerm": "2025-su",
        "lastTerm": "2026-su",
        "difficulty": 4
      },
      {
        "name": "Zhang, Hao",
        "students": 55,
        "averageGpa": 3.45,
        "aShare": 0.55,
        "firstTerm": "2023-fa",
        "lastTerm": "2024-fa",
        "difficulty": 7
      },
      {
        "name": "Mortensen, Karen P",
        "students": 55,
        "averageGpa": 3.56,
        "aShare": 0.69,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-sp",
        "difficulty": 4
      },
      {
        "name": "Kutzarova-Ford, Denka N",
        "students": 50,
        "averageGpa": 3.49,
        "aShare": 0.64,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 5
      },
      {
        "name": "Nie, Zipei",
        "students": 50,
        "averageGpa": 3.27,
        "aShare": 0.46,
        "firstTerm": "2025-sp",
        "lastTerm": "2025-sp",
        "difficulty": 8
      },
      {
        "name": "Young, Amanda M",
        "students": 48,
        "averageGpa": 2.72,
        "aShare": 0.29,
        "firstTerm": "2024-sp",
        "lastTerm": "2026-sp",
        "difficulty": 10
      },
      {
        "name": "Thorner, Jesse A",
        "students": 26,
        "averageGpa": 3.15,
        "aShare": 0.35,
        "firstTerm": "2024-fa",
        "lastTerm": "2024-fa",
        "difficulty": 10
      },
      {
        "name": "Cho, Soobin",
        "students": 26,
        "averageGpa": 3.56,
        "aShare": 0.58,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 6
      },
      {
        "name": "Wang, Yi",
        "students": 25,
        "averageGpa": 3.25,
        "aShare": 0.52,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 7
      },
      {
        "name": "Laugesen, Richard S",
        "students": 25,
        "averageGpa": 3.09,
        "aShare": 0.32,
        "firstTerm": "2022-fa",
        "lastTerm": "2022-fa",
        "difficulty": 10
      },
      {
        "name": "Shaw, Eve M",
        "students": 21,
        "averageGpa": 2.24,
        "aShare": 0.24,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 10
      },
      {
        "name": "Liu, Xiao",
        "students": 21,
        "averageGpa": 3.22,
        "aShare": 0.48,
        "firstTerm": "2023-sp",
        "lastTerm": "2023-sp",
        "difficulty": 8
      },
      {
        "name": "Yang, Zhao",
        "students": 21,
        "averageGpa": 2.08,
        "aShare": 0.29,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 10
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Tumanov, A",
          "grades": null
        },
        {
          "name": "Nie, Z",
          "grades": {
            "name": "Nie, Zipei",
            "students": 50,
            "averageGpa": 3.27,
            "aShare": 0.46,
            "firstTerm": "2025-sp",
            "lastTerm": "2025-sp",
            "difficulty": 8
          }
        },
        {
          "name": "Hinkkanen, A",
          "grades": {
            "name": "Hinkkanen, Aimo H",
            "students": 234,
            "averageGpa": 3.36,
            "aShare": 0.55,
            "firstTerm": "2021-fa",
            "lastTerm": "2025-sp",
            "difficulty": 7
          }
        }
      ]
    },
    "difficulty": 7
  },
  "MATH 446": {
    "students": 618,
    "averageGpa": 3.14,
    "aShare": 0.57,
    "instructors": [
      {
        "name": "Nikolaev, Igor G",
        "students": 590,
        "averageGpa": 3.13,
        "aShare": 0.57,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-sp",
        "difficulty": 6
      },
      {
        "name": "Jiang, Yucong",
        "students": 28,
        "averageGpa": 3.18,
        "aShare": 0.5,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 8
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": []
    },
    "difficulty": 6
  },
  "MATH 447": {
    "students": 300,
    "averageGpa": 3.34,
    "aShare": 0.55,
    "instructors": [
      {
        "name": "Oikhberg, Timur",
        "students": 121,
        "averageGpa": 3.19,
        "aShare": 0.48,
        "firstTerm": "2021-fa",
        "lastTerm": "2024-sp",
        "difficulty": 8
      },
      {
        "name": "Hinkkanen, Aimo H",
        "students": 49,
        "averageGpa": 3.52,
        "aShare": 0.63,
        "firstTerm": "2025-fa",
        "lastTerm": "2026-sp",
        "difficulty": 6
      },
      {
        "name": "DeVille, Lee X",
        "students": 37,
        "averageGpa": 3.66,
        "aShare": 0.76,
        "firstTerm": "2025-sp",
        "lastTerm": "2025-sp",
        "difficulty": 3
      },
      {
        "name": "Li, Xiaochun",
        "students": 24,
        "averageGpa": 3.75,
        "aShare": 0.67,
        "firstTerm": "2023-fa",
        "lastTerm": "2023-fa",
        "difficulty": 5
      },
      {
        "name": "Young, Amanda M",
        "students": 24,
        "averageGpa": 2.9,
        "aShare": 0.42,
        "firstTerm": "2023-fa",
        "lastTerm": "2023-fa",
        "difficulty": 9
      },
      {
        "name": "Nguyen, Oanh",
        "students": 24,
        "averageGpa": 3.26,
        "aShare": 0.46,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 8
      },
      {
        "name": "Tolman, Susan",
        "students": 21,
        "averageGpa": 3.27,
        "aShare": 0.52,
        "firstTerm": "2023-sp",
        "lastTerm": "2023-sp",
        "difficulty": 7
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Junge, M",
          "grades": null
        }
      ]
    },
    "difficulty": 7
  },
  "MATH 448": {
    "students": 22,
    "averageGpa": 3.05,
    "aShare": 0.45,
    "instructors": [
      {
        "name": "Tumanov, Alexander E",
        "students": 22,
        "averageGpa": 3.05,
        "aShare": 0.45,
        "firstTerm": "2023-sp",
        "lastTerm": "2023-sp",
        "difficulty": 9
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Tumanov, A",
          "grades": {
            "name": "Tumanov, Alexander E",
            "students": 22,
            "averageGpa": 3.05,
            "aShare": 0.45,
            "firstTerm": "2023-sp",
            "lastTerm": "2023-sp",
            "difficulty": 9
          }
        }
      ]
    },
    "difficulty": 9
  },
  "MATH 453": {
    "students": 544,
    "averageGpa": 3.4,
    "aShare": 0.58,
    "instructors": [
      {
        "name": "Zaharescu, Alexandru",
        "students": 168,
        "averageGpa": 3.56,
        "aShare": 0.58,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-sp",
        "difficulty": 6
      },
      {
        "name": "Stadlmann, Julia",
        "students": 62,
        "averageGpa": 3.44,
        "aShare": 0.68,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 4
      },
      {
        "name": "Liu, Yuan",
        "students": 49,
        "averageGpa": 3.44,
        "aShare": 0.59,
        "firstTerm": "2024-fa",
        "lastTerm": "2025-fa",
        "difficulty": 6
      },
      {
        "name": "Nath, Kunjakanan",
        "students": 47,
        "averageGpa": 3.5,
        "aShare": 0.64,
        "firstTerm": "2023-sp",
        "lastTerm": "2024-sp",
        "difficulty": 5
      },
      {
        "name": "Thorner, Jesse A",
        "students": 46,
        "averageGpa": 3.46,
        "aShare": 0.59,
        "firstTerm": "2022-fa",
        "lastTerm": "2024-sp",
        "difficulty": 6
      },
      {
        "name": "Ford, Kevin",
        "students": 46,
        "averageGpa": 2.96,
        "aShare": 0.39,
        "firstTerm": "2021-sp",
        "lastTerm": "2023-fa",
        "difficulty": 9
      },
      {
        "name": "Reznick, Bruce A",
        "students": 28,
        "averageGpa": 3.48,
        "aShare": 0.68,
        "firstTerm": "2022-fa",
        "lastTerm": "2022-fa",
        "difficulty": 4
      },
      {
        "name": "Wang, Yi",
        "students": 27,
        "averageGpa": 3.22,
        "aShare": 0.52,
        "firstTerm": "2025-sp",
        "lastTerm": "2025-sp",
        "difficulty": 7
      },
      {
        "name": "Hildebrand, A J",
        "students": 26,
        "averageGpa": 3.19,
        "aShare": 0.58,
        "firstTerm": "2022-sp",
        "lastTerm": "2022-sp",
        "difficulty": 6
      },
      {
        "name": "Tang, Shiang",
        "students": 23,
        "averageGpa": 2.83,
        "aShare": 0.48,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 8
      },
      {
        "name": "Ahlgren, Scott D",
        "students": 22,
        "averageGpa": 3.5,
        "aShare": 0.68,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 4
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": []
    },
    "difficulty": 6
  },
  "MATH 461": {
    "students": 326,
    "averageGpa": 2.88,
    "aShare": 0.41,
    "instructors": [
      {
        "name": "Song, Renming",
        "students": 171,
        "averageGpa": 2.53,
        "aShare": 0.28,
        "firstTerm": "2022-fa",
        "lastTerm": "2025-sp",
        "difficulty": 10
      },
      {
        "name": "Dey, Partha S",
        "students": 55,
        "averageGpa": 3.21,
        "aShare": 0.53,
        "firstTerm": "2023-fa",
        "lastTerm": "2023-sp",
        "difficulty": 7
      },
      {
        "name": "Maitra, Neeladri",
        "students": 46,
        "averageGpa": 3.62,
        "aShare": 0.72,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 4
      },
      {
        "name": "Kim, Daesung",
        "students": 33,
        "averageGpa": 3.02,
        "aShare": 0.39,
        "firstTerm": "2022-sp",
        "lastTerm": "2022-sp",
        "difficulty": 9
      },
      {
        "name": "Carpenter, Bruce",
        "students": 21,
        "averageGpa": 2.98,
        "aShare": 0.48,
        "firstTerm": "2021-su",
        "lastTerm": "2021-su",
        "difficulty": 8
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Maitra, N",
          "grades": {
            "name": "Maitra, Neeladri",
            "students": 46,
            "averageGpa": 3.62,
            "aShare": 0.72,
            "firstTerm": "2026-sp",
            "lastTerm": "2026-sp",
            "difficulty": 4
          }
        }
      ]
    },
    "difficulty": 9
  },
  "MATH 481": {
    "students": 67,
    "averageGpa": 2.93,
    "aShare": 0.43,
    "instructors": [
      {
        "name": "Kerman, Ely",
        "students": 24,
        "averageGpa": 2.79,
        "aShare": 0.33,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 10
      },
      {
        "name": "Pascaleff, James",
        "students": 22,
        "averageGpa": 3.23,
        "aShare": 0.45,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 9
      },
      {
        "name": "Hirani, Anil N",
        "students": 21,
        "averageGpa": 2.76,
        "aShare": 0.52,
        "firstTerm": "2023-sp",
        "lastTerm": "2023-sp",
        "difficulty": 7
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Kerman, E",
          "grades": {
            "name": "Kerman, Ely",
            "students": 24,
            "averageGpa": 2.79,
            "aShare": 0.33,
            "firstTerm": "2024-sp",
            "lastTerm": "2024-sp",
            "difficulty": 10
          }
        }
      ]
    },
    "difficulty": 9
  },
  "MATH 482": {
    "students": 334,
    "averageGpa": 2.93,
    "aShare": 0.42,
    "instructors": [
      {
        "name": "Dhawan, Abhishek",
        "students": 75,
        "averageGpa": 3,
        "aShare": 0.44,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-sp",
        "difficulty": 9
      },
      {
        "name": "Kelley, Elizabeth M",
        "students": 46,
        "averageGpa": 2.94,
        "aShare": 0.43,
        "firstTerm": "2023-fa",
        "lastTerm": "2023-sp",
        "difficulty": 9
      },
      {
        "name": "Wigal, Michael C",
        "students": 45,
        "averageGpa": 2.68,
        "aShare": 0.42,
        "firstTerm": "2024-fa",
        "lastTerm": "2025-fa",
        "difficulty": 9
      },
      {
        "name": "Junge, Marius",
        "students": 40,
        "averageGpa": 2.87,
        "aShare": 0.33,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 10
      },
      {
        "name": "Shankar, Isabelle S",
        "students": 29,
        "averageGpa": 3.06,
        "aShare": 0.52,
        "firstTerm": "2022-sp",
        "lastTerm": "2022-sp",
        "difficulty": 7
      },
      {
        "name": "White, Ethan P",
        "students": 28,
        "averageGpa": 3.12,
        "aShare": 0.46,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 8
      },
      {
        "name": "Zeiser, Florian M",
        "students": 25,
        "averageGpa": 3.12,
        "aShare": 0.24,
        "firstTerm": "2022-fa",
        "lastTerm": "2022-fa",
        "difficulty": 10
      },
      {
        "name": "English, Sean J",
        "students": 23,
        "averageGpa": 2.68,
        "aShare": 0.39,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 9
      },
      {
        "name": "Whittlesey, Kim",
        "students": 23,
        "averageGpa": 2.99,
        "aShare": 0.48,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 8
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Provencher Langlois, G",
          "grades": null
        }
      ]
    },
    "difficulty": 9
  },
  "MATH 484": {
    "students": 290,
    "averageGpa": 3.37,
    "aShare": 0.63,
    "instructors": [
      {
        "name": "Bradshaw, Peter",
        "students": 186,
        "averageGpa": 3.37,
        "aShare": 0.63,
        "firstTerm": "2024-fa",
        "lastTerm": "2026-sp",
        "difficulty": 6
      },
      {
        "name": "St Dizier, Avery J",
        "students": 31,
        "averageGpa": 3.75,
        "aShare": 0.87,
        "firstTerm": "2023-sp",
        "lastTerm": "2023-sp",
        "difficulty": 2
      },
      {
        "name": "Shankar, Isabelle S",
        "students": 25,
        "averageGpa": 3.31,
        "aShare": 0.52,
        "firstTerm": "2022-sp",
        "lastTerm": "2022-sp",
        "difficulty": 7
      },
      {
        "name": "Hodges, Reuven M",
        "students": 25,
        "averageGpa": 3.11,
        "aShare": 0.6,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 6
      },
      {
        "name": "Kelley, Elizabeth M",
        "students": 23,
        "averageGpa": 3.2,
        "aShare": 0.39,
        "firstTerm": "2022-fa",
        "lastTerm": "2022-fa",
        "difficulty": 9
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Dhawan, A",
          "grades": null
        }
      ]
    },
    "difficulty": 6
  },
  "MATH 490": {
    "students": 21,
    "averageGpa": 3.32,
    "aShare": 0.57,
    "instructors": [
      {
        "name": "Hirani, Anil N",
        "students": 21,
        "averageGpa": 3.32,
        "aShare": 0.57,
        "firstTerm": "2022-sp",
        "lastTerm": "2022-sp",
        "difficulty": 6
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 6
  },
  "MATH 495": {
    "students": 44,
    "averageGpa": 3.7,
    "aShare": 0.75,
    "instructors": [
      {
        "name": "Cooney, Daniel B",
        "students": 44,
        "averageGpa": 3.7,
        "aShare": 0.75,
        "firstTerm": "2024-sp",
        "lastTerm": "2025-sp",
        "difficulty": 3
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Yu, P",
          "grades": null
        }
      ]
    },
    "difficulty": 3
  },
  "MCB 150": {
    "students": 6154,
    "averageGpa": 3.26,
    "aShare": 0.46,
    "instructors": [
      {
        "name": "Reedy, Melissa M",
        "students": 4058,
        "averageGpa": 3.23,
        "aShare": 0.42,
        "firstTerm": "2021-fa",
        "lastTerm": "2024-sp",
        "difficulty": 9
      },
      {
        "name": "Handy, Nicholas B",
        "students": 1597,
        "averageGpa": 3.26,
        "aShare": 0.49,
        "firstTerm": "2025-fa",
        "lastTerm": "2026-sp",
        "difficulty": 8
      },
      {
        "name": "Levesque, Lyne",
        "students": 313,
        "averageGpa": 3.77,
        "aShare": 0.84,
        "firstTerm": "2024-su",
        "lastTerm": "2026-su",
        "difficulty": 2
      },
      {
        "name": "Mehrtens, Bradley G",
        "students": 112,
        "averageGpa": 3.18,
        "aShare": 0.48,
        "firstTerm": "2021-su",
        "lastTerm": "2025-sp",
        "difficulty": 8
      },
      {
        "name": "Kim, Hannah",
        "students": 74,
        "averageGpa": 3.2,
        "aShare": 0.42,
        "firstTerm": "2025-sp",
        "lastTerm": "2025-sp",
        "difficulty": 9
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Sosa Marquez, I",
          "grades": null
        },
        {
          "name": "Handy, N",
          "grades": {
            "name": "Handy, Nicholas B",
            "students": 1597,
            "averageGpa": 3.26,
            "aShare": 0.49,
            "firstTerm": "2025-fa",
            "lastTerm": "2026-sp",
            "difficulty": 8
          }
        },
        {
          "name": "Mehrtens, B",
          "grades": {
            "name": "Mehrtens, Bradley G",
            "students": 112,
            "averageGpa": 3.18,
            "aShare": 0.48,
            "firstTerm": "2021-su",
            "lastTerm": "2025-sp",
            "difficulty": 8
          }
        }
      ]
    },
    "difficulty": 8
  },
  "MCB 250": {
    "students": 1624,
    "averageGpa": 2.89,
    "aShare": 0.39,
    "instructors": [
      {
        "name": "Kirchner, Nicholas C",
        "students": 1624,
        "averageGpa": 2.89,
        "aShare": 0.39,
        "firstTerm": "2021-sp",
        "lastTerm": "2026-sp",
        "difficulty": 9
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Kirchner, N",
          "grades": {
            "name": "Kirchner, Nicholas C",
            "students": 1624,
            "averageGpa": 2.89,
            "aShare": 0.39,
            "firstTerm": "2021-sp",
            "lastTerm": "2026-sp",
            "difficulty": 9
          }
        },
        {
          "name": "Slauch, J",
          "grades": null
        },
        {
          "name": "Sokac, A",
          "grades": null
        }
      ]
    },
    "difficulty": 9
  },
  "MCB 252": {
    "students": 2186,
    "averageGpa": 3.29,
    "aShare": 0.54,
    "instructors": [
      {
        "name": "Good, Elizabeth A",
        "students": 1143,
        "averageGpa": 3.28,
        "aShare": 0.52,
        "firstTerm": "2021-fa",
        "lastTerm": "2024-sp",
        "difficulty": 7
      },
      {
        "name": "Smith, Emma B",
        "students": 778,
        "averageGpa": 3.46,
        "aShare": 0.63,
        "firstTerm": "2025-fa",
        "lastTerm": "2026-sp",
        "difficulty": 6
      },
      {
        "name": "Rivier, David H",
        "students": 265,
        "averageGpa": 2.83,
        "aShare": 0.33,
        "firstTerm": "2021-su",
        "lastTerm": "2026-su",
        "difficulty": 10
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Smith, E",
          "grades": {
            "name": "Smith, Emma B",
            "students": 778,
            "averageGpa": 3.46,
            "aShare": 0.63,
            "firstTerm": "2025-fa",
            "lastTerm": "2026-sp",
            "difficulty": 6
          }
        },
        {
          "name": "Kannanganattu, P",
          "grades": null
        },
        {
          "name": "Rivier, D",
          "grades": {
            "name": "Rivier, David H",
            "students": 265,
            "averageGpa": 2.83,
            "aShare": 0.33,
            "firstTerm": "2021-su",
            "lastTerm": "2026-su",
            "difficulty": 10
          }
        }
      ]
    },
    "difficulty": 7
  },
  "MCB 450": {
    "students": 3671,
    "averageGpa": 3.06,
    "aShare": 0.41,
    "instructors": [
      {
        "name": "Chen, Lin-Feng",
        "students": 2116,
        "averageGpa": 3.08,
        "aShare": 0.42,
        "firstTerm": "2021-sp",
        "lastTerm": "2026-sp",
        "difficulty": 9
      },
      {
        "name": "Fratti, Rutilio",
        "students": 1375,
        "averageGpa": 3.02,
        "aShare": 0.37,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-fa",
        "difficulty": 10
      },
      {
        "name": "Alt, Renee L",
        "students": 119,
        "averageGpa": 3.23,
        "aShare": 0.55,
        "firstTerm": "2021-su",
        "lastTerm": "2021-wi",
        "difficulty": 7
      },
      {
        "name": "Buntrock, Dustin A",
        "students": 61,
        "averageGpa": 3.03,
        "aShare": 0.56,
        "firstTerm": "2022-su",
        "lastTerm": "2025-su",
        "difficulty": 7
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Chen, L",
          "grades": {
            "name": "Chen, Lin-Feng",
            "students": 2116,
            "averageGpa": 3.08,
            "aShare": 0.42,
            "firstTerm": "2021-sp",
            "lastTerm": "2026-sp",
            "difficulty": 9
          }
        },
        {
          "name": "Fratti, R",
          "grades": {
            "name": "Fratti, Rutilio",
            "students": 1375,
            "averageGpa": 3.02,
            "aShare": 0.37,
            "firstTerm": "2021-fa",
            "lastTerm": "2025-fa",
            "difficulty": 10
          }
        },
        {
          "name": "Smith, E",
          "grades": null
        }
      ]
    },
    "difficulty": 9
  },
  "ME 170": {
    "students": 2353,
    "averageGpa": 3.86,
    "aShare": 0.91,
    "instructors": [
      {
        "name": "Philpott, Michael L",
        "students": 1204,
        "averageGpa": 3.9,
        "aShare": 0.94,
        "firstTerm": "2021-fa",
        "lastTerm": "2024-sp",
        "difficulty": 1
      },
      {
        "name": "Halloran, Kellie M",
        "students": 970,
        "averageGpa": 3.87,
        "aShare": 0.92,
        "firstTerm": "2024-fa",
        "lastTerm": "2026-sp",
        "difficulty": 1
      },
      {
        "name": "Wang, Xinlei",
        "students": 179,
        "averageGpa": 3.56,
        "aShare": 0.75,
        "firstTerm": "2024-sp",
        "lastTerm": "2026-sp",
        "difficulty": 3
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Wandke, K",
          "grades": null
        }
      ]
    },
    "difficulty": 1
  },
  "ME 200": {
    "students": 3387,
    "averageGpa": 3.45,
    "aShare": 0.62,
    "instructors": [
      {
        "name": "He, Jiajun",
        "students": 819,
        "averageGpa": 3.51,
        "aShare": 0.68,
        "firstTerm": "2022-fa",
        "lastTerm": "2026-sp",
        "difficulty": 4
      },
      {
        "name": "Liebenberg, Leon",
        "students": 608,
        "averageGpa": 3.59,
        "aShare": 0.74,
        "firstTerm": "2021-fa",
        "lastTerm": "2023-sp",
        "difficulty": 4
      },
      {
        "name": "Lee, Tonghun",
        "students": 585,
        "averageGpa": 3.45,
        "aShare": 0.56,
        "firstTerm": "2022-fa",
        "lastTerm": "2025-sp",
        "difficulty": 7
      },
      {
        "name": "Hutchens, Shelby",
        "students": 426,
        "averageGpa": 3.47,
        "aShare": 0.59,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-fa",
        "difficulty": 6
      },
      {
        "name": "Bradshaw, Craig R",
        "students": 341,
        "averageGpa": 3.26,
        "aShare": 0.49,
        "firstTerm": "2025-sp",
        "lastTerm": "2026-sp",
        "difficulty": 8
      },
      {
        "name": "Garimella, Vivek S",
        "students": 161,
        "averageGpa": 3.41,
        "aShare": 0.61,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 6
      },
      {
        "name": "Glumac, Nick",
        "students": 115,
        "averageGpa": 2.73,
        "aShare": 0.39,
        "firstTerm": "2024-fa",
        "lastTerm": "2024-fa",
        "difficulty": 9
      },
      {
        "name": "Pulletikurthi, Venkatesh",
        "students": 108,
        "averageGpa": 3.62,
        "aShare": 0.81,
        "firstTerm": "2022-sp",
        "lastTerm": "2022-sp",
        "difficulty": 2
      },
      {
        "name": "Tang, Ke",
        "students": 70,
        "averageGpa": 3.28,
        "aShare": 0.51,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 8
      },
      {
        "name": "Lee, Chia-Fon",
        "students": 54,
        "averageGpa": 3.35,
        "aShare": 0.48,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 8
      },
      {
        "name": "Paul, Arghyadeep",
        "students": 42,
        "averageGpa": 3.64,
        "aShare": 0.67,
        "firstTerm": "2025-su",
        "lastTerm": "2025-su",
        "difficulty": 5
      },
      {
        "name": "Alidoost, Kazem",
        "students": 33,
        "averageGpa": 2.88,
        "aShare": 0.33,
        "firstTerm": "2021-wi",
        "lastTerm": "2021-wi",
        "difficulty": 10
      },
      {
        "name": "Sobahani, Golam",
        "students": 25,
        "averageGpa": 3.79,
        "aShare": 0.92,
        "firstTerm": "2026-su",
        "lastTerm": "2026-su",
        "difficulty": 1
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Tang, K",
          "grades": {
            "name": "Tang, Ke",
            "students": 70,
            "averageGpa": 3.28,
            "aShare": 0.51,
            "firstTerm": "2026-sp",
            "lastTerm": "2026-sp",
            "difficulty": 8
          }
        }
      ]
    },
    "difficulty": 6
  },
  "ME 270": {
    "students": 2208,
    "averageGpa": 3.57,
    "aShare": 0.72,
    "instructors": [
      {
        "name": "Clemon, Lee M",
        "students": 888,
        "averageGpa": 3.63,
        "aShare": 0.76,
        "firstTerm": "2024-fa",
        "lastTerm": "2026-sp",
        "difficulty": 3
      },
      {
        "name": "Flachsbart, Bruce R",
        "students": 806,
        "averageGpa": 3.43,
        "aShare": 0.61,
        "firstTerm": "2021-fa",
        "lastTerm": "2023-sp",
        "difficulty": 6
      },
      {
        "name": "Golecki, Thomas F",
        "students": 403,
        "averageGpa": 3.75,
        "aShare": 0.81,
        "firstTerm": "2023-fa",
        "lastTerm": "2024-sp",
        "difficulty": 2
      },
      {
        "name": "Lee, Chia-Fon",
        "students": 111,
        "averageGpa": 3.55,
        "aShare": 0.75,
        "firstTerm": "2023-fa",
        "lastTerm": "2024-fa",
        "difficulty": 3
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Clemon, M",
          "grades": null
        }
      ]
    },
    "difficulty": 4
  },
  "ME 310": {
    "students": 1460,
    "averageGpa": 3.19,
    "aShare": 0.46,
    "instructors": [
      {
        "name": "Ewoldt, Randy H",
        "students": 397,
        "averageGpa": 3.21,
        "aShare": 0.46,
        "firstTerm": "2022-fa",
        "lastTerm": "2025-fa",
        "difficulty": 8
      },
      {
        "name": "Feng, Jie",
        "students": 290,
        "averageGpa": 3.31,
        "aShare": 0.5,
        "firstTerm": "2021-sp",
        "lastTerm": "2025-sp",
        "difficulty": 8
      },
      {
        "name": "Tang, Ke",
        "students": 192,
        "averageGpa": 3.08,
        "aShare": 0.4,
        "firstTerm": "2024-fa",
        "lastTerm": "2025-fa",
        "difficulty": 9
      },
      {
        "name": "Juarez, Gabriel",
        "students": 172,
        "averageGpa": 3.03,
        "aShare": 0.44,
        "firstTerm": "2021-fa",
        "lastTerm": "2024-sp",
        "difficulty": 9
      },
      {
        "name": "Pearlstein, Arne J",
        "students": 129,
        "averageGpa": 2.78,
        "aShare": 0.26,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-sp",
        "difficulty": 10
      },
      {
        "name": "Hossain, Mohammad Tanver",
        "students": 90,
        "averageGpa": 3.48,
        "aShare": 0.66,
        "firstTerm": "2023-fa",
        "lastTerm": "2023-fa",
        "difficulty": 5
      },
      {
        "name": "Gazzola, Mattia",
        "students": 81,
        "averageGpa": 3.49,
        "aShare": 0.59,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 6
      },
      {
        "name": "Liebenberg, Leon",
        "students": 63,
        "averageGpa": 3.5,
        "aShare": 0.68,
        "firstTerm": "2022-fa",
        "lastTerm": "2022-fa",
        "difficulty": 4
      },
      {
        "name": "Hilgenfeldt, Sascha",
        "students": 46,
        "averageGpa": 2.82,
        "aShare": 0.26,
        "firstTerm": "2023-sp",
        "lastTerm": "2023-sp",
        "difficulty": 10
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Gazzola, M",
          "grades": {
            "name": "Gazzola, Mattia",
            "students": 81,
            "averageGpa": 3.49,
            "aShare": 0.59,
            "firstTerm": "2026-sp",
            "lastTerm": "2026-sp",
            "difficulty": 6
          }
        },
        {
          "name": "Hilgenfeldt, S",
          "grades": {
            "name": "Hilgenfeldt, Sascha",
            "students": 46,
            "averageGpa": 2.82,
            "aShare": 0.26,
            "firstTerm": "2023-sp",
            "lastTerm": "2023-sp",
            "difficulty": 10
          }
        }
      ]
    },
    "difficulty": 8
  },
  "ME 320": {
    "students": 1413,
    "averageGpa": 3.12,
    "aShare": 0.39,
    "instructors": [
      {
        "name": "Miljkovic, Nenad",
        "students": 440,
        "averageGpa": 3.31,
        "aShare": 0.46,
        "firstTerm": "2022-sp",
        "lastTerm": "2026-sp",
        "difficulty": 8
      },
      {
        "name": "Smith, Kyle C",
        "students": 312,
        "averageGpa": 3.06,
        "aShare": 0.36,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-sp",
        "difficulty": 10
      },
      {
        "name": "Tang, Ke",
        "students": 217,
        "averageGpa": 3.15,
        "aShare": 0.46,
        "firstTerm": "2022-fa",
        "lastTerm": "2026-sp",
        "difficulty": 8
      },
      {
        "name": "Sinha, Sanjiv",
        "students": 87,
        "averageGpa": 3.18,
        "aShare": 0.41,
        "firstTerm": "2023-fa",
        "lastTerm": "2024-fa",
        "difficulty": 9
      },
      {
        "name": "Pearlstein, Arne J",
        "students": 82,
        "averageGpa": 2.76,
        "aShare": 0.24,
        "firstTerm": "2021-sp",
        "lastTerm": "2023-sp",
        "difficulty": 10
      },
      {
        "name": "Raj, Apurva",
        "students": 78,
        "averageGpa": 3.11,
        "aShare": 0.29,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 10
      },
      {
        "name": "Glumac, Nick G",
        "students": 68,
        "averageGpa": 2.84,
        "aShare": 0.24,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 10
      },
      {
        "name": "Veerabagu, Meysiva",
        "students": 67,
        "averageGpa": 2.7,
        "aShare": 0.28,
        "firstTerm": "2025-sp",
        "lastTerm": "2025-sp",
        "difficulty": 10
      },
      {
        "name": "Friestad, Max M",
        "students": 62,
        "averageGpa": 3.09,
        "aShare": 0.42,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 9
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Sinha, S",
          "grades": {
            "name": "Sinha, Sanjiv",
            "students": 87,
            "averageGpa": 3.18,
            "aShare": 0.41,
            "firstTerm": "2023-fa",
            "lastTerm": "2024-fa",
            "difficulty": 9
          }
        },
        {
          "name": "Pearlstein, A",
          "grades": {
            "name": "Pearlstein, Arne J",
            "students": 82,
            "averageGpa": 2.76,
            "aShare": 0.24,
            "firstTerm": "2021-sp",
            "lastTerm": "2023-sp",
            "difficulty": 10
          }
        }
      ]
    },
    "difficulty": 9
  },
  "ME 330": {
    "students": 1978,
    "averageGpa": 3.36,
    "aShare": 0.54,
    "instructors": [
      {
        "name": "Cai, Lili",
        "students": 656,
        "averageGpa": 3.25,
        "aShare": 0.48,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-sp",
        "difficulty": 8
      },
      {
        "name": "Saif, Md Taher A",
        "students": 236,
        "averageGpa": 3.7,
        "aShare": 0.75,
        "firstTerm": "2023-sp",
        "lastTerm": "2025-sp",
        "difficulty": 3
      },
      {
        "name": "Xu, Siyi",
        "students": 233,
        "averageGpa": 3.41,
        "aShare": 0.52,
        "firstTerm": "2024-fa",
        "lastTerm": "2025-fa",
        "difficulty": 7
      },
      {
        "name": "Wharry, Janelle P",
        "students": 180,
        "averageGpa": 3.49,
        "aShare": 0.66,
        "firstTerm": "2025-sp",
        "lastTerm": "2026-sp",
        "difficulty": 5
      },
      {
        "name": "Mercer, Brian S",
        "students": 154,
        "averageGpa": 3.32,
        "aShare": 0.57,
        "firstTerm": "2021-sp",
        "lastTerm": "2022-fa",
        "difficulty": 6
      },
      {
        "name": "Jasiuk, Iwona M",
        "students": 105,
        "averageGpa": 3.36,
        "aShare": 0.56,
        "firstTerm": "2023-fa",
        "lastTerm": "2023-fa",
        "difficulty": 7
      },
      {
        "name": "Zhou, Kai",
        "students": 98,
        "averageGpa": 3.41,
        "aShare": 0.61,
        "firstTerm": "2023-fa",
        "lastTerm": "2023-fa",
        "difficulty": 6
      },
      {
        "name": "Wang, Ning",
        "students": 88,
        "averageGpa": 3.22,
        "aShare": 0.34,
        "firstTerm": "2022-fa",
        "lastTerm": "2022-fa",
        "difficulty": 10
      },
      {
        "name": "Ravi, Sidharth",
        "students": 88,
        "averageGpa": 3.09,
        "aShare": 0.47,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 8
      },
      {
        "name": "Nam, SungWoo",
        "students": 79,
        "averageGpa": 3.52,
        "aShare": 0.61,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 6
      },
      {
        "name": "Saif, M Taher A",
        "students": 61,
        "averageGpa": 2.89,
        "aShare": 0.21,
        "firstTerm": "2022-sp",
        "lastTerm": "2022-sp",
        "difficulty": 10
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Saif, M",
          "grades": null
        },
        {
          "name": "Wharry, J",
          "grades": {
            "name": "Wharry, Janelle P",
            "students": 180,
            "averageGpa": 3.49,
            "aShare": 0.66,
            "firstTerm": "2025-sp",
            "lastTerm": "2026-sp",
            "difficulty": 5
          }
        }
      ]
    },
    "difficulty": 7
  },
  "ME 340": {
    "students": 1612,
    "averageGpa": 3.26,
    "aShare": 0.53,
    "instructors": [
      {
        "name": "Shao, Chenhui",
        "students": 257,
        "averageGpa": 3.63,
        "aShare": 0.74,
        "firstTerm": "2021-fa",
        "lastTerm": "2023-sp",
        "difficulty": 4
      },
      {
        "name": "Vakakis, Alexander F",
        "students": 240,
        "averageGpa": 2.99,
        "aShare": 0.38,
        "firstTerm": "2022-sp",
        "lastTerm": "2025-fa",
        "difficulty": 10
      },
      {
        "name": "Salapaka, Srinivasa M",
        "students": 186,
        "averageGpa": 3.57,
        "aShare": 0.71,
        "firstTerm": "2021-sp",
        "lastTerm": "2026-sp",
        "difficulty": 4
      },
      {
        "name": "West, Matthew",
        "students": 184,
        "averageGpa": 3.17,
        "aShare": 0.45,
        "firstTerm": "2024-fa",
        "lastTerm": "2024-sp",
        "difficulty": 9
      },
      {
        "name": "Golecki, Thomas F",
        "students": 173,
        "averageGpa": 3.08,
        "aShare": 0.42,
        "firstTerm": "2024-fa",
        "lastTerm": "2025-sp",
        "difficulty": 9
      },
      {
        "name": "Keivan Esfahani, Darioush",
        "students": 156,
        "averageGpa": 2.85,
        "aShare": 0.31,
        "firstTerm": "2022-fa",
        "lastTerm": "2023-fa",
        "difficulty": 10
      },
      {
        "name": "Farjam, Nazanin",
        "students": 140,
        "averageGpa": 3.28,
        "aShare": 0.54,
        "firstTerm": "2025-sp",
        "lastTerm": "2026-sp",
        "difficulty": 7
      },
      {
        "name": "Baldelomar Pint, Luis M",
        "students": 89,
        "averageGpa": 3.29,
        "aShare": 0.42,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 9
      },
      {
        "name": "Almeida de Souz, Joao Lui",
        "students": 65,
        "averageGpa": 3.05,
        "aShare": 0.49,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 8
      },
      {
        "name": "Colin Navarro, Guillermo",
        "students": 61,
        "averageGpa": 3.68,
        "aShare": 0.75,
        "firstTerm": "2023-sp",
        "lastTerm": "2023-sp",
        "difficulty": 3
      },
      {
        "name": "Wan, Wenbin",
        "students": 61,
        "averageGpa": 3.42,
        "aShare": 0.66,
        "firstTerm": "2022-fa",
        "lastTerm": "2022-fa",
        "difficulty": 5
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Golecki, T",
          "grades": {
            "name": "Golecki, Thomas F",
            "students": 173,
            "averageGpa": 3.08,
            "aShare": 0.42,
            "firstTerm": "2024-fa",
            "lastTerm": "2025-sp",
            "difficulty": 9
          }
        }
      ]
    },
    "difficulty": 7
  },
  "ME 360": {
    "students": 1499,
    "averageGpa": 3.5,
    "aShare": 0.65,
    "instructors": [
      {
        "name": "Salapaka, Srinivasa M",
        "students": 414,
        "averageGpa": 3.66,
        "aShare": 0.77,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-sp",
        "difficulty": 3
      },
      {
        "name": "Dullerud, Geir E",
        "students": 279,
        "averageGpa": 3.4,
        "aShare": 0.58,
        "firstTerm": "2021-sp",
        "lastTerm": "2025-sp",
        "difficulty": 6
      },
      {
        "name": "Mehta, Prashant G",
        "students": 241,
        "averageGpa": 3.43,
        "aShare": 0.49,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-fa",
        "difficulty": 8
      },
      {
        "name": "Bentsman, Joseph",
        "students": 209,
        "averageGpa": 3.6,
        "aShare": 0.75,
        "firstTerm": "2021-sp",
        "lastTerm": "2024-sp",
        "difficulty": 3
      },
      {
        "name": "Bahl, Gaurav",
        "students": 109,
        "averageGpa": 2.6,
        "aShare": 0.27,
        "firstTerm": "2022-sp",
        "lastTerm": "2025-sp",
        "difficulty": 10
      },
      {
        "name": "Clemon, Lee M",
        "students": 80,
        "averageGpa": 3.78,
        "aShare": 0.8,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 2
      },
      {
        "name": "Chang, Heng-Sheng",
        "students": 67,
        "averageGpa": 3.6,
        "aShare": 0.63,
        "firstTerm": "2023-sp",
        "lastTerm": "2023-sp",
        "difficulty": 6
      },
      {
        "name": "Xu, Zhengtao",
        "students": 60,
        "averageGpa": 3.82,
        "aShare": 0.92,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 1
      },
      {
        "name": "Aksland, Christopher T",
        "students": 40,
        "averageGpa": 3.53,
        "aShare": 0.7,
        "firstTerm": "2022-fa",
        "lastTerm": "2022-fa",
        "difficulty": 4
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Clemon, M",
          "grades": null
        }
      ]
    },
    "difficulty": 5
  },
  "ME 370": {
    "students": 1525,
    "averageGpa": 3.55,
    "aShare": 0.67,
    "instructors": [
      {
        "name": "Hsiao-Wecksler, Elizabeth",
        "students": 296,
        "averageGpa": 3.65,
        "aShare": 0.75,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-fa",
        "difficulty": 3
      },
      {
        "name": "Correa Panesso, Jorge",
        "students": 272,
        "averageGpa": 3.47,
        "aShare": 0.63,
        "firstTerm": "2023-fa",
        "lastTerm": "2026-sp",
        "difficulty": 6
      },
      {
        "name": "Tawfick, Sameh H",
        "students": 265,
        "averageGpa": 3.48,
        "aShare": 0.65,
        "firstTerm": "2021-sp",
        "lastTerm": "2025-sp",
        "difficulty": 5
      },
      {
        "name": "Flachsbart, Bruce R",
        "students": 242,
        "averageGpa": 3.51,
        "aShare": 0.61,
        "firstTerm": "2021-fa",
        "lastTerm": "2022-fa",
        "difficulty": 6
      },
      {
        "name": "Wandke, Kevin E",
        "students": 235,
        "averageGpa": 3.59,
        "aShare": 0.67,
        "firstTerm": "2024-fa",
        "lastTerm": "2026-sp",
        "difficulty": 5
      },
      {
        "name": "van der Zande, Arend",
        "students": 108,
        "averageGpa": 3.52,
        "aShare": 0.68,
        "firstTerm": "2023-sp",
        "lastTerm": "2023-sp",
        "difficulty": 4
      },
      {
        "name": "Yim, Justin K",
        "students": 107,
        "averageGpa": 3.71,
        "aShare": 0.81,
        "firstTerm": "2023-fa",
        "lastTerm": "2023-fa",
        "difficulty": 2
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Tawfick, S",
          "grades": {
            "name": "Tawfick, Sameh H",
            "students": 265,
            "averageGpa": 3.48,
            "aShare": 0.65,
            "firstTerm": "2021-sp",
            "lastTerm": "2025-sp",
            "difficulty": 5
          }
        },
        {
          "name": "Correa Panesso, J",
          "grades": {
            "name": "Correa Panesso, Jorge",
            "students": 272,
            "averageGpa": 3.47,
            "aShare": 0.63,
            "firstTerm": "2023-fa",
            "lastTerm": "2026-sp",
            "difficulty": 6
          }
        }
      ]
    },
    "difficulty": 5
  },
  "ME 371": {
    "students": 1559,
    "averageGpa": 3.51,
    "aShare": 0.63,
    "instructors": [
      {
        "name": "Mercer, Brian S",
        "students": 895,
        "averageGpa": 3.53,
        "aShare": 0.64,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-sp",
        "difficulty": 5
      },
      {
        "name": "Wandke, Kevin E",
        "students": 271,
        "averageGpa": 3.46,
        "aShare": 0.6,
        "firstTerm": "2024-fa",
        "lastTerm": "2026-sp",
        "difficulty": 6
      },
      {
        "name": "Dunn, Alison C",
        "students": 148,
        "averageGpa": 3.6,
        "aShare": 0.68,
        "firstTerm": "2021-fa",
        "lastTerm": "2023-fa",
        "difficulty": 4
      },
      {
        "name": "Chang, Wayne",
        "students": 144,
        "averageGpa": 3.42,
        "aShare": 0.53,
        "firstTerm": "2022-fa",
        "lastTerm": "2023-sp",
        "difficulty": 7
      },
      {
        "name": "Sun, Ruoyu",
        "students": 58,
        "averageGpa": 3.82,
        "aShare": 0.83,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 2
      },
      {
        "name": "Flachsbart, Bruce R",
        "students": 43,
        "averageGpa": 3,
        "aShare": 0.47,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 8
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Correa Panesso, J",
          "grades": null
        },
        {
          "name": "Wandke, K",
          "grades": {
            "name": "Wandke, Kevin E",
            "students": 271,
            "averageGpa": 3.46,
            "aShare": 0.6,
            "firstTerm": "2024-fa",
            "lastTerm": "2026-sp",
            "difficulty": 6
          }
        }
      ]
    },
    "difficulty": 6
  },
  "ME 470": {
    "students": 1555,
    "averageGpa": 3.83,
    "aShare": 0.89,
    "instructors": [
      {
        "name": "Johnson, Blake E",
        "students": 1555,
        "averageGpa": 3.83,
        "aShare": 0.89,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-sp",
        "difficulty": 2
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Johnson, B",
          "grades": {
            "name": "Johnson, Blake E",
            "students": 1555,
            "averageGpa": 3.83,
            "aShare": 0.89,
            "firstTerm": "2021-fa",
            "lastTerm": "2026-sp",
            "difficulty": 2
          }
        },
        {
          "name": "Singh, S",
          "grades": null
        }
      ]
    },
    "difficulty": 2
  },
  "MSE 182": {
    "students": 440,
    "averageGpa": 3.38,
    "aShare": 0.55,
    "instructors": [
      {
        "name": "Huang, Pinshane",
        "students": 440,
        "averageGpa": 3.38,
        "aShare": 0.55,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-fa",
        "difficulty": 7
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 7
  },
  "MSE 183": {
    "students": 106,
    "averageGpa": 3.92,
    "aShare": 0.95,
    "instructors": [
      {
        "name": "Nagel, Laura",
        "students": 106,
        "averageGpa": 3.92,
        "aShare": 0.95,
        "firstTerm": "2023-sp",
        "lastTerm": "2024-sp",
        "difficulty": 1
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Nagel, L",
          "grades": {
            "name": "Nagel, Laura",
            "students": 106,
            "averageGpa": 3.92,
            "aShare": 0.95,
            "firstTerm": "2023-sp",
            "lastTerm": "2024-sp",
            "difficulty": 1
          }
        }
      ]
    },
    "difficulty": 1
  },
  "MSE 201": {
    "students": 442,
    "averageGpa": 3.51,
    "aShare": 0.67,
    "instructors": [
      {
        "name": "Leal, Cecilia",
        "students": 291,
        "averageGpa": 3.61,
        "aShare": 0.73,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-fa",
        "difficulty": 4
      },
      {
        "name": "Perry, Nicola H",
        "students": 120,
        "averageGpa": 3.38,
        "aShare": 0.57,
        "firstTerm": "2022-fa",
        "lastTerm": "2026-sp",
        "difficulty": 6
      },
      {
        "name": "Cahill, David G",
        "students": 31,
        "averageGpa": 3.05,
        "aShare": 0.42,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 9
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 5
  },
  "MSE 206": {
    "students": 425,
    "averageGpa": 3.35,
    "aShare": 0.63,
    "instructors": [
      {
        "name": "Krogstad, Jessica A",
        "students": 256,
        "averageGpa": 3.3,
        "aShare": 0.59,
        "firstTerm": "2021-sp",
        "lastTerm": "2024-sp",
        "difficulty": 6
      },
      {
        "name": "Zhou, Wenjie",
        "students": 99,
        "averageGpa": 3.36,
        "aShare": 0.67,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 5
      },
      {
        "name": "Anni, Ibnaj Anamika",
        "students": 70,
        "averageGpa": 3.52,
        "aShare": 0.74,
        "firstTerm": "2025-sp",
        "lastTerm": "2025-sp",
        "difficulty": 4
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Zhou, W",
          "grades": {
            "name": "Zhou, Wenjie",
            "students": 99,
            "averageGpa": 3.36,
            "aShare": 0.67,
            "firstTerm": "2026-sp",
            "lastTerm": "2026-sp",
            "difficulty": 5
          }
        }
      ]
    },
    "difficulty": 6
  },
  "MSE 280": {
    "students": 1306,
    "averageGpa": 3.32,
    "aShare": 0.51,
    "instructors": [
      {
        "name": "Goodman, Matthew D",
        "students": 1134,
        "averageGpa": 3.41,
        "aShare": 0.56,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-sp",
        "difficulty": 7
      },
      {
        "name": "Shim, Moonsub",
        "students": 172,
        "averageGpa": 2.79,
        "aShare": 0.16,
        "firstTerm": "2022-fa",
        "lastTerm": "2022-fa",
        "difficulty": 10
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Goodman, M",
          "grades": {
            "name": "Goodman, Matthew D",
            "students": 1134,
            "averageGpa": 3.41,
            "aShare": 0.56,
            "firstTerm": "2021-fa",
            "lastTerm": "2026-sp",
            "difficulty": 7
          }
        }
      ]
    },
    "difficulty": 8
  },
  "MSE 304": {
    "students": 438,
    "averageGpa": 3.32,
    "aShare": 0.57,
    "instructors": [
      {
        "name": "Hoffmann, Axel F",
        "students": 358,
        "averageGpa": 3.26,
        "aShare": 0.56,
        "firstTerm": "2021-sp",
        "lastTerm": "2025-sp",
        "difficulty": 7
      },
      {
        "name": "Yoo, Myoung Woo",
        "students": 80,
        "averageGpa": 3.56,
        "aShare": 0.63,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 6
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": []
    },
    "difficulty": 6
  },
  "MSE 307": {
    "students": 369,
    "averageGpa": 3.75,
    "aShare": 0.85,
    "instructors": [
      {
        "name": "TerBush, Jessica",
        "students": 369,
        "averageGpa": 3.75,
        "aShare": 0.85,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-fa",
        "difficulty": 2
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 2
  },
  "MSE 308": {
    "students": 465,
    "averageGpa": 3.68,
    "aShare": 0.85,
    "instructors": [
      {
        "name": "TerBush, Jessica",
        "students": 465,
        "averageGpa": 3.68,
        "aShare": 0.85,
        "firstTerm": "2021-sp",
        "lastTerm": "2026-sp",
        "difficulty": 2
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "TerBush, J",
          "grades": {
            "name": "TerBush, Jessica",
            "students": 465,
            "averageGpa": 3.68,
            "aShare": 0.85,
            "firstTerm": "2021-sp",
            "lastTerm": "2026-sp",
            "difficulty": 2
          }
        }
      ]
    },
    "difficulty": 2
  },
  "MSE 401": {
    "students": 442,
    "averageGpa": 3.23,
    "aShare": 0.43,
    "instructors": [
      {
        "name": "Cahill, David G",
        "students": 442,
        "averageGpa": 3.23,
        "aShare": 0.43,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-fa",
        "difficulty": 9
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 9
  },
  "MSE 402": {
    "students": 475,
    "averageGpa": 3.28,
    "aShare": 0.41,
    "instructors": [
      {
        "name": "Evans, Christopher",
        "students": 253,
        "averageGpa": 3.35,
        "aShare": 0.42,
        "firstTerm": "2021-sp",
        "lastTerm": "2026-sp",
        "difficulty": 9
      },
      {
        "name": "Bellon, Pascal",
        "students": 222,
        "averageGpa": 3.2,
        "aShare": 0.4,
        "firstTerm": "2022-sp",
        "lastTerm": "2025-sp",
        "difficulty": 9
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Evans, C",
          "grades": {
            "name": "Evans, Christopher",
            "students": 253,
            "averageGpa": 3.35,
            "aShare": 0.42,
            "firstTerm": "2021-sp",
            "lastTerm": "2026-sp",
            "difficulty": 9
          }
        }
      ]
    },
    "difficulty": 9
  },
  "MSE 405": {
    "students": 429,
    "averageGpa": 3.45,
    "aShare": 0.59,
    "instructors": [
      {
        "name": "Shoemaker, Daniel P",
        "students": 226,
        "averageGpa": 3.3,
        "aShare": 0.49,
        "firstTerm": "2021-sp",
        "lastTerm": "2026-sp",
        "difficulty": 8
      },
      {
        "name": "Stinville, Jean Charles",
        "students": 203,
        "averageGpa": 3.61,
        "aShare": 0.69,
        "firstTerm": "2022-sp",
        "lastTerm": "2025-sp",
        "difficulty": 4
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Shoemaker, D",
          "grades": {
            "name": "Shoemaker, Daniel P",
            "students": 226,
            "averageGpa": 3.3,
            "aShare": 0.49,
            "firstTerm": "2021-sp",
            "lastTerm": "2026-sp",
            "difficulty": 8
          }
        }
      ]
    },
    "difficulty": 6
  },
  "MSE 406": {
    "students": 400,
    "averageGpa": 3.66,
    "aShare": 0.74,
    "instructors": [
      {
        "name": "Charpagne, Marie Agathe",
        "students": 300,
        "averageGpa": 3.69,
        "aShare": 0.75,
        "firstTerm": "2022-fa",
        "lastTerm": "2025-fa",
        "difficulty": 3
      },
      {
        "name": "Trinkle, Dallas",
        "students": 100,
        "averageGpa": 3.57,
        "aShare": 0.68,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 4
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 4
  },
  "MSE 470": {
    "students": 218,
    "averageGpa": 3.66,
    "aShare": 0.74,
    "instructors": [
      {
        "name": "Wang, Hua",
        "students": 157,
        "averageGpa": 3.64,
        "aShare": 0.71,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-fa",
        "difficulty": 4
      },
      {
        "name": "Leal, Cecilia",
        "students": 61,
        "averageGpa": 3.71,
        "aShare": 0.82,
        "firstTerm": "2022-fa",
        "lastTerm": "2022-fa",
        "difficulty": 2
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 4
  },
  "MSE 494": {
    "students": 184,
    "averageGpa": 3.8,
    "aShare": 0.85,
    "instructors": [
      {
        "name": "Goodman, Matthew D",
        "students": 184,
        "averageGpa": 3.8,
        "aShare": 0.85,
        "firstTerm": "2023-fa",
        "lastTerm": "2025-fa",
        "difficulty": 2
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 2
  },
  "MSE 495": {
    "students": 192,
    "averageGpa": 3.74,
    "aShare": 0.8,
    "instructors": [
      {
        "name": "Goodman, Matthew D",
        "students": 192,
        "averageGpa": 3.74,
        "aShare": 0.8,
        "firstTerm": "2024-sp",
        "lastTerm": "2026-sp",
        "difficulty": 2
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Goodman, M",
          "grades": {
            "name": "Goodman, Matthew D",
            "students": 192,
            "averageGpa": 3.74,
            "aShare": 0.8,
            "firstTerm": "2024-sp",
            "lastTerm": "2026-sp",
            "difficulty": 2
          }
        }
      ]
    },
    "difficulty": 2
  },
  "NE 100": {
    "students": 62,
    "averageGpa": 3.71,
    "aShare": 0.82,
    "instructors": [
      {
        "name": "Jang, Min Jee",
        "students": 34,
        "averageGpa": 3.6,
        "aShare": 0.76,
        "firstTerm": "2024-fa",
        "lastTerm": "2024-fa",
        "difficulty": 3
      },
      {
        "name": "Best-Popescu, Catherine A",
        "students": 28,
        "averageGpa": 3.85,
        "aShare": 0.89,
        "firstTerm": "2023-fa",
        "lastTerm": "2023-fa",
        "difficulty": 2
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 2
  },
  "NE 330": {
    "students": 24,
    "averageGpa": 3.93,
    "aShare": 0.96,
    "instructors": [
      {
        "name": "Best-Popescu, Catherine A",
        "students": 24,
        "averageGpa": 3.93,
        "aShare": 0.96,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 1
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 1
  },
  "NE 410": {
    "students": 48,
    "averageGpa": 3.9,
    "aShare": 0.94,
    "instructors": [
      {
        "name": "Yang, Yuan",
        "students": 48,
        "averageGpa": 3.9,
        "aShare": 0.94,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 1
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 1
  },
  "NE 412": {
    "students": 24,
    "averageGpa": 3.94,
    "aShare": 0.96,
    "instructors": [
      {
        "name": "Yang, Yuan",
        "students": 24,
        "averageGpa": 3.94,
        "aShare": 0.96,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 1
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Yang, Y",
          "grades": {
            "name": "Yang, Yuan",
            "students": 24,
            "averageGpa": 3.94,
            "aShare": 0.96,
            "firstTerm": "2026-sp",
            "lastTerm": "2026-sp",
            "difficulty": 1
          }
        }
      ]
    },
    "difficulty": 1
  },
  "NE 422": {
    "students": 26,
    "averageGpa": 3.89,
    "aShare": 0.92,
    "instructors": [
      {
        "name": "Monroy, Guillermo L",
        "students": 26,
        "averageGpa": 3.89,
        "aShare": 0.92,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 1
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Komatsu, N",
          "grades": null
        }
      ]
    },
    "difficulty": 1
  },
  "NPRE 100": {
    "students": 233,
    "averageGpa": 3.74,
    "aShare": 0.82,
    "instructors": [
      {
        "name": "Huff, Kathryn D",
        "students": 111,
        "averageGpa": 3.76,
        "aShare": 0.85,
        "firstTerm": "2024-fa",
        "lastTerm": "2025-fa",
        "difficulty": 2
      },
      {
        "name": "Uddin, Rizwan",
        "students": 71,
        "averageGpa": 3.66,
        "aShare": 0.75,
        "firstTerm": "2021-fa",
        "lastTerm": "2022-fa",
        "difficulty": 3
      },
      {
        "name": "Novak, April J",
        "students": 51,
        "averageGpa": 3.79,
        "aShare": 0.84,
        "firstTerm": "2023-fa",
        "lastTerm": "2023-fa",
        "difficulty": 2
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 2
  },
  "NPRE 200": {
    "students": 186,
    "averageGpa": 3.29,
    "aShare": 0.54,
    "instructors": [
      {
        "name": "Alam, Syed Bahauddin",
        "students": 155,
        "averageGpa": 3.32,
        "aShare": 0.55,
        "firstTerm": "2023-fa",
        "lastTerm": "2025-fa",
        "difficulty": 7
      },
      {
        "name": "Kozlowski, Tomasz",
        "students": 31,
        "averageGpa": 3.14,
        "aShare": 0.52,
        "firstTerm": "2022-fa",
        "lastTerm": "2022-fa",
        "difficulty": 7
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 7
  },
  "NPRE 247": {
    "students": 220,
    "averageGpa": 3.07,
    "aShare": 0.41,
    "instructors": [
      {
        "name": "Alam, Syed Bahauddin",
        "students": 101,
        "averageGpa": 3.29,
        "aShare": 0.53,
        "firstTerm": "2024-sp",
        "lastTerm": "2026-sp",
        "difficulty": 7
      },
      {
        "name": "Kozlowski, Tomasz",
        "students": 71,
        "averageGpa": 2.89,
        "aShare": 0.34,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-fa",
        "difficulty": 10
      },
      {
        "name": "Brooks, Caleb",
        "students": 25,
        "averageGpa": 2.87,
        "aShare": 0.24,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 10
      },
      {
        "name": "Munk, Madicken",
        "students": 23,
        "averageGpa": 2.85,
        "aShare": 0.26,
        "firstTerm": "2023-sp",
        "lastTerm": "2023-sp",
        "difficulty": 10
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Alam, S",
          "grades": {
            "name": "Alam, Syed Bahauddin",
            "students": 101,
            "averageGpa": 3.29,
            "aShare": 0.53,
            "firstTerm": "2024-sp",
            "lastTerm": "2026-sp",
            "difficulty": 7
          }
        }
      ]
    },
    "difficulty": 9
  },
  "NPRE 321": {
    "students": 157,
    "averageGpa": 3.49,
    "aShare": 0.57,
    "instructors": [
      {
        "name": "Andruczyk, Daniel",
        "students": 157,
        "averageGpa": 3.49,
        "aShare": 0.57,
        "firstTerm": "2022-fa",
        "lastTerm": "2025-fa",
        "difficulty": 6
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 6
  },
  "NPRE 330": {
    "students": 139,
    "averageGpa": 3.15,
    "aShare": 0.43,
    "instructors": [
      {
        "name": "Vergari, Lorenzo",
        "students": 70,
        "averageGpa": 3.23,
        "aShare": 0.49,
        "firstTerm": "2024-fa",
        "lastTerm": "2025-fa",
        "difficulty": 8
      },
      {
        "name": "Heuser, Brent J",
        "students": 69,
        "averageGpa": 3.07,
        "aShare": 0.38,
        "firstTerm": "2022-fa",
        "lastTerm": "2023-fa",
        "difficulty": 10
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 9
  },
  "NPRE 349": {
    "students": 124,
    "averageGpa": 3.03,
    "aShare": 0.31,
    "instructors": [
      {
        "name": "Brooks, Caleb",
        "students": 100,
        "averageGpa": 3.1,
        "aShare": 0.33,
        "firstTerm": "2024-sp",
        "lastTerm": "2026-sp",
        "difficulty": 10
      },
      {
        "name": "Uddin, Rizwan",
        "students": 24,
        "averageGpa": 2.72,
        "aShare": 0.25,
        "firstTerm": "2023-sp",
        "lastTerm": "2023-sp",
        "difficulty": 10
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Brooks, C",
          "grades": {
            "name": "Brooks, Caleb",
            "students": 100,
            "averageGpa": 3.1,
            "aShare": 0.33,
            "firstTerm": "2024-sp",
            "lastTerm": "2026-sp",
            "difficulty": 10
          }
        }
      ]
    },
    "difficulty": 10
  },
  "NPRE 441": {
    "students": 164,
    "averageGpa": 3.6,
    "aShare": 0.67,
    "instructors": [
      {
        "name": "Meng, Ling J",
        "students": 164,
        "averageGpa": 3.6,
        "aShare": 0.67,
        "firstTerm": "2022-sp",
        "lastTerm": "2026-sp",
        "difficulty": 5
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Meng, L",
          "grades": {
            "name": "Meng, Ling J",
            "students": 164,
            "averageGpa": 3.6,
            "aShare": 0.67,
            "firstTerm": "2022-sp",
            "lastTerm": "2026-sp",
            "difficulty": 5
          }
        }
      ]
    },
    "difficulty": 5
  },
  "NPRE 445": {
    "students": 146,
    "averageGpa": 3.83,
    "aShare": 0.86,
    "instructors": [
      {
        "name": "Xi, Jianqi",
        "students": 85,
        "averageGpa": 3.89,
        "aShare": 0.93,
        "firstTerm": "2024-fa",
        "lastTerm": "2025-fa",
        "difficulty": 1
      },
      {
        "name": "Bezryadin, Alexey",
        "students": 61,
        "averageGpa": 3.74,
        "aShare": 0.77,
        "firstTerm": "2022-fa",
        "lastTerm": "2023-fa",
        "difficulty": 3
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 2
  },
  "NPRE 449": {
    "students": 62,
    "averageGpa": 3.08,
    "aShare": 0.48,
    "instructors": [
      {
        "name": "Brooks, Caleb",
        "students": 62,
        "averageGpa": 3.08,
        "aShare": 0.48,
        "firstTerm": "2024-fa",
        "lastTerm": "2025-fa",
        "difficulty": 8
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 8
  },
  "NPRE 451": {
    "students": 106,
    "averageGpa": 3.2,
    "aShare": 0.38,
    "instructors": [
      {
        "name": "Di Fulvio, Angela",
        "students": 82,
        "averageGpa": 3.22,
        "aShare": 0.37,
        "firstTerm": "2022-sp",
        "lastTerm": "2026-sp",
        "difficulty": 10
      },
      {
        "name": "Fang, Ming",
        "students": 24,
        "averageGpa": 3.13,
        "aShare": 0.42,
        "firstTerm": "2025-sp",
        "lastTerm": "2025-sp",
        "difficulty": 9
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Di Fulvio, A",
          "grades": {
            "name": "Di Fulvio, Angela",
            "students": 82,
            "averageGpa": 3.22,
            "aShare": 0.37,
            "firstTerm": "2022-sp",
            "lastTerm": "2026-sp",
            "difficulty": 10
          }
        }
      ]
    },
    "difficulty": 10
  },
  "NPRE 455": {
    "students": 217,
    "averageGpa": 2.88,
    "aShare": 0.39,
    "instructors": [
      {
        "name": "Novak, April J",
        "students": 144,
        "averageGpa": 2.93,
        "aShare": 0.43,
        "firstTerm": "2024-sp",
        "lastTerm": "2026-sp",
        "difficulty": 9
      },
      {
        "name": "Kozlowski, Tomasz",
        "students": 73,
        "averageGpa": 2.78,
        "aShare": 0.32,
        "firstTerm": "2022-sp",
        "lastTerm": "2023-sp",
        "difficulty": 10
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Novak, A",
          "grades": {
            "name": "Novak, April J",
            "students": 144,
            "averageGpa": 2.93,
            "aShare": 0.43,
            "firstTerm": "2024-sp",
            "lastTerm": "2026-sp",
            "difficulty": 9
          }
        }
      ]
    },
    "difficulty": 9
  },
  "NPRE 458": {
    "students": 52,
    "averageGpa": 3.87,
    "aShare": 0.88,
    "instructors": [
      {
        "name": "Stubbins, James F",
        "students": 52,
        "averageGpa": 3.87,
        "aShare": 0.88,
        "firstTerm": "2022-sp",
        "lastTerm": "2026-sp",
        "difficulty": 2
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Stubbins, J",
          "grades": {
            "name": "Stubbins, James F",
            "students": 52,
            "averageGpa": 3.87,
            "aShare": 0.88,
            "firstTerm": "2022-sp",
            "lastTerm": "2026-sp",
            "difficulty": 2
          }
        }
      ]
    },
    "difficulty": 2
  },
  "PHYS 211": {
    "students": 10948,
    "averageGpa": 3.12,
    "aShare": 0.49,
    "instructors": [
      {
        "name": "Stelzer, Timothy J",
        "students": 3499,
        "averageGpa": 3.19,
        "aShare": 0.52,
        "firstTerm": "2021-sp",
        "lastTerm": "2025-sp",
        "difficulty": 7
      },
      {
        "name": "Tsokaros, Antonios",
        "students": 1524,
        "averageGpa": 3.02,
        "aShare": 0.46,
        "firstTerm": "2022-fa",
        "lastTerm": "2024-fa",
        "difficulty": 8
      },
      {
        "name": "Kuo, Eric P",
        "students": 1126,
        "averageGpa": 3.12,
        "aShare": 0.47,
        "firstTerm": "2022-sp",
        "lastTerm": "2026-sp",
        "difficulty": 8
      },
      {
        "name": "Goldschmidt, Elizabeth A",
        "students": 808,
        "averageGpa": 3.07,
        "aShare": 0.48,
        "firstTerm": "2021-fa",
        "lastTerm": "2022-sp",
        "difficulty": 8
      },
      {
        "name": "Farina, Christian",
        "students": 790,
        "averageGpa": 3.23,
        "aShare": 0.56,
        "firstTerm": "2025-fa",
        "lastTerm": "2026-sp",
        "difficulty": 7
      },
      {
        "name": "Willenbrock, Scott S",
        "students": 553,
        "averageGpa": 2.9,
        "aShare": 0.41,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 9
      },
      {
        "name": "Fernandes, Rafael M",
        "students": 552,
        "averageGpa": 3.28,
        "aShare": 0.53,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 7
      },
      {
        "name": "Kim, Sangjin",
        "students": 546,
        "averageGpa": 3.08,
        "aShare": 0.47,
        "firstTerm": "2025-sp",
        "lastTerm": "2025-sp",
        "difficulty": 8
      },
      {
        "name": "Leite Noronha, Jorge Jose",
        "students": 512,
        "averageGpa": 2.98,
        "aShare": 0.47,
        "firstTerm": "2023-fa",
        "lastTerm": "2023-fa",
        "difficulty": 8
      },
      {
        "name": "Covey, Jacob P",
        "students": 503,
        "averageGpa": 3.03,
        "aShare": 0.5,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 8
      },
      {
        "name": "Stone, Michael",
        "students": 383,
        "averageGpa": 3.1,
        "aShare": 0.55,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 7
      },
      {
        "name": "Shoaf, Curtis M",
        "students": 110,
        "averageGpa": 3.2,
        "aShare": 0.55,
        "firstTerm": "2021-wi",
        "lastTerm": "2026-su",
        "difficulty": 7
      },
      {
        "name": "Rosenblatt, Rebecca J",
        "students": 42,
        "averageGpa": 2.84,
        "aShare": 0.45,
        "firstTerm": "2021-su",
        "lastTerm": "2021-su",
        "difficulty": 9
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": []
    },
    "difficulty": 8
  },
  "PHYS 212": {
    "students": 7024,
    "averageGpa": 2.99,
    "aShare": 0.46,
    "instructors": [
      {
        "name": "Kwiat, Paul G",
        "students": 2558,
        "averageGpa": 2.99,
        "aShare": 0.46,
        "firstTerm": "2023-fa",
        "lastTerm": "2026-sp",
        "difficulty": 8
      },
      {
        "name": "Kou, Angela",
        "students": 1143,
        "averageGpa": 2.92,
        "aShare": 0.42,
        "firstTerm": "2021-fa",
        "lastTerm": "2023-sp",
        "difficulty": 9
      },
      {
        "name": "Stelzer, Timothy J",
        "students": 935,
        "averageGpa": 2.96,
        "aShare": 0.44,
        "firstTerm": "2021-fa",
        "lastTerm": "2022-sp",
        "difficulty": 9
      },
      {
        "name": "Hooberman, Benjamin",
        "students": 555,
        "averageGpa": 2.92,
        "aShare": 0.42,
        "firstTerm": "2023-fa",
        "lastTerm": "2026-sp",
        "difficulty": 9
      },
      {
        "name": "Tsokaros, Antonios",
        "students": 541,
        "averageGpa": 3.05,
        "aShare": 0.5,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-sp",
        "difficulty": 8
      },
      {
        "name": "Mahmood, Fahad",
        "students": 531,
        "averageGpa": 3.13,
        "aShare": 0.5,
        "firstTerm": "2021-sp",
        "lastTerm": "2022-fa",
        "difficulty": 8
      },
      {
        "name": "Chamberlain, Robert T",
        "students": 152,
        "averageGpa": 2.98,
        "aShare": 0.51,
        "firstTerm": "2021-su",
        "lastTerm": "2022-su",
        "difficulty": 8
      },
      {
        "name": "Vieira, Joaquin D",
        "students": 141,
        "averageGpa": 3,
        "aShare": 0.42,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 9
      },
      {
        "name": "Koptieva, Olena",
        "students": 137,
        "averageGpa": 2.93,
        "aShare": 0.43,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 9
      },
      {
        "name": "Madhavan, Vidya",
        "students": 136,
        "averageGpa": 3,
        "aShare": 0.49,
        "firstTerm": "2025-sp",
        "lastTerm": "2025-sp",
        "difficulty": 8
      },
      {
        "name": "Kahn, Yonatan F",
        "students": 94,
        "averageGpa": 3.08,
        "aShare": 0.51,
        "firstTerm": "2024-fa",
        "lastTerm": "2024-fa",
        "difficulty": 8
      },
      {
        "name": "Potter, Eric R",
        "students": 51,
        "averageGpa": 3.05,
        "aShare": 0.45,
        "firstTerm": "2025-su",
        "lastTerm": "2025-su",
        "difficulty": 9
      },
      {
        "name": "Farina, Christian",
        "students": 50,
        "averageGpa": 3.29,
        "aShare": 0.64,
        "firstTerm": "2026-su",
        "lastTerm": "2026-su",
        "difficulty": 5
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": []
    },
    "difficulty": 8
  },
  "PHYS 213": {
    "students": 6622,
    "averageGpa": 3.23,
    "aShare": 0.55,
    "instructors": [
      {
        "name": "Covey, Jacob P",
        "students": 1775,
        "averageGpa": 3.24,
        "aShare": 0.53,
        "firstTerm": "2022-fa",
        "lastTerm": "2024-sp",
        "difficulty": 7
      },
      {
        "name": "Wagner, Lucas K",
        "students": 1596,
        "averageGpa": 3.34,
        "aShare": 0.6,
        "firstTerm": "2022-sp",
        "lastTerm": "2024-fa",
        "difficulty": 6
      },
      {
        "name": "Bradlyn, Barry J",
        "students": 790,
        "averageGpa": 2.97,
        "aShare": 0.44,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-sp",
        "difficulty": 9
      },
      {
        "name": "Trickle, Tanner D",
        "students": 757,
        "averageGpa": 3.26,
        "aShare": 0.57,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 6
      },
      {
        "name": "Cohen, Offir",
        "students": 700,
        "averageGpa": 3.28,
        "aShare": 0.57,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-sp",
        "difficulty": 6
      },
      {
        "name": "Mahmood, Fahad",
        "students": 426,
        "averageGpa": 3.3,
        "aShare": 0.57,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 6
      },
      {
        "name": "Filippini, Jeffrey P",
        "students": 190,
        "averageGpa": 3.35,
        "aShare": 0.63,
        "firstTerm": "2025-sp",
        "lastTerm": "2025-sp",
        "difficulty": 6
      },
      {
        "name": "Vishveshwara, Smitha",
        "students": 159,
        "averageGpa": 2.9,
        "aShare": 0.41,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 9
      },
      {
        "name": "Hassani, Sadri D",
        "students": 129,
        "averageGpa": 3.05,
        "aShare": 0.41,
        "firstTerm": "2021-wi",
        "lastTerm": "2021-wi",
        "difficulty": 9
      },
      {
        "name": "Makins, Naomi C",
        "students": 70,
        "averageGpa": 3.08,
        "aShare": 0.44,
        "firstTerm": "2021-su",
        "lastTerm": "2021-su",
        "difficulty": 9
      },
      {
        "name": "Abboud, Nicholas K",
        "students": 30,
        "averageGpa": 3.03,
        "aShare": 0.47,
        "firstTerm": "2022-su",
        "lastTerm": "2022-su",
        "difficulty": 8
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": []
    },
    "difficulty": 7
  },
  "PHYS 214": {
    "students": 6290,
    "averageGpa": 3.3,
    "aShare": 0.57,
    "instructors": [
      {
        "name": "Covey, Jacob P",
        "students": 1693,
        "averageGpa": 3.34,
        "aShare": 0.59,
        "firstTerm": "2022-fa",
        "lastTerm": "2024-sp",
        "difficulty": 6
      },
      {
        "name": "Wagner, Lucas K",
        "students": 1340,
        "averageGpa": 3.37,
        "aShare": 0.6,
        "firstTerm": "2022-sp",
        "lastTerm": "2024-fa",
        "difficulty": 6
      },
      {
        "name": "Cohen, Offir",
        "students": 889,
        "averageGpa": 3.38,
        "aShare": 0.62,
        "firstTerm": "2025-fa",
        "lastTerm": "2026-sp",
        "difficulty": 6
      },
      {
        "name": "Bradlyn, Barry J",
        "students": 795,
        "averageGpa": 3.04,
        "aShare": 0.45,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-sp",
        "difficulty": 9
      },
      {
        "name": "Trickle, Tanner D",
        "students": 476,
        "averageGpa": 3.24,
        "aShare": 0.54,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 7
      },
      {
        "name": "Mahmood, Fahad",
        "students": 419,
        "averageGpa": 3.41,
        "aShare": 0.63,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 6
      },
      {
        "name": "Tsokaros, Antonios",
        "students": 180,
        "averageGpa": 3.52,
        "aShare": 0.69,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 4
      },
      {
        "name": "Filippini, Jeffrey P",
        "students": 174,
        "averageGpa": 3.51,
        "aShare": 0.64,
        "firstTerm": "2025-sp",
        "lastTerm": "2025-sp",
        "difficulty": 5
      },
      {
        "name": "Vishveshwara, Smitha",
        "students": 129,
        "averageGpa": 3.09,
        "aShare": 0.47,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 8
      },
      {
        "name": "Hassani, Sadri D",
        "students": 119,
        "averageGpa": 2.61,
        "aShare": 0.27,
        "firstTerm": "2021-wi",
        "lastTerm": "2021-wi",
        "difficulty": 10
      },
      {
        "name": "Makins, Naomi C",
        "students": 52,
        "averageGpa": 3.23,
        "aShare": 0.5,
        "firstTerm": "2021-su",
        "lastTerm": "2021-su",
        "difficulty": 8
      },
      {
        "name": "Abboud, Nicholas K",
        "students": 24,
        "averageGpa": 3.19,
        "aShare": 0.54,
        "firstTerm": "2022-su",
        "lastTerm": "2022-su",
        "difficulty": 7
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": []
    },
    "difficulty": 6
  },
  "PHYS 225": {
    "students": 1442,
    "averageGpa": 3.38,
    "aShare": 0.53,
    "instructors": [
      {
        "name": "Koptieva, Olena",
        "students": 732,
        "averageGpa": 3.5,
        "aShare": 0.59,
        "firstTerm": "2023-fa",
        "lastTerm": "2026-sp",
        "difficulty": 6
      },
      {
        "name": "Hooberman, Benjamin",
        "students": 345,
        "averageGpa": 3.18,
        "aShare": 0.37,
        "firstTerm": "2021-fa",
        "lastTerm": "2022-sp",
        "difficulty": 10
      },
      {
        "name": "Kahn, Yonatan F",
        "students": 246,
        "averageGpa": 3.14,
        "aShare": 0.42,
        "firstTerm": "2023-sp",
        "lastTerm": "2024-sp",
        "difficulty": 9
      },
      {
        "name": "Schulte, Elaine C",
        "students": 119,
        "averageGpa": 3.72,
        "aShare": 0.82,
        "firstTerm": "2022-fa",
        "lastTerm": "2022-fa",
        "difficulty": 2
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Koptieva, E",
          "grades": null
        }
      ]
    },
    "difficulty": 7
  },
  "PHYS 246": {
    "students": 179,
    "averageGpa": 3.83,
    "aShare": 0.89,
    "instructors": [
      {
        "name": "Wagner, Lucas K",
        "students": 83,
        "averageGpa": 3.82,
        "aShare": 0.9,
        "firstTerm": "2025-sp",
        "lastTerm": "2026-sp",
        "difficulty": 1
      },
      {
        "name": "Clark, Bryan K",
        "students": 63,
        "averageGpa": 3.85,
        "aShare": 0.89,
        "firstTerm": "2023-fa",
        "lastTerm": "2024-fa",
        "difficulty": 2
      },
      {
        "name": "Noronha-Hostler, Jacquely",
        "students": 33,
        "averageGpa": 3.79,
        "aShare": 0.88,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 2
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Noronha-Hostler, J",
          "grades": {
            "name": "Noronha-Hostler, Jacquely",
            "students": 33,
            "averageGpa": 3.79,
            "aShare": 0.88,
            "firstTerm": "2025-fa",
            "lastTerm": "2025-fa",
            "difficulty": 2
          }
        }
      ]
    },
    "difficulty": 2
  },
  "PHYS 325": {
    "students": 1104,
    "averageGpa": 3.31,
    "aShare": 0.56,
    "instructors": [
      {
        "name": "Witek, Helvi",
        "students": 481,
        "averageGpa": 3.27,
        "aShare": 0.56,
        "firstTerm": "2022-fa",
        "lastTerm": "2026-sp",
        "difficulty": 7
      },
      {
        "name": "Adshead, Peter J",
        "students": 281,
        "averageGpa": 3.15,
        "aShare": 0.42,
        "firstTerm": "2021-fa",
        "lastTerm": "2023-fa",
        "difficulty": 9
      },
      {
        "name": "Okada Da Silva, Hector",
        "students": 144,
        "averageGpa": 3.57,
        "aShare": 0.73,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 4
      },
      {
        "name": "Kuo, Eric P",
        "students": 109,
        "averageGpa": 3.39,
        "aShare": 0.59,
        "firstTerm": "2023-sp",
        "lastTerm": "2023-sp",
        "difficulty": 6
      },
      {
        "name": "Holder, Gilbert",
        "students": 89,
        "averageGpa": 3.46,
        "aShare": 0.65,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 5
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Witek, H",
          "grades": {
            "name": "Witek, Helvi",
            "students": 481,
            "averageGpa": 3.27,
            "aShare": 0.56,
            "firstTerm": "2022-fa",
            "lastTerm": "2026-sp",
            "difficulty": 7
          }
        }
      ]
    },
    "difficulty": 7
  },
  "PHYS 427": {
    "students": 526,
    "averageGpa": 3.31,
    "aShare": 0.44,
    "instructors": [
      {
        "name": "Dahmen, Karin A",
        "students": 310,
        "averageGpa": 3.29,
        "aShare": 0.45,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-sp",
        "difficulty": 9
      },
      {
        "name": "Draper, Patrick I",
        "students": 120,
        "averageGpa": 3.34,
        "aShare": 0.39,
        "firstTerm": "2024-sp",
        "lastTerm": "2025-sp",
        "difficulty": 9
      },
      {
        "name": "Shelton, Julia F",
        "students": 96,
        "averageGpa": 3.33,
        "aShare": 0.48,
        "firstTerm": "2023-fa",
        "lastTerm": "2024-fa",
        "difficulty": 8
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Dahmen, K",
          "grades": {
            "name": "Dahmen, Karin A",
            "students": 310,
            "averageGpa": 3.29,
            "aShare": 0.45,
            "firstTerm": "2021-fa",
            "lastTerm": "2026-sp",
            "difficulty": 9
          }
        }
      ]
    },
    "difficulty": 9
  },
  "PHYS 435": {
    "students": 941,
    "averageGpa": 3.33,
    "aShare": 0.52,
    "instructors": [
      {
        "name": "Eckstein, James N",
        "students": 320,
        "averageGpa": 3.63,
        "aShare": 0.7,
        "firstTerm": "2021-sp",
        "lastTerm": "2025-sp",
        "difficulty": 4
      },
      {
        "name": "Abbamonte, Peter M",
        "students": 260,
        "averageGpa": 3.17,
        "aShare": 0.43,
        "firstTerm": "2021-fa",
        "lastTerm": "2023-fa",
        "difficulty": 9
      },
      {
        "name": "Hooberman, Benjamin",
        "students": 160,
        "averageGpa": 3.29,
        "aShare": 0.46,
        "firstTerm": "2024-fa",
        "lastTerm": "2024-sp",
        "difficulty": 8
      },
      {
        "name": "Tsokaros, Antonios",
        "students": 120,
        "averageGpa": 3.16,
        "aShare": 0.45,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 9
      },
      {
        "name": "Kou, Angela",
        "students": 81,
        "averageGpa": 2.96,
        "aShare": 0.3,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 10
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Tsokaros, A",
          "grades": {
            "name": "Tsokaros, Antonios",
            "students": 120,
            "averageGpa": 3.16,
            "aShare": 0.45,
            "firstTerm": "2026-sp",
            "lastTerm": "2026-sp",
            "difficulty": 9
          }
        }
      ]
    },
    "difficulty": 7
  },
  "PHYS 446": {
    "students": 86,
    "averageGpa": 3.67,
    "aShare": 0.79,
    "instructors": [
      {
        "name": "Clark, Bryan K",
        "students": 56,
        "averageGpa": 3.78,
        "aShare": 0.84,
        "firstTerm": "2025-sp",
        "lastTerm": "2026-sp",
        "difficulty": 2
      },
      {
        "name": "Wagner, Lucas K",
        "students": 30,
        "averageGpa": 3.46,
        "aShare": 0.7,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 4
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Clark, B",
          "grades": {
            "name": "Clark, Bryan K",
            "students": 56,
            "averageGpa": 3.78,
            "aShare": 0.84,
            "firstTerm": "2025-sp",
            "lastTerm": "2026-sp",
            "difficulty": 2
          }
        }
      ]
    },
    "difficulty": 3
  },
  "PHYS 485": {
    "students": 176,
    "averageGpa": 3.1,
    "aShare": 0.46,
    "instructors": [
      {
        "name": "Vishveshwara, Smitha",
        "students": 122,
        "averageGpa": 3.09,
        "aShare": 0.44,
        "firstTerm": "2021-fa",
        "lastTerm": "2023-fa",
        "difficulty": 9
      },
      {
        "name": "Filippini, Jeffrey P",
        "students": 54,
        "averageGpa": 3.11,
        "aShare": 0.5,
        "firstTerm": "2024-fa",
        "lastTerm": "2025-fa",
        "difficulty": 8
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 8
  },
  "PHYS 486": {
    "students": 637,
    "averageGpa": 3.2,
    "aShare": 0.48,
    "instructors": [
      {
        "name": "Pfaff, Wolfgang",
        "students": 234,
        "averageGpa": 3.23,
        "aShare": 0.53,
        "firstTerm": "2023-fa",
        "lastTerm": "2025-fa",
        "difficulty": 7
      },
      {
        "name": "Shelton, Julia F",
        "students": 214,
        "averageGpa": 3.22,
        "aShare": 0.46,
        "firstTerm": "2021-sp",
        "lastTerm": "2026-sp",
        "difficulty": 8
      },
      {
        "name": "Faulkner, Thomas",
        "students": 127,
        "averageGpa": 3.22,
        "aShare": 0.43,
        "firstTerm": "2023-sp",
        "lastTerm": "2024-sp",
        "difficulty": 9
      },
      {
        "name": "Madhavan, Vidya",
        "students": 62,
        "averageGpa": 2.98,
        "aShare": 0.44,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 9
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Shelton, J",
          "grades": {
            "name": "Shelton, Julia F",
            "students": 214,
            "averageGpa": 3.22,
            "aShare": 0.46,
            "firstTerm": "2021-sp",
            "lastTerm": "2026-sp",
            "difficulty": 8
          }
        }
      ]
    },
    "difficulty": 8
  },
  "PSYC 100": {
    "students": 11352,
    "averageGpa": 3.47,
    "aShare": 0.69,
    "instructors": [
      {
        "name": "Travis, Lisa L",
        "students": 6403,
        "averageGpa": 3.59,
        "aShare": 0.75,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-sp",
        "difficulty": 3
      },
      {
        "name": "Shenouda, Christine K",
        "students": 813,
        "averageGpa": 2.82,
        "aShare": 0.33,
        "firstTerm": "2021-su",
        "lastTerm": "2026-wi",
        "difficulty": 10
      },
      {
        "name": "Ding, Huiyu",
        "students": 376,
        "averageGpa": 3.46,
        "aShare": 0.68,
        "firstTerm": "2021-fa",
        "lastTerm": "2023-sp",
        "difficulty": 4
      },
      {
        "name": "Unal, Belgin",
        "students": 335,
        "averageGpa": 3.46,
        "aShare": 0.7,
        "firstTerm": "2021-fa",
        "lastTerm": "2023-sp",
        "difficulty": 4
      },
      {
        "name": "Quan, Xiang",
        "students": 275,
        "averageGpa": 3.17,
        "aShare": 0.53,
        "firstTerm": "2021-fa",
        "lastTerm": "2023-sp",
        "difficulty": 7
      },
      {
        "name": "Lo, Yi-Pei",
        "students": 275,
        "averageGpa": 3.39,
        "aShare": 0.68,
        "firstTerm": "2021-fa",
        "lastTerm": "2022-fa",
        "difficulty": 4
      },
      {
        "name": "Hwang, Suyeon",
        "students": 244,
        "averageGpa": 3.45,
        "aShare": 0.69,
        "firstTerm": "2021-fa",
        "lastTerm": "2022-fa",
        "difficulty": 4
      },
      {
        "name": "Venerable, Walter J",
        "students": 226,
        "averageGpa": 3.64,
        "aShare": 0.78,
        "firstTerm": "2021-fa",
        "lastTerm": "2022-fa",
        "difficulty": 3
      },
      {
        "name": "Whitlock, Jonathon S",
        "students": 213,
        "averageGpa": 3.32,
        "aShare": 0.57,
        "firstTerm": "2021-sp",
        "lastTerm": "2023-sp",
        "difficulty": 6
      },
      {
        "name": "Cerna, Jonathan",
        "students": 186,
        "averageGpa": 3.34,
        "aShare": 0.58,
        "firstTerm": "2022-fa",
        "lastTerm": "2023-sp",
        "difficulty": 6
      },
      {
        "name": "Flores, Andrew Z",
        "students": 169,
        "averageGpa": 3.42,
        "aShare": 0.73,
        "firstTerm": "2021-sp",
        "lastTerm": "2022-fa",
        "difficulty": 4
      },
      {
        "name": "La, Raymond J",
        "students": 97,
        "averageGpa": 3.42,
        "aShare": 0.66,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 5
      },
      {
        "name": "Lu, Yang",
        "students": 97,
        "averageGpa": 3.53,
        "aShare": 0.72,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 4
      },
      {
        "name": "Erens, Jacqueline A",
        "students": 96,
        "averageGpa": 3.27,
        "aShare": 0.49,
        "firstTerm": "2023-sp",
        "lastTerm": "2023-sp",
        "difficulty": 8
      },
      {
        "name": "Caumiant, Eddie P",
        "students": 96,
        "averageGpa": 3.44,
        "aShare": 0.76,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 3
      },
      {
        "name": "Siler, Jessica",
        "students": 96,
        "averageGpa": 3.58,
        "aShare": 0.76,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 3
      },
      {
        "name": "Hu, Yifan",
        "students": 94,
        "averageGpa": 3.66,
        "aShare": 0.83,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 2
      },
      {
        "name": "Gardner, Jennie C",
        "students": 93,
        "averageGpa": 3.53,
        "aShare": 0.68,
        "firstTerm": "2022-fa",
        "lastTerm": "2022-fa",
        "difficulty": 4
      },
      {
        "name": "Olshan, Sarah M",
        "students": 93,
        "averageGpa": 3.46,
        "aShare": 0.74,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 4
      },
      {
        "name": "Mao, Shufan",
        "students": 92,
        "averageGpa": 3.29,
        "aShare": 0.54,
        "firstTerm": "2022-fa",
        "lastTerm": "2022-fa",
        "difficulty": 7
      },
      {
        "name": "Berson, Talia R",
        "students": 92,
        "averageGpa": 3.53,
        "aShare": 0.67,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 5
      },
      {
        "name": "Chia, Lin Khern A",
        "students": 91,
        "averageGpa": 3.34,
        "aShare": 0.64,
        "firstTerm": "2022-fa",
        "lastTerm": "2022-fa",
        "difficulty": 5
      },
      {
        "name": "Sutkus, Loretta T",
        "students": 90,
        "averageGpa": 3.43,
        "aShare": 0.64,
        "firstTerm": "2022-fa",
        "lastTerm": "2022-fa",
        "difficulty": 5
      },
      {
        "name": "Shao, Zhenan",
        "students": 90,
        "averageGpa": 3.52,
        "aShare": 0.69,
        "firstTerm": "2022-fa",
        "lastTerm": "2022-fa",
        "difficulty": 4
      },
      {
        "name": "Yuquimpo, Jonathan",
        "students": 89,
        "averageGpa": 3.48,
        "aShare": 0.65,
        "firstTerm": "2022-fa",
        "lastTerm": "2022-fa",
        "difficulty": 5
      },
      {
        "name": "Zhang, Jingfeng",
        "students": 81,
        "averageGpa": 3.21,
        "aShare": 0.6,
        "firstTerm": "2023-sp",
        "lastTerm": "2023-sp",
        "difficulty": 6
      },
      {
        "name": "Kelley, Amanda C",
        "students": 60,
        "averageGpa": 3.32,
        "aShare": 0.58,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 6
      },
      {
        "name": "Guingrich, Ashley C",
        "students": 58,
        "averageGpa": 3.17,
        "aShare": 0.69,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 4
      },
      {
        "name": "Xu, Jing",
        "students": 46,
        "averageGpa": 3.55,
        "aShare": 0.67,
        "firstTerm": "2023-sp",
        "lastTerm": "2023-sp",
        "difficulty": 5
      },
      {
        "name": "Lozano, Elizabeth B",
        "students": 46,
        "averageGpa": 3.12,
        "aShare": 0.67,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 5
      },
      {
        "name": "Perriello, Christine L",
        "students": 46,
        "averageGpa": 3.02,
        "aShare": 0.43,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 9
      },
      {
        "name": "Quasebarth, Andi L",
        "students": 45,
        "averageGpa": 2.97,
        "aShare": 0.56,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 7
      },
      {
        "name": "Saxsma, Matthew G",
        "students": 44,
        "averageGpa": 3.2,
        "aShare": 0.45,
        "firstTerm": "2023-sp",
        "lastTerm": "2023-sp",
        "difficulty": 9
      },
      {
        "name": "Srull, Thomas K",
        "students": 28,
        "averageGpa": 3.46,
        "aShare": 0.68,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 4
      },
      {
        "name": "Mueller, Riley A",
        "students": 27,
        "averageGpa": 3.52,
        "aShare": 0.56,
        "firstTerm": "2022-fa",
        "lastTerm": "2022-fa",
        "difficulty": 7
      },
      {
        "name": "Clint, Edward K",
        "students": 27,
        "averageGpa": 3.94,
        "aShare": 0.96,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 1
      },
      {
        "name": "Sanchez Hernand, Fernando",
        "students": 23,
        "averageGpa": 3.52,
        "aShare": 0.61,
        "firstTerm": "2022-fa",
        "lastTerm": "2022-fa",
        "difficulty": 6
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Sanchez Hernandez, F",
          "grades": null
        }
      ]
    },
    "difficulty": 4
  },
  "SE 100": {
    "students": 761,
    "averageGpa": 3.91,
    "aShare": 0.95,
    "instructors": [
      {
        "name": "Shamma, Jeff S",
        "students": 636,
        "averageGpa": 3.91,
        "aShare": 0.96,
        "firstTerm": "2022-fa",
        "lastTerm": "2025-fa",
        "difficulty": 1
      },
      {
        "name": "Krishnan, Girish",
        "students": 125,
        "averageGpa": 3.9,
        "aShare": 0.91,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-fa",
        "difficulty": 1
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 1
  },
  "SE 101": {
    "students": 1373,
    "averageGpa": 3.49,
    "aShare": 0.64,
    "instructors": [
      {
        "name": "Goldstein, Molly H",
        "students": 1249,
        "averageGpa": 3.5,
        "aShare": 0.64,
        "firstTerm": "2021-sp",
        "lastTerm": "2026-sp",
        "difficulty": 5
      },
      {
        "name": "Wang, Xinlei",
        "students": 124,
        "averageGpa": 3.47,
        "aShare": 0.68,
        "firstTerm": "2024-sp",
        "lastTerm": "2026-sp",
        "difficulty": 4
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Goldstein, M",
          "grades": {
            "name": "Goldstein, Molly H",
            "students": 1249,
            "averageGpa": 3.5,
            "aShare": 0.64,
            "firstTerm": "2021-sp",
            "lastTerm": "2026-sp",
            "difficulty": 5
          }
        }
      ]
    },
    "difficulty": 5
  },
  "SE 261": {
    "students": 1049,
    "averageGpa": 3.33,
    "aShare": 0.49,
    "instructors": [
      {
        "name": "Titone, Thomas A",
        "students": 374,
        "averageGpa": 3.5,
        "aShare": 0.59,
        "firstTerm": "2022-sp",
        "lastTerm": "2026-sp",
        "difficulty": 6
      },
      {
        "name": "Nagi, Rakesh",
        "students": 277,
        "averageGpa": 3.12,
        "aShare": 0.36,
        "firstTerm": "2021-fa",
        "lastTerm": "2022-fa",
        "difficulty": 10
      },
      {
        "name": "Brunetto, Michael",
        "students": 143,
        "averageGpa": 3.5,
        "aShare": 0.63,
        "firstTerm": "2023-fa",
        "lastTerm": "2023-fa",
        "difficulty": 6
      },
      {
        "name": "Khaleghi, Roshanak",
        "students": 140,
        "averageGpa": 3.4,
        "aShare": 0.55,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 7
      },
      {
        "name": "Craddock, Heidi C",
        "students": 115,
        "averageGpa": 2.95,
        "aShare": 0.2,
        "firstTerm": "2024-fa",
        "lastTerm": "2024-fa",
        "difficulty": 10
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Titone, T",
          "grades": {
            "name": "Titone, Thomas A",
            "students": 374,
            "averageGpa": 3.5,
            "aShare": 0.59,
            "firstTerm": "2022-sp",
            "lastTerm": "2026-sp",
            "difficulty": 6
          }
        }
      ]
    },
    "difficulty": 8
  },
  "SE 310": {
    "students": 420,
    "averageGpa": 3.42,
    "aShare": 0.6,
    "instructors": [
      {
        "name": "Krishnan, Girish",
        "students": 366,
        "averageGpa": 3.42,
        "aShare": 0.6,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-fa",
        "difficulty": 6
      },
      {
        "name": "Li, Yumeng",
        "students": 29,
        "averageGpa": 3.22,
        "aShare": 0.41,
        "firstTerm": "2025-sp",
        "lastTerm": "2025-sp",
        "difficulty": 9
      },
      {
        "name": "Dong, Yiwen",
        "students": 25,
        "averageGpa": 3.72,
        "aShare": 0.76,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 3
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Li, Y",
          "grades": {
            "name": "Li, Yumeng",
            "students": 29,
            "averageGpa": 3.22,
            "aShare": 0.41,
            "firstTerm": "2025-sp",
            "lastTerm": "2025-sp",
            "difficulty": 9
          }
        }
      ]
    },
    "difficulty": 6
  },
  "SE 311": {
    "students": 479,
    "averageGpa": 3.09,
    "aShare": 0.44,
    "instructors": [
      {
        "name": "Reis, Henrique M",
        "students": 385,
        "averageGpa": 2.97,
        "aShare": 0.38,
        "firstTerm": "2021-sp",
        "lastTerm": "2025-sp",
        "difficulty": 10
      },
      {
        "name": "Krishnan, Girish",
        "students": 94,
        "averageGpa": 3.57,
        "aShare": 0.7,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 4
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Krishnan, G",
          "grades": {
            "name": "Krishnan, Girish",
            "students": 94,
            "averageGpa": 3.57,
            "aShare": 0.7,
            "firstTerm": "2026-sp",
            "lastTerm": "2026-sp",
            "difficulty": 4
          }
        }
      ]
    },
    "difficulty": 9
  },
  "SE 312": {
    "students": 484,
    "averageGpa": 2.96,
    "aShare": 0.34,
    "instructors": [
      {
        "name": "Reis, Henrique M",
        "students": 388,
        "averageGpa": 2.96,
        "aShare": 0.32,
        "firstTerm": "2021-sp",
        "lastTerm": "2025-sp",
        "difficulty": 10
      },
      {
        "name": "Li, Yumeng",
        "students": 96,
        "averageGpa": 2.96,
        "aShare": 0.41,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 9
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": []
    },
    "difficulty": 10
  },
  "SE 320": {
    "students": 398,
    "averageGpa": 3.31,
    "aShare": 0.54,
    "instructors": [
      {
        "name": "Etesami, Seyed Rasoul",
        "students": 300,
        "averageGpa": 3.16,
        "aShare": 0.45,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-fa",
        "difficulty": 9
      },
      {
        "name": "Li, Yingying",
        "students": 98,
        "averageGpa": 3.77,
        "aShare": 0.83,
        "firstTerm": "2024-fa",
        "lastTerm": "2026-sp",
        "difficulty": 2
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Block, D",
          "grades": null
        },
        {
          "name": "Li, Y",
          "grades": {
            "name": "Li, Yingying",
            "students": 98,
            "averageGpa": 3.77,
            "aShare": 0.83,
            "firstTerm": "2024-fa",
            "lastTerm": "2026-sp",
            "difficulty": 2
          }
        }
      ]
    },
    "difficulty": 7
  },
  "SE 424": {
    "students": 469,
    "averageGpa": 3.22,
    "aShare": 0.39,
    "instructors": [
      {
        "name": "Shamma, Jeff S",
        "students": 213,
        "averageGpa": 3.23,
        "aShare": 0.34,
        "firstTerm": "2023-sp",
        "lastTerm": "2025-sp",
        "difficulty": 10
      },
      {
        "name": "Beck, Carolyn L",
        "students": 175,
        "averageGpa": 3.11,
        "aShare": 0.38,
        "firstTerm": "2021-sp",
        "lastTerm": "2022-sp",
        "difficulty": 10
      },
      {
        "name": "Touri, Behrouz",
        "students": 81,
        "averageGpa": 3.44,
        "aShare": 0.53,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 7
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Beck, C",
          "grades": {
            "name": "Beck, Carolyn L",
            "students": 175,
            "averageGpa": 3.11,
            "aShare": 0.38,
            "firstTerm": "2021-sp",
            "lastTerm": "2022-sp",
            "difficulty": 10
          }
        }
      ]
    },
    "difficulty": 9
  },
  "STAT 107": {
    "students": 6776,
    "averageGpa": 3.55,
    "aShare": 0.73,
    "instructors": [
      {
        "name": "Flanagan, Karle A",
        "students": 6653,
        "averageGpa": 3.56,
        "aShare": 0.74,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-sp",
        "difficulty": 4
      },
      {
        "name": "Nguyen, Ha Khanh",
        "students": 123,
        "averageGpa": 3.02,
        "aShare": 0.59,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 6
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Findley, K",
          "grades": null
        },
        {
          "name": "McPherson, L",
          "grades": null
        }
      ]
    },
    "difficulty": 4
  },
  "STAT 207": {
    "students": 2681,
    "averageGpa": 3.61,
    "aShare": 0.74,
    "instructors": [
      {
        "name": "Deeke, Julie M",
        "students": 2007,
        "averageGpa": 3.6,
        "aShare": 0.73,
        "firstTerm": "2022-sp",
        "lastTerm": "2026-sp",
        "difficulty": 4
      },
      {
        "name": "Ellison, Victoria M",
        "students": 674,
        "averageGpa": 3.64,
        "aShare": 0.77,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-sp",
        "difficulty": 3
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Clement, K",
          "grades": null
        },
        {
          "name": "Deeke, J",
          "grades": {
            "name": "Deeke, Julie M",
            "students": 2007,
            "averageGpa": 3.6,
            "aShare": 0.73,
            "firstTerm": "2022-sp",
            "lastTerm": "2026-sp",
            "difficulty": 4
          }
        }
      ]
    },
    "difficulty": 4
  },
  "STAT 400": {
    "students": 8229,
    "averageGpa": 3.43,
    "aShare": 0.65,
    "instructors": [
      {
        "name": "Yu, Albert",
        "students": 3994,
        "averageGpa": 3.45,
        "aShare": 0.66,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-sp",
        "difficulty": 5
      },
      {
        "name": "Unger, David",
        "students": 3555,
        "averageGpa": 3.46,
        "aShare": 0.66,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-su",
        "difficulty": 5
      },
      {
        "name": "Nguyen, Ha Khanh",
        "students": 268,
        "averageGpa": 3.1,
        "aShare": 0.51,
        "firstTerm": "2021-fa",
        "lastTerm": "2021-su",
        "difficulty": 8
      },
      {
        "name": "Lee, Hyoeun",
        "students": 168,
        "averageGpa": 3.3,
        "aShare": 0.61,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 6
      },
      {
        "name": "Findley, Kelly P",
        "students": 123,
        "averageGpa": 2.89,
        "aShare": 0.51,
        "firstTerm": "2022-sp",
        "lastTerm": "2022-sp",
        "difficulty": 8
      },
      {
        "name": "Stepanov, Alexey G",
        "students": 121,
        "averageGpa": 3.24,
        "aShare": 0.6,
        "firstTerm": "2021-wi",
        "lastTerm": "2022-su",
        "difficulty": 6
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Lee, H",
          "grades": {
            "name": "Lee, Hyoeun",
            "students": 168,
            "averageGpa": 3.3,
            "aShare": 0.61,
            "firstTerm": "2026-sp",
            "lastTerm": "2026-sp",
            "difficulty": 6
          }
        },
        {
          "name": "Unger, D",
          "grades": {
            "name": "Unger, David",
            "students": 3555,
            "averageGpa": 3.46,
            "aShare": 0.66,
            "firstTerm": "2021-fa",
            "lastTerm": "2026-su",
            "difficulty": 5
          }
        }
      ]
    },
    "difficulty": 5
  },
  "TAM 195": {
    "students": 222,
    "averageGpa": 3.43,
    "aShare": 0.63,
    "instructors": [
      {
        "name": "Johnson, Blake E",
        "students": 222,
        "averageGpa": 3.43,
        "aShare": 0.63,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-fa",
        "difficulty": 6
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 6
  },
  "TAM 210": {
    "students": 2285,
    "averageGpa": 3.44,
    "aShare": 0.62,
    "instructors": [
      {
        "name": "Halloran, Kellie M",
        "students": 696,
        "averageGpa": 3.63,
        "aShare": 0.75,
        "firstTerm": "2024-fa",
        "lastTerm": "2026-sp",
        "difficulty": 3
      },
      {
        "name": "Admal, Nikhil Chandra",
        "students": 604,
        "averageGpa": 3.26,
        "aShare": 0.51,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-sp",
        "difficulty": 8
      },
      {
        "name": "Juarez, Gabriel",
        "students": 446,
        "averageGpa": 3.46,
        "aShare": 0.61,
        "firstTerm": "2022-fa",
        "lastTerm": "2023-sp",
        "difficulty": 6
      },
      {
        "name": "Chang, Wayne",
        "students": 257,
        "averageGpa": 3.26,
        "aShare": 0.52,
        "firstTerm": "2021-fa",
        "lastTerm": "2022-sp",
        "difficulty": 7
      },
      {
        "name": "Krishnan, Gautham",
        "students": 147,
        "averageGpa": 3.52,
        "aShare": 0.67,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 5
      },
      {
        "name": "Golecki, Thomas F",
        "students": 135,
        "averageGpa": 3.4,
        "aShare": 0.61,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 6
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Halloran, K",
          "grades": {
            "name": "Halloran, Kellie M",
            "students": 696,
            "averageGpa": 3.63,
            "aShare": 0.75,
            "firstTerm": "2024-fa",
            "lastTerm": "2026-sp",
            "difficulty": 3
          }
        }
      ]
    },
    "difficulty": 6
  },
  "TAM 211": {
    "students": 2655,
    "averageGpa": 3.17,
    "aShare": 0.47,
    "instructors": [
      {
        "name": "Admal, Nikhil Chandra",
        "students": 799,
        "averageGpa": 3.11,
        "aShare": 0.42,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-sp",
        "difficulty": 9
      },
      {
        "name": "Halloran, Kellie M",
        "students": 727,
        "averageGpa": 3.35,
        "aShare": 0.55,
        "firstTerm": "2024-fa",
        "lastTerm": "2026-sp",
        "difficulty": 7
      },
      {
        "name": "Juarez, Gabriel",
        "students": 427,
        "averageGpa": 3.19,
        "aShare": 0.47,
        "firstTerm": "2022-fa",
        "lastTerm": "2023-sp",
        "difficulty": 8
      },
      {
        "name": "Golecki, Thomas F",
        "students": 329,
        "averageGpa": 3.32,
        "aShare": 0.56,
        "firstTerm": "2025-fa",
        "lastTerm": "2025-fa",
        "difficulty": 7
      },
      {
        "name": "Chang, Wayne",
        "students": 246,
        "averageGpa": 2.76,
        "aShare": 0.3,
        "firstTerm": "2021-fa",
        "lastTerm": "2022-sp",
        "difficulty": 10
      },
      {
        "name": "Krishnan, Gautham",
        "students": 127,
        "averageGpa": 2.87,
        "aShare": 0.32,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 10
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Halloran, K",
          "grades": {
            "name": "Halloran, Kellie M",
            "students": 727,
            "averageGpa": 3.35,
            "aShare": 0.55,
            "firstTerm": "2024-fa",
            "lastTerm": "2026-sp",
            "difficulty": 7
          }
        }
      ]
    },
    "difficulty": 8
  },
  "TAM 212": {
    "students": 4350,
    "averageGpa": 3.06,
    "aShare": 0.4,
    "instructors": [
      {
        "name": "Golecki, Thomas F",
        "students": 1435,
        "averageGpa": 3.19,
        "aShare": 0.47,
        "firstTerm": "2023-fa",
        "lastTerm": "2026-sp",
        "difficulty": 8
      },
      {
        "name": "West, Matthew",
        "students": 1343,
        "averageGpa": 2.97,
        "aShare": 0.35,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-sp",
        "difficulty": 10
      },
      {
        "name": "Ertekin, Elif",
        "students": 656,
        "averageGpa": 3.01,
        "aShare": 0.37,
        "firstTerm": "2021-sp",
        "lastTerm": "2024-sp",
        "difficulty": 10
      },
      {
        "name": "Matlack, Kathryn",
        "students": 370,
        "averageGpa": 2.88,
        "aShare": 0.32,
        "firstTerm": "2022-fa",
        "lastTerm": "2024-fa",
        "difficulty": 10
      },
      {
        "name": "Chadha, Charul",
        "students": 215,
        "averageGpa": 2.96,
        "aShare": 0.31,
        "firstTerm": "2023-sp",
        "lastTerm": "2023-sp",
        "difficulty": 10
      },
      {
        "name": "Lee, Chia-Fon",
        "students": 90,
        "averageGpa": 3.63,
        "aShare": 0.74,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 4
      },
      {
        "name": "Halloran, Kellie M",
        "students": 81,
        "averageGpa": 2.99,
        "aShare": 0.38,
        "firstTerm": "2026-su",
        "lastTerm": "2026-su",
        "difficulty": 10
      },
      {
        "name": "Chang, Wayne",
        "students": 52,
        "averageGpa": 2.81,
        "aShare": 0.37,
        "firstTerm": "2021-wi",
        "lastTerm": "2021-wi",
        "difficulty": 10
      },
      {
        "name": "Baldelomar Pint, Luis M",
        "students": 50,
        "averageGpa": 3.31,
        "aShare": 0.56,
        "firstTerm": "2025-su",
        "lastTerm": "2025-su",
        "difficulty": 7
      },
      {
        "name": "Saengow, Chaimongkol",
        "students": 35,
        "averageGpa": 3.09,
        "aShare": 0.29,
        "firstTerm": "2024-su",
        "lastTerm": "2024-su",
        "difficulty": 10
      },
      {
        "name": "Zhang, Xian",
        "students": 23,
        "averageGpa": 3.26,
        "aShare": 0.39,
        "firstTerm": "2021-su",
        "lastTerm": "2021-su",
        "difficulty": 9
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "West, M",
          "grades": {
            "name": "West, Matthew",
            "students": 1343,
            "averageGpa": 2.97,
            "aShare": 0.35,
            "firstTerm": "2021-fa",
            "lastTerm": "2025-sp",
            "difficulty": 10
          }
        },
        {
          "name": "Halloran, K",
          "grades": {
            "name": "Halloran, Kellie M",
            "students": 81,
            "averageGpa": 2.99,
            "aShare": 0.38,
            "firstTerm": "2026-su",
            "lastTerm": "2026-su",
            "difficulty": 10
          }
        }
      ]
    },
    "difficulty": 9
  },
  "TAM 251": {
    "students": 3277,
    "averageGpa": 3.1,
    "aShare": 0.44,
    "instructors": [
      {
        "name": "Faghir Hagh, Varda",
        "students": 666,
        "averageGpa": 3.34,
        "aShare": 0.54,
        "firstTerm": "2024-sp",
        "lastTerm": "2026-sp",
        "difficulty": 7
      },
      {
        "name": "Mercer, Brian S",
        "students": 608,
        "averageGpa": 2.87,
        "aShare": 0.35,
        "firstTerm": "2021-sp",
        "lastTerm": "2026-su",
        "difficulty": 10
      },
      {
        "name": "Chang, Wayne",
        "students": 531,
        "averageGpa": 2.85,
        "aShare": 0.35,
        "firstTerm": "2021-fa",
        "lastTerm": "2023-sp",
        "difficulty": 10
      },
      {
        "name": "Golecki, Thomas F",
        "students": 394,
        "averageGpa": 3.3,
        "aShare": 0.53,
        "firstTerm": "2024-fa",
        "lastTerm": "2025-fa",
        "difficulty": 7
      },
      {
        "name": "Luetkemeyer, Callan M",
        "students": 317,
        "averageGpa": 3.22,
        "aShare": 0.44,
        "firstTerm": "2024-sp",
        "lastTerm": "2025-sp",
        "difficulty": 9
      },
      {
        "name": "Rosa, Jose G",
        "students": 226,
        "averageGpa": 3.5,
        "aShare": 0.62,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 6
      },
      {
        "name": "Jetti, Yaswanth Sai",
        "students": 163,
        "averageGpa": 3.24,
        "aShare": 0.53,
        "firstTerm": "2023-fa",
        "lastTerm": "2023-fa",
        "difficulty": 7
      },
      {
        "name": "Whitman, Joshua E",
        "students": 127,
        "averageGpa": 2.75,
        "aShare": 0.31,
        "firstTerm": "2023-sp",
        "lastTerm": "2023-sp",
        "difficulty": 10
      },
      {
        "name": "Jasiuk, Iwona M",
        "students": 119,
        "averageGpa": 2.71,
        "aShare": 0.31,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 10
      },
      {
        "name": "Kim, Seok",
        "students": 48,
        "averageGpa": 3.42,
        "aShare": 0.56,
        "firstTerm": "2021-wi",
        "lastTerm": "2021-wi",
        "difficulty": 7
      },
      {
        "name": "Johnson, Blake E",
        "students": 41,
        "averageGpa": 2.45,
        "aShare": 0.29,
        "firstTerm": "2021-su",
        "lastTerm": "2021-su",
        "difficulty": 10
      },
      {
        "name": "Saengow, Chaimongkol",
        "students": 37,
        "averageGpa": 2.9,
        "aShare": 0.3,
        "firstTerm": "2024-su",
        "lastTerm": "2024-su",
        "difficulty": 10
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Jasiuk, I",
          "grades": {
            "name": "Jasiuk, Iwona M",
            "students": 119,
            "averageGpa": 2.71,
            "aShare": 0.31,
            "firstTerm": "2021-sp",
            "lastTerm": "2021-sp",
            "difficulty": 10
          }
        },
        {
          "name": "Faghir Hagh, V",
          "grades": {
            "name": "Faghir Hagh, Varda",
            "students": 666,
            "averageGpa": 3.34,
            "aShare": 0.54,
            "firstTerm": "2024-sp",
            "lastTerm": "2026-sp",
            "difficulty": 7
          }
        }
      ]
    },
    "difficulty": 9
  },
  "TAM 252": {
    "students": 154,
    "averageGpa": 3.41,
    "aShare": 0.53,
    "instructors": [
      {
        "name": "Johnson, Blake E",
        "students": 154,
        "averageGpa": 3.41,
        "aShare": 0.53,
        "firstTerm": "2022-sp",
        "lastTerm": "2026-sp",
        "difficulty": 7
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Johnson, B",
          "grades": {
            "name": "Johnson, Blake E",
            "students": 154,
            "averageGpa": 3.41,
            "aShare": 0.53,
            "firstTerm": "2022-sp",
            "lastTerm": "2026-sp",
            "difficulty": 7
          }
        }
      ]
    },
    "difficulty": 7
  },
  "TAM 335": {
    "students": 1737,
    "averageGpa": 3.14,
    "aShare": 0.46,
    "instructors": [
      {
        "name": "Tang, Ke",
        "students": 581,
        "averageGpa": 3,
        "aShare": 0.38,
        "firstTerm": "2021-fa",
        "lastTerm": "2026-sp",
        "difficulty": 10
      },
      {
        "name": "Constante Amore, Cristian",
        "students": 270,
        "averageGpa": 3.53,
        "aShare": 0.64,
        "firstTerm": "2024-fa",
        "lastTerm": "2025-sp",
        "difficulty": 5
      },
      {
        "name": "Liebenberg, Leon",
        "students": 248,
        "averageGpa": 3.29,
        "aShare": 0.55,
        "firstTerm": "2021-fa",
        "lastTerm": "2022-fa",
        "difficulty": 7
      },
      {
        "name": "Feng, Jie",
        "students": 218,
        "averageGpa": 3.02,
        "aShare": 0.36,
        "firstTerm": "2022-sp",
        "lastTerm": "2026-sp",
        "difficulty": 10
      },
      {
        "name": "Ewoldt, Randy H",
        "students": 129,
        "averageGpa": 2.84,
        "aShare": 0.26,
        "firstTerm": "2021-sp",
        "lastTerm": "2021-sp",
        "difficulty": 10
      },
      {
        "name": "Singh, Bakhshish Preet",
        "students": 113,
        "averageGpa": 2.97,
        "aShare": 0.36,
        "firstTerm": "2023-fa",
        "lastTerm": "2023-fa",
        "difficulty": 10
      },
      {
        "name": "Stephani, Kelly",
        "students": 55,
        "averageGpa": 3.52,
        "aShare": 0.73,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 4
      },
      {
        "name": "Hamid, Md Abdul",
        "students": 44,
        "averageGpa": 2.98,
        "aShare": 0.48,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 8
      },
      {
        "name": "Lee, Chia-Fon",
        "students": 32,
        "averageGpa": 3.75,
        "aShare": 0.88,
        "firstTerm": "2024-sp",
        "lastTerm": "2024-sp",
        "difficulty": 2
      },
      {
        "name": "Ramlawi, Nabil",
        "students": 24,
        "averageGpa": 3.1,
        "aShare": 0.42,
        "firstTerm": "2021-wi",
        "lastTerm": "2021-wi",
        "difficulty": 9
      },
      {
        "name": "Das, Partha Kumar",
        "students": 23,
        "averageGpa": 2.64,
        "aShare": 0.3,
        "firstTerm": "2021-su",
        "lastTerm": "2021-su",
        "difficulty": 10
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Tang, K",
          "grades": {
            "name": "Tang, Ke",
            "students": 581,
            "averageGpa": 3,
            "aShare": 0.38,
            "firstTerm": "2021-fa",
            "lastTerm": "2026-sp",
            "difficulty": 10
          }
        },
        {
          "name": "Constante Amores, R",
          "grades": null
        }
      ]
    },
    "difficulty": 8
  },
  "TAM 412": {
    "students": 243,
    "averageGpa": 2.87,
    "aShare": 0.32,
    "instructors": [
      {
        "name": "Matlack, Kathryn",
        "students": 132,
        "averageGpa": 2.83,
        "aShare": 0.32,
        "firstTerm": "2022-sp",
        "lastTerm": "2025-sp",
        "difficulty": 10
      },
      {
        "name": "Vakakis, Alexander F",
        "students": 111,
        "averageGpa": 2.91,
        "aShare": 0.32,
        "firstTerm": "2021-sp",
        "lastTerm": "2026-sp",
        "difficulty": 10
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Matlack, K",
          "grades": {
            "name": "Matlack, Kathryn",
            "students": 132,
            "averageGpa": 2.83,
            "aShare": 0.32,
            "firstTerm": "2022-sp",
            "lastTerm": "2025-sp",
            "difficulty": 10
          }
        }
      ]
    },
    "difficulty": 10
  },
  "TAM 445": {
    "students": 172,
    "averageGpa": 2.81,
    "aShare": 0.31,
    "instructors": [
      {
        "name": "Starzewski, Martin O",
        "students": 94,
        "averageGpa": 2.64,
        "aShare": 0.24,
        "firstTerm": "2021-sp",
        "lastTerm": "2025-sp",
        "difficulty": 10
      },
      {
        "name": "Luetkemeyer, Callan M",
        "students": 40,
        "averageGpa": 3.03,
        "aShare": 0.38,
        "firstTerm": "2026-sp",
        "lastTerm": "2026-sp",
        "difficulty": 10
      },
      {
        "name": "Admal, Nikhil Chandra",
        "students": 38,
        "averageGpa": 2.99,
        "aShare": 0.39,
        "firstTerm": "2022-sp",
        "lastTerm": "2022-sp",
        "difficulty": 9
      }
    ],
    "nextTerm": {
      "offered": true,
      "instructors": [
        {
          "name": "Luetkemeyer, C",
          "grades": {
            "name": "Luetkemeyer, Callan M",
            "students": 40,
            "averageGpa": 3.03,
            "aShare": 0.38,
            "firstTerm": "2026-sp",
            "lastTerm": "2026-sp",
            "difficulty": 10
          }
        }
      ]
    },
    "difficulty": 10
  },
  "TAM 470": {
    "students": 237,
    "averageGpa": 3.04,
    "aShare": 0.49,
    "instructors": [
      {
        "name": "Mercer, Brian S",
        "students": 237,
        "averageGpa": 3.04,
        "aShare": 0.49,
        "firstTerm": "2021-fa",
        "lastTerm": "2025-fa",
        "difficulty": 8
      }
    ],
    "nextTerm": {
      "offered": false,
      "instructors": []
    },
    "difficulty": 8
  }
};

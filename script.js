
"use strict";

const $ = id => document.getElementById(id);

const subjects = [
    {
        id: "math",
        name: "Mathematik",
        icon: "∑",
        color: "#635bdb",
        bg: "#eeecff",
        description: "Gleichungen, Brüche, Terme und Geometrie."
    },
    {
        id: "german",
        name: "Deutsch",
        icon: "Aa",
        color: "#c34b57",
        bg: "#ffe9ec",
        description: "Grammatik, Rechtschreibung und Zeitformen."
    },
    {
        id: "english",
        name: "Englisch",
        icon: "EN",
        color: "#2474bf",
        bg: "#e4f0ff",
        description: "Vocabulary, grammar und conditionals."
    },
    {
        id: "french",
        name: "Französisch",
        icon: "FR",
        color: "#19845d",
        bg: "#dff7eb",
        description: "Vocabulaire, Verben und Konjugationen."
    }
];

const questions = {
    math: [
        {
            q: "Löse die Gleichung: 3x + 5 = 20",
            a: ["x = 3", "x = 5", "x = 7", "x = 15"],
            correct: 1,
            exp: "Subtrahiere zuerst 5 auf beiden Seiten. Dann erhältst du 3x = 15. Teile durch 3."
        },
        {
            q: "Wie viel ist 2/3 + 1/6?",
            a: ["3/9", "1/2", "5/6", "3/6"],
            correct: 2,
            exp: "Erweitere 2/3 auf 4/6. Danach addierst du 4/6 + 1/6."
        },
        {
            q: "Vereinfache: 4x + 3x − 2x",
            a: ["9x", "5x", "7x", "5"],
            correct: 1,
            exp: "Gleichartige Terme kannst du zusammenfassen: (4 + 3 − 2)x = 5x."
        },
        {
            q: "Löse: 2(x − 3) = 10",
            a: ["x = 2", "x = 5", "x = 8", "x = 13"],
            correct: 2,
            exp: "Teile beide Seiten durch 2. Dann gilt x − 3 = 5. Addiere 3."
        },
        {
            q: "Wie gross ist die Fläche eines Dreiecks mit g = 8 cm und h = 5 cm?",
            a: ["40 cm²", "20 cm²", "13 cm²", "26 cm²"],
            correct: 1,
            exp: "Die Dreiecksfläche berechnest du mit Grundseite mal Höhe geteilt durch 2."
        },
        {
            q: "Löse: x/4 + 2 = 5",
            a: ["x = 3", "x = 7", "x = 12", "x = 20"],
            correct: 2,
            exp: "Subtrahiere 2 und multipliziere anschliessend beide Seiten mit 4."
        }
    ],
    german: [
        {
            q: "Welcher Satz steht im Passiv?",
            a: [
                "Der Spieler schiesst den Ball.",
                "Der Ball wird geschossen.",
                "Der Spieler hat getroffen.",
                "Der Spieler trainiert."
            ],
            correct: 1,
            exp: "Im Vorgangspassiv steht die Handlung im Vordergrund. Es wird mit werden und dem Partizip II gebildet."
        },
        {
            q: "Welche Zeitform hat: Ich habe gelernt?",
            a: ["Präsens", "Präteritum", "Perfekt", "Futur I"],
            correct: 2,
            exp: "Das Perfekt wird mit haben oder sein und dem Partizip II gebildet."
        },
        {
            q: "Welches Wort ist ein Adjektiv?",
            a: ["laufen", "Fussball", "schnell", "und"],
            correct: 2,
            exp: "Adjektive beschreiben Eigenschaften, beispielsweise schnell, langsam oder spannend."
        },
        {
            q: "Welche Schreibweise ist korrekt?",
            a: ["komen", "kommen", "kohmen", "kommem"],
            correct: 1,
            exp: "Nach einem kurzen betonten Vokal wird ein einzelner nachfolgender Konsonant häufig verdoppelt."
        },
        {
            q: "Welche Zeitform hat: Er spielte Fussball?",
            a: ["Perfekt", "Präsens", "Präteritum", "Futur I"],
            correct: 2,
            exp: "Spielte ist die Präteritumform von spielen."
        }
    ],
    english: [
        {
            q: "If you heat water to 100°C at normal air pressure, it ___ .",
            a: ["boil", "boils", "boiled", "boiling"],
            correct: 1,
            exp: "Zero Conditional: If + present simple, present simple. Bei it braucht das Verb ein -s."
        },
        {
            q: "If I study, I ___ the test.",
            a: ["will pass", "passing", "will passed", "passes"],
            correct: 0,
            exp: "First Conditional: If + present simple, will + infinitive."
        },
        {
            q: "You are tired. You ___ rest.",
            a: ["should", "should to", "shoulding", "are should"],
            correct: 0,
            exp: "Nach should folgt der Infinitiv ohne to."
        },
        {
            q: "Was bedeutet ankle?",
            a: ["Schulter", "Knöchel", "Daumen", "Knie"],
            correct: 1,
            exp: "Ankle bedeutet Knöchel beziehungsweise Sprunggelenk."
        },
        {
            q: "Welcher Satz ist ein negativer Imperativ?",
            a: ["You run.", "Don't run!", "Running.", "You ran."],
            correct: 1,
            exp: "Der negative Imperativ wird mit Don't + Grundform des Verbs gebildet."
        }
    ],
    french: [
        {
            q: "Wie konjugiert man mettre bei je im Présent?",
            a: ["je met", "je mets", "je mettre", "je mettons"],
            correct: 1,
            exp: "Die korrekte Konjugation lautet je mets, tu mets, il met."
        },
        {
            q: "Was ist die richtige Form von être bei nous?",
            a: ["nous êtes", "nous sont", "nous sommes", "nous suis"],
            correct: 2,
            exp: "Être: je suis, tu es, il est, nous sommes, vous êtes, ils sont."
        },
        {
            q: "Wie lautet das Passé composé von je joue?",
            a: ["j'ai joué", "je suis joué", "je jouerai", "je jouais"],
            correct: 0,
            exp: "Jouer bildet das Passé composé mit avoir und dem Partizip joué."
        },
        {
            q: "Was bedeutet aujourd'hui?",
            a: ["morgen", "gestern", "heute", "immer"],
            correct: 2,
            exp: "Aujourd'hui bedeutet heute. Demain bedeutet morgen."
        },
        {
            q: "Welcher Satz steht im Futur proche?",
            a: ["Je joue.", "J'ai joué.", "Je vais jouer.", "Je jouais."],
            correct: 2,
            exp: "Das Futur proche wird mit aller im Présent und dem Infinitiv gebildet."
        }
    ]
};

const flashcards = {
    english: [
        ["Knöchel", "ankle"],
        ["Gehirn", "brain"],
        ["Schulter", "shoulder"],
        ["Daumen", "thumb"],
        ["Sauerstoff", "oxygen"],
        ["Sich ausruhen", "to rest"],
        ["Überholen", "to overtake"],
        ["Rätsel", "puzzle"],
        ["Ausgeglichen", "balanced"],
        ["Blickkontakt", "eye contact"]
    ],
    french: [
        ["Heute", "aujourd'hui"],
        ["Morgen", "demain"],
        ["Gestern", "hier"],
        ["Spielen", "jouer"],
        ["Sein", "être"],
        ["Haben", "avoir"],
        ["Gehen", "aller"],
        ["Machen", "faire"],
        ["Legen / stellen", "mettre"],
        ["Wir sind", "nous sommes"]
    ],
    math: [
        ["Dreiecksfläche", "A = g × h ÷ 2"],
        ["Rechteckfläche", "A = Länge × Breite"],
        ["Distributivgesetz", "a(b + c) = ab + ac"],
        ["Brüche addieren", "Zuerst gleichnamig machen"],
        ["Gleichung umformen", "Auf beiden Seiten dieselbe Operation ausführen"],
        ["5x + 2x", "7x"]
    ],
    german: [
        ["Perfekt", "haben / sein + Partizip II"],
        ["Vorgangspassiv", "werden + Partizip II"],
        ["Futur I", "werden + Infinitiv"],
        ["Nomen", "Bezeichnet Dinge, Lebewesen oder Begriffe"],
        ["Adjektiv", "Beschreibt eine Eigenschaft"],
        ["Verb", "Bezeichnet eine Handlung, einen Vorgang oder Zustand"]
    ]
};

// Lokale Speicherung

function load(key, fallback) {
    try {
        const value = localStorage.getItem("swisslearn_" + key);
        return value === null ? fallback : JSON.parse(value);
    } catch {
        return fallback;
    }
}

function save(key, value) {
    try {
        localStorage.setItem("swisslearn_" + key, JSON.stringify(value));
    } catch {
        console.warn("Lokale Speicherung nicht verfügbar.");
    }
}

let xp = load("xp", 0);
let solved = load("solved", 0);
let grades = load("grades", []);
let goals = load("goals", []);
let mastered = new Set(load("mastered", []));

function addXP(amount) {
    xp += amount;
    save("xp", xp);
    updateDashboard();
}

// Navigation

function showPage(page) {
    if (!$(page) || !$(page).classList.contains("page")) return;

    document.querySelectorAll(".page").forEach(el => {
        el.classList.toggle("active", el.id === page);
    });

    document.querySelectorAll(".nav-btn[data-page]").forEach(el => {
        el.classList.toggle("active", el.dataset.page === page);
    });

    window.scrollTo(0, 0);
}

document.querySelectorAll("[data-page]").forEach(button => {
    button.addEventListener("click", () => showPage(button.dataset.page));
});

// Dashboard

function average() {
    if (!grades.length) return null;

    const total = grades.reduce((sum, g) => sum + g.value * g.weight, 0);
    const weights = grades.reduce((sum, g) => sum + g.weight, 0);

    return weights ? total / weights : null;
}

function updateDashboard() {
    $("header-xp").textContent = xp;
    $("stat-xp").textContent = xp;
    $("stat-solved").textContent = solved;
    $("stat-level").textContent = Math.floor(xp / 100) + 1;

    const avg = average();
    $("stat-grade").textContent = avg === null ? "–" : avg.toFixed(2);
    $("grade-average").textContent = avg === null ? "–" : avg.toFixed(2);

    const progress = xp % 100;
    $("progress-bar").style.width = progress + "%";
    $("progress-label").textContent =
        progress + " von 100 XP bis zum nächsten Level";
}

function renderSubjects(container) {
    container.replaceChildren();

    subjects.forEach(subject => {
        const button = document.createElement("button");
        button.className = "subject";

        button.innerHTML = `
            <span class="subject-icon"
                style="color:${subject.color};background:${subject.bg}">
                ${subject.icon}
            </span>
            <h3>${subject.name}</h3>
            <p>${subject.description}</p>
            <span class="subject-link">Jetzt üben →</span>
        `;

        button.addEventListener("click", () => {
            $("quiz-subject").value = subject.id;
            startQuiz();
            showPage("quiz");
        });

        container.appendChild(button);
    });
}

// Quiz

let questionIndex = 0;
let quizScore = 0;
let answered = false;

function startQuiz() {
    questionIndex = 0;
    quizScore = 0;
    renderQuestion();
}

function renderQuestion() {
    const subject = $("quiz-subject").value;
    const list = questions[subject];
    const q = list[questionIndex];

    answered = false;
    $("feedback").textContent = "";
    $("next-question").hidden = true;
    $("answers").replaceChildren();

    $("question-number").textContent =
        `Aufgabe ${questionIndex + 1} von ${list.length}`;

    $("quiz-score").textContent = `${quizScore} richtig`;
    $("question").textContent = q.q;

    q.a.forEach((answer, index) => {
        const button = document.createElement("button");
        button.className = "answer";
        button.textContent = answer;

        button.addEventListener("click", () => {
            checkAnswer(index);
        });

        $("answers").appendChild(button);
    });
}

function checkAnswer(index) {
    if (answered) return;
    answered = true;

    const subject = $("quiz-subject").value;
    const q = questions[subject][questionIndex];
    const buttons = $("answers").querySelectorAll("button");

    buttons.forEach((button, i) => {
        button.disabled = true;

        if (i === q.correct) {
            button.classList.add("correct");
        }

        if (i === index && i !== q.correct) {
            button.classList.add("wrong");
        }
    });

    if (index === q.correct) {
        quizScore++;

        const key = subject + "_" + questionIndex;

        if (!mastered.has(key)) {
            mastered.add(key);
            save("mastered", [...mastered]);
            solved++;
            save("solved", solved);
            addXP(10);

            $("feedback").textContent =
                "Richtig! +10 XP. " + q.exp;
        } else {
            $("feedback").textContent =
                "Richtig! " + q.exp;
        }

    } else {
        $("feedback").textContent =
            "Noch nicht ganz. Erklärung: " + q.exp;
    }

    $("quiz-score").textContent = `${quizScore} richtig`;

    $("next-question").textContent =
        questionIndex === questions[subject].length - 1
            ? "Ergebnis ansehen →"
            : "Nächste Aufgabe →";

    $("next-question").hidden = false;
}

$("next-question").addEventListener("click", () => {
    const list = questions[$("quiz-subject").value];

    if (questionIndex + 1 < list.length) {
        questionIndex++;
        renderQuestion();
    } else {
        $("question").textContent = "Übung abgeschlossen!";
        $("answers").replaceChildren();
        $("question-number").textContent = "Ergebnis";
        $("feedback").textContent =
            `Du hast ${quizScore} von ${list.length} Aufgaben richtig gelöst.`;

        const retry = document.createElement("button");
        retry.className = "primary";
        retry.textContent = "Noch einmal üben";
        retry.addEventListener("click", startQuiz);

        $("answers").appendChild(retry);
        $("next-question").hidden = true;
    }
});

$("quiz-subject").addEventListener("change", startQuiz);

// Karteikarten

let cardIndex = 0;
let flipped = false;

function renderCard() {
    const list = flashcards[$("card-subject").value];

    $("card-text").textContent =
        list[cardIndex][flipped ? 1 : 0];

    $("card-side").textContent =
        flipped ? "RÜCKSEITE" : "VORDERSEITE";

    $("card-counter").textContent =
        `${cardIndex + 1} / ${list.length}`;
}

$("flashcard").addEventListener("click", () => {
    flipped = !flipped;
    renderCard();
});

$("next-card").addEventListener("click", () => {
    const list = flashcards[$("card-subject").value];
    cardIndex = (cardIndex + 1) % list.length;
    flipped = false;
    renderCard();
});

$("prev-card").addEventListener("click", () => {
    const list = flashcards[$("card-subject").value];
    cardIndex = (cardIndex - 1 + list.length) % list.length;
    flipped = false;
    renderCard();
});

$("card-subject").addEventListener("change", () => {
    cardIndex = 0;
    flipped = false;
    renderCard();
});

// Notenrechner

$("grade-form").addEventListener("submit", event => {
    event.preventDefault();

    const subject = $("grade-subject").value.trim();
    const value = Number($("grade-value").value);
    const weight = Number($("grade-weight").value);

    if (!subject || !Number.isFinite(value) ||
        value < 1 || value > 6 ||
        !Number.isFinite(weight) || weight <= 0) {
        return;
    }

    grades.push({ subject, value, weight });

    save("grades", grades);
    $("grade-form").reset();
    $("grade-weight").value = 1;

    renderGrades();
});

function renderGrades() {
    const container = $("grade-list");
    container.replaceChildren();

    grades.forEach((grade, index) => {
        const row = document.createElement("div");
        row.className = "item-row";

        const name = document.createElement("span");
        name.className = "grow";
        name.textContent = grade.subject;

        const value = document.createElement("strong");
        value.textContent = grade.value.toFixed(1);

        const weight = document.createElement("small");
        weight.textContent = "×" + grade.weight;

        const remove = document.createElement("button");
        remove.className = "delete";
        remove.textContent = "Löschen";

        remove.addEventListener("click", () => {
            grades.splice(index, 1);
            save("grades", grades);
            renderGrades();
        });

        row.append(name, value, weight, remove);
        container.appendChild(row);
    });

    updateDashboard();
}

// Lernziele

$("goal-form").addEventListener("submit", event => {
    event.preventDefault();

    const text = $("goal-input").value.trim();
    if (!text) return;

    goals.push({ text, done: false });
    save("goals", goals);

    $("goal-input").value = "";
    renderGoals();
});

function renderGoals() {
    const container = $("goal-list");
    container.replaceChildren();

    goals.forEach((goal, index) => {
        const row = document.createElement("div");
        row.className = "item-row";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = goal.done;
        checkbox.setAttribute("aria-label", goal.text);

        const label = document.createElement("span");
        label.className = goal.done ? "grow completed" : "grow";
        label.textContent = goal.text;

        checkbox.addEventListener("change", () => {
            goal.done = checkbox.checked;
            save("goals", goals);
            renderGoals();
        });

        const remove = document.createElement("button");
        remove.className = "delete";
        remove.textContent = "Löschen";

        remove.addEventListener("click", () => {
            goals.splice(index, 1);
            save("goals", goals);
            renderGoals();
        });

        row.append(checkbox, label, remove);
        container.appendChild(row);
    });
}

// Dark Mode

function applyTheme(dark) {
    document.body.classList.toggle("dark", dark);
    $("theme-toggle").textContent =
        dark ? "☀ Light Mode" : "◐ Dark Mode";
}

applyTheme(load("dark", false));

$("theme-toggle").addEventListener("click", () => {
    const dark = !document.body.classList.contains("dark");
    applyTheme(dark);
    save("dark", dark);
});

// Start

renderSubjects($("dashboard-subjects"));
renderSubjects($("all-subjects"));
renderGrades();
renderGoals();
renderCard();
startQuiz();
updateDashboard();


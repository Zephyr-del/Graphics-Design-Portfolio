
// ========================================
// SLIDE NAVIGATION
// ========================================

const slides = document.querySelectorAll(".slide");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const slideCounter = document.getElementById("slideCounter");
const topCounter = document.getElementById("topCounter");
const progressFill = document.getElementById("progressFill");

let currentSlide = 0;

function showSlide(index) {
    if (index < 0 || index >= slides.length) return;

    slides.forEach((slide, i) => {
        slide.classList.toggle("active", i === index);
    });

    currentSlide = index;

    const displayNumber = String(index + 1).padStart(2, "0");
    const totalNumber = String(slides.length).padStart(2, "0");

    slideCounter.textContent = `${displayNumber} / ${totalNumber}`;
    topCounter.textContent = `${displayNumber} / ${totalNumber}`;

    progressFill.style.width =
        `${((index + 1) / slides.length) * 100}%`;

    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === slides.length - 1;

    nextBtn.textContent =
        index === slides.length - 1 ? "FINISHED" : "NEXT →";
}

prevBtn.addEventListener("click", () => {
    showSlide(currentSlide - 1);
});

nextBtn.addEventListener("click", () => {
    showSlide(currentSlide + 1);
});

document.querySelectorAll("[data-next]").forEach(button => {
    button.addEventListener("click", () => {
        showSlide(currentSlide + 1);
    });
});

// Keyboard navigation
document.addEventListener("keydown", event => {
    const tag = document.activeElement.tagName;

    if (["INPUT", "TEXTAREA", "SELECT"].includes(tag)) return;

    if (event.key === "ArrowRight") {
        showSlide(currentSlide + 1);
    }

    if (event.key === "ArrowLeft") {
        showSlide(currentSlide - 1);
    }
});

showSlide(0);


// ========================================
// FULLSCREEN MODE
// ========================================

const fullscreenBtn = document.getElementById("fullscreenBtn");

fullscreenBtn.addEventListener("click", async () => {
    try {
        if (!document.fullscreenElement) {
            await document.documentElement.requestFullscreen();
            fullscreenBtn.textContent = "✕ EXIT FULLSCREEN";
        } else {
            await document.exitFullscreen();
            fullscreenBtn.textContent = "⛶ FULLSCREEN";
        }
    } catch (error) {
        console.error("Fullscreen mode is unavailable:", error);
    }
});

document.addEventListener("fullscreenchange", () => {
    if (!document.fullscreenElement) {
        fullscreenBtn.textContent = "⛶ FULLSCREEN";
    }
});


// ========================================
// DESIGN PRINCIPLES INTERACTION
// ========================================

const principles = {
    balance: {
        title: "Balance",
        description:
            "Distributes visual weight across a composition so that the design feels stable and organised.",
        art: `
            <div class="balance-shape one"></div>
            <div class="balance-shape two"></div>
            <div class="balance-shape three"></div>
        `
    },

    contrast: {
        title: "Contrast",
        description:
            "Uses differences in colour, size, shape or weight to make important elements stand out.",
        art: `
            <div style="width:85px;height:85px;background:#171717;border-radius:50%;"></div>
            <div style="width:115px;height:115px;background:#f6d65d;margin-left:-20px;border:3px solid white;"></div>
        `
    },

    hierarchy: {
        title: "Visual hierarchy",
        description:
            "Organises information by importance, guiding the viewer's attention from the most important detail to supporting information.",
        art: `
            <div style="width:70%;font-weight:800;font-size:35px;line-height:1.1;">
                BIG IDEA
                <div style="height:5px;width:75%;background:#f36b8d;margin:10px 0;"></div>
                <div style="font-size:15px;font-weight:500;">Supporting information</div>
                <div style="font-size:10px;margin-top:8px;">Additional details and content</div>
            </div>
        `
    },

    alignment: {
        title: "Alignment",
        description:
            "Positions elements in a consistent way, creating order, structure and a more professional appearance.",
        art: `
            <div style="width:70%;display:flex;flex-direction:column;gap:12px;">
                <div style="width:100%;height:18px;background:#5578e8;"></div>
                <div style="width:75%;height:10px;background:#171717;"></div>
                <div style="width:85%;height:10px;background:#171717;"></div>
                <div style="width:45%;height:25px;background:#f36b8d;"></div>
            </div>
        `
    },

    repetition: {
        title: "Repetition",
        description:
            "Repeats colours, shapes, fonts or other design features to create consistency and strengthen a visual identity.",
        art: `
            <div style="display:flex;gap:12px;flex-wrap:wrap;width:180px;justify-content:center;">
                <div style="width:50px;height:50px;border-radius:50%;background:#f36b8d;"></div>
                <div style="width:50px;height:50px;border-radius:50%;background:#f36b8d;"></div>
                <div style="width:50px;height:50px;border-radius:50%;background:#f36b8d;"></div>
                <div style="width:50px;height:50px;border-radius:50%;background:#f36b8d;"></div>
                <div style="width:50px;height:50px;border-radius:50%;background:#f36b8d;"></div>
                <div style="width:50px;height:50px;border-radius:50%;background:#f36b8d;"></div>
            </div>
        `
    }
};

const principleButtons = document.querySelectorAll(".principle-btn");
const principleTitle = document.getElementById("principleTitle");
const principleDescription = document.getElementById("principleDescription");
const principleArt = document.getElementById("principleArt");

principleButtons.forEach(button => {
    button.addEventListener("click", () => {
        const selected = principles[button.dataset.principle];

        principleButtons.forEach(item => {
            item.classList.remove("selected");
        });

        button.classList.add("selected");

        principleTitle.textContent = selected.title;
        principleDescription.textContent = selected.description;
        principleArt.innerHTML = selected.art;
    });
});


// ========================================
// COLOUR THEORY ACTIVITY
// ========================================

const colourInformation = {
    red: {
        name: "RED — ENERGY & PASSION",
        description:
            "Red can communicate excitement, urgency, passion and strength. It is often used in promotions, entertainment and designs that need to attract attention."
    },

    blue: {
        name: "BLUE — TRUST & CONFIDENCE",
        description:
            "Blue is often associated with trust, stability and professionalism. It is commonly used in corporate branding, technology and financial services."
    },

    yellow: {
        name: "YELLOW — OPTIMISM & HAPPINESS",
        description:
            "Yellow can suggest happiness, creativity and energy. It is useful for creating cheerful designs and drawing attention to important details."
    },

    green: {
        name: "GREEN — NATURE & GROWTH",
        description:
            "Green is commonly associated with nature, health, growth and sustainability. It is often used in environmental and wellness branding."
    },

    purple: {
        name: "PURPLE — CREATIVITY & LUXURY",
        description:
            "Purple can communicate imagination, individuality and luxury. It is often used in creative, beauty and premium product branding."
    }
};

const colourChoices = document.querySelectorAll(".colour-choice");
const colourName = document.getElementById("colourName");
const colourDescription = document.getElementById("colourDescription");
const colourResult = document.getElementById("colourResult");

colourChoices.forEach(button => {
    button.addEventListener("click", () => {
        const selected = colourInformation[button.dataset.colour];

        colourName.textContent = selected.name;
        colourDescription.textContent = selected.description;

        const colours = {
            red: "#e96b78",
            blue: "#6686dc",
            yellow: "#e5bd40",
            green: "#79a96c",
            purple: "#9874bf"
        };

        colourResult.style.borderLeftColor =
            colours[button.dataset.colour];

        colourChoices.forEach(item => {
            item.style.outline = "none";
        });

        button.style.outline = "2px solid #171717";
    });
});


// ========================================
// TYPOGRAPHY INTERACTION
// ========================================

const typeResult = document.getElementById("typeResult");

document.querySelectorAll(".type-reveal").forEach(button => {
    button.addEventListener("click", () => {
        if (button.dataset.type === "serif") {
            typeResult.textContent =
                "SERIF EXAMPLE: A traditional editorial magazine can use a serif headline to create elegance, personality and a sense of sophistication.";
        } else {
            typeResult.textContent =
                "SANS-SERIF EXAMPLE: A modern technology website can use a sans-serif typeface to create a clean, simple and easy-to-read interface.";
        }
    });
});


// ========================================
// KNOWLEDGE QUIZ
// ========================================

const questions = [
    {
        question: "Which image format is best suited for a logo that needs to be resized?",
        options: ["JPG", "SVG", "GIF", "BMP"],
        answer: 1,
        explanation:
            "Correct! SVG is a vector format, so it can be resized without losing image quality."
    },
    {
        question: "Which design principle helps important information stand out?",
        options: ["Contrast", "Repetition", "Texture", "Cropping"],
        answer: 0,
        explanation:
            "Correct! Contrast creates visible differences that help important elements attract attention."
    },
    {
        question: "Which colour mode is primarily used for professional printing?",
        options: ["RGB", "HSL", "CMYK", "HEX"],
        answer: 2,
        explanation:
            "Correct! CMYK uses cyan, magenta, yellow and black for colour printing."
    },
    {
        question: "What is typography?",
        options: [
            "The arrangement and styling of text",
            "The process of editing photographs",
            "The use of mathematical shapes",
            "The selection of image resolution"
        ],
        answer: 0,
        explanation:
            "Correct! Typography concerns the arrangement and appearance of text."
    },
    {
        question: "What is the main purpose of graphic design?",
        options: [
            "To make everything colourful",
            "To fill empty spaces",
            "To use as many fonts as possible",
            "To communicate ideas visually"
        ],
        answer: 3,
        explanation:
            "Correct! Graphic design uses visual elements to communicate messages and ideas effectively."
    }
];

let questionIndex = 0;
let score = 0;
let answered = false;

const quizQuestion = document.getElementById("quizQuestion");
const quizOptions = document.getElementById("quizOptions");
const questionNumber = document.getElementById("questionNumber");
const quizScore = document.getElementById("quizScore");
const quizFeedback = document.getElementById("quizFeedback");
const quizNext = document.getElementById("quizNext");
const quizContainer = document.getElementById("quizContainer");
const quizComplete = document.getElementById("quizComplete");

function loadQuestion() {
    const question = questions[questionIndex];

    answered = false;

    questionNumber.textContent =
        `QUESTION ${String(questionIndex + 1).padStart(2, "0")} / ${String(questions.length).padStart(2, "0")}`;

    quizScore.textContent = `SCORE: ${score}`;
    quizQuestion.textContent = question.question;
    quizFeedback.textContent = "SELECT AN ANSWER TO CONTINUE.";
    quizNext.disabled = true;

    quizNext.textContent =
        questionIndex === questions.length - 1
            ? "VIEW MY RESULTS →"
            : "NEXT QUESTION →";

    quizOptions.innerHTML = "";

    question.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.className = "quiz-option";
        button.textContent = `${String.fromCharCode(65 + index)}. ${option}`;

        button.addEventListener("click", () => {
            selectAnswer(index);
        });

        quizOptions.appendChild(button);
    });
}

function selectAnswer(selectedIndex) {
    if (answered) return;

    answered = true;

    const question = questions[questionIndex];
    const buttons = quizOptions.querySelectorAll(".quiz-option");

    buttons.forEach((button, index) => {
        button.disabled = true;

        if (index === question.answer) {
            button.classList.add("correct");
        }

        if (index === selectedIndex && selectedIndex !== question.answer) {
            button.classList.add("incorrect");
        }
    });

    if (selectedIndex === question.answer) {
        score++;
        quizFeedback.textContent = question.explanation;
    } else {
        quizFeedback.textContent =
            `Not quite. ${question.explanation}`;
    }

    quizScore.textContent = `SCORE: ${score}`;
    quizNext.disabled = false;
}

function showQuizResults() {
    quizContainer.hidden = true;
    quizComplete.hidden = false;

    const percentage = Math.round((score / questions.length) * 100);

    document.getElementById("finalScore").textContent =
        `${score}/${questions.length}`;

    let message;
    let description;

    if (percentage === 100) {
        message = "Outstanding work!";
        description = "You've mastered all five questions. Excellent understanding of graphic design!";
    } else if (percentage >= 60) {
        message = "Great effort!";
        description = "You have a good understanding of graphic design fundamentals. Keep developing your skills!";
    } else {
        message = "Keep creating!";
        description = "Every designer learns through practice. Review the presentation and try again!";
    }

    document.getElementById("finalMessage").textContent = message;
    document.getElementById("finalDescription").textContent = description;
}

quizNext.addEventListener("click", () => {
    if (!answered) return;

    if (questionIndex < questions.length - 1) {
        questionIndex++;
        loadQuestion();
    } else {
        showQuizResults();
    }
});

document.getElementById("restartQuiz").addEventListener("click", () => {
    questionIndex = 0;
    score = 0;

    quizComplete.hidden = true;
    quizContainer.hidden = false;

    loadQuestion();
});

loadQuestion();


// ========================================
// IT LEARNING HUB - LESSON CONTENT
// ========================================

const lessons = {
    basic: {
        title: "Basic IT Skills",
        introduction: `
            <p>Basic IT skills are essential abilities used to operate
            computers and digital devices effectively.</p>
        `,
        topics: [
            {
                heading: "1. Computer Fundamentals",
                text: "A computer is an electronic device that receives, processes, stores, and produces information."
            },
            {
                heading: "2. Digital Tools",
                text: "Digital tools are applications and software used to complete tasks. Examples include word processors, spreadsheets, and presentation software."
            },
            {
                heading: "3. File Management",
                text: "File management involves creating, organizing, naming, saving, and locating digital files and folders."
            }
        ],
        example: "A student uses a word processor to create a research paper, saves it in a folder, and organizes related documents."
    },

    literacy: {
        title: "Digital Literacy",
        introduction: `
            <p>Digital literacy is the ability to find, evaluate,
            understand, and use information through digital technologies.</p>
        `,
        topics: [
            {
                heading: "1. Evaluating Sources",
                text: "Check the author, publication date, evidence, and purpose of an online source."
            },
            {
                heading: "2. Identifying Reliable Information",
                text: "Use trustworthy websites and compare information with other credible sources."
            },
            {
                heading: "3. Responsible Digital Use",
                text: "Respect copyright, protect personal information, and use digital content responsibly."
            }
        ],
        example: "Before using an online article in a research paper, a student checks its author, date, and supporting evidence."
    },

    research: {
        title: "Research Tools",
        introduction: `
            <p>Research tools help students search for information,
            organize data, analyze results, and prepare research outputs.</p>
        `,
        topics: [
            {
                heading: "1. Search Engines",
                text: "Search engines help users locate information online through keywords and search queries."
            },
            {
                heading: "2. Academic Databases",
                text: "Academic databases provide access to scholarly articles, journals, and research materials."
            },
            {
                heading: "3. Reference Management",
                text: "Reference management tools help organize sources and prepare citations."
            },
            {
                heading: "4. Spreadsheet Applications",
                text: "Spreadsheets help organize, calculate, and analyze numerical data."
            },
            {
                heading: "5. Presentation Tools",
                text: "Presentation applications help communicate research findings through slides and visual materials."
            }
        ],
        example: "A student uses a search engine to find sources, a spreadsheet to organize survey results, and presentation software to report findings."
    },

    problem: {
        title: "Problem-Solving Skills",
        introduction: `
            <p>Problem-solving is the process of identifying a problem,
            planning a solution, carrying out the plan, and checking the result.</p>
        `,
        topics: [
            {
                heading: "1. Understanding the Problem",
                text: "Identify what the problem is asking and determine the available information."
            },
            {
                heading: "2. Devising a Plan",
                text: "Choose an appropriate method or strategy to solve the problem."
            },
            {
                heading: "3. Carrying Out the Plan",
                text: "Apply the chosen strategy step by step."
            },
            {
                heading: "4. Verifying the Solution",
                text: "Review the result and check whether the solution answers the original problem."
            }
        ],
        example: "When a computer program produces an error, a student identifies the issue, plans a solution, applies the correction, and tests the program."
    }
};


// ========================================
// QUIZ QUESTIONS
// ========================================

const quizBank = {
    basic: [
        {
            question: "What is the main function of a computer?",
            options: [
                "To receive, process, store, and produce information",
                "To display pictures only",
                "To connect to electricity only"
            ],
            answer: 0,
            explanation: "A computer receives, processes, stores, and produces information."
        },
        {
            question: "Which is an example of a digital tool?",
            options: ["Notebook", "Word processor", "Pencil"],
            answer: 1,
            explanation: "A word processor is software used to create and edit documents."
        },
        {
            question: "What is file management?",
            options: [
                "Deleting all documents",
                "Turning off a computer",
                "Organizing and managing digital files"
            ],
            answer: 2,
            explanation: "File management involves organizing, naming, saving, and locating files."
        }
    ],

    literacy: [
        {
            question: "What should you check when evaluating an online source?",
            options: [
                "Author and publication date",
                "Website color only",
                "Number of pictures only"
            ],
            answer: 0,
            explanation: "The author and publication date help evaluate the credibility and relevance of information."
        },
        {
            question: "How can you verify online information?",
            options: [
                "Believe everything immediately",
                "Compare it with other credible sources",
                "Ignore the evidence"
            ],
            answer: 1,
            explanation: "Cross-checking information with credible sources helps verify its accuracy."
        },
        {
            question: "Which is responsible digital behavior?",
            options: [
                "Copying without giving credit",
                "Sharing private information publicly",
                "Respecting copyright and protecting personal information"
            ],
            answer: 2,
            explanation: "Responsible digital use includes respecting copyright and protecting personal information."
        }
    ],

    research: [
        {
            question: "What is the purpose of a search engine?",
            options: [
                "To locate information online",
                "To repair computer hardware",
                "To create electricity"
            ],
            answer: 0,
            explanation: "Search engines help users find information through keywords and search queries."
        },
        {
            question: "Which tool is useful for organizing numerical data?",
            options: [
                "Paint application",
                "Spreadsheet application",
                "Music player"
            ],
            answer: 1,
            explanation: "Spreadsheet applications help organize, calculate, and analyze numerical data."
        },
        {
            question: "What is the purpose of reference management tools?",
            options: [
                "To play videos",
                "To edit photographs",
                "To organize sources and prepare citations"
            ],
            answer: 2,
            explanation: "Reference management tools help organize research sources and citations."
        }
    ],

    problem: [
        {
            question: "What is the first stage of problem-solving?",
            options: [
                "Verifying the solution",
                "Understanding the problem",
                "Carrying out the plan"
            ],
            answer: 1,
            explanation: "The first stage is understanding the problem and identifying the available information."
        },
        {
            question: "What happens during devising a plan?",
            options: [
                "Choosing a strategy to solve the problem",
                "Ignoring the problem",
                "Checking the final answer"
            ],
            answer: 0,
            explanation: "Devising a plan means selecting an appropriate method or strategy."
        },
        {
            question: "Why is verifying the solution important?",
            options: [
                "To make the task longer",
                "To avoid checking the result",
                "To determine whether the solution is correct"
            ],
            answer: 2,
            explanation: "Verifying checks whether the solution answers the original problem."
        }
    ]
};


// ========================================
// DISPLAY LESSON
// ========================================

function startLesson(topic) {
    const lesson = lessons[topic];

    if (!lesson) return;

    let content = `
        <div class="lesson-content">
            <h2>${lesson.title}</h2>
            ${lesson.introduction}
            <h3>Lesson Topics</h3>
    `;

    lesson.topics.forEach(item => {
        content += `
            <div class="lesson-box">
                <h3>${item.heading}</h3>
                <p>${item.text}</p>
            </div>
        `;
    });

    content += `
        <div class="practice-box">
            <h3>Example / Practice Activity</h3>
            <p>${lesson.example}</p>
        </div>
    `;

    content += renderQuiz(topic);
    content += `</div>`;

    document.getElementById("lessonContent").innerHTML = content;

    document.querySelector(".dashboard").hidden = true;
    document.getElementById("lessonPage").hidden = false;

    window.scrollTo(0, 0);
}


// ========================================
// CLOSE LESSON
// ========================================

function closeLesson() {
    document.getElementById("lessonPage").hidden = true;
    document.querySelector(".dashboard").hidden = false;

    updateProgress();

    window.scrollTo(0, 0);
}


// ========================================
// DISPLAY QUIZ
// ========================================

function renderQuiz(topic) {
    const questions = quizBank[topic];

    let quizHTML = `
        <div class="quiz-section">
            <h2>Knowledge Check</h2>
            <p>Answer all questions before submitting your quiz.</p>

            <form id="quizForm">
    `;

    questions.forEach((question, index) => {
        quizHTML += `
            <div class="quiz-question">
                <p>${index + 1}. ${question.question}</p>
        `;

        question.options.forEach((option, optionIndex) => {
            quizHTML += `
                <label class="quiz-option">
                    <input
                        type="radio"
                        name="question-${index}"
                        value="${optionIndex}"
                    >
                    ${option}
                </label>
            `;
        });

        quizHTML += `</div>`;
    });

    quizHTML += `
                <button type="button" onclick="submitQuiz('${topic}')">
                    Submit Quiz
                </button>
            </form>

            <div id="quizFeedback"></div>
        </div>
    `;

    return quizHTML;
}


// ========================================
// CHECK QUIZ ANSWERS
// ========================================

function submitQuiz(topic) {
    const questions = quizBank[topic];
    const feedback = document.getElementById("quizFeedback");

    let score = 0;
    let unanswered = false;
    let feedbackHTML = "";

    questions.forEach((question, index) => {
        const selected = document.querySelector(
            `input[name="question-${index}"]:checked`
        );

        if (!selected) {
            unanswered = true;
        }
    });

    if (unanswered) {
        feedback.innerHTML = `
            <div class="quiz-feedback">
                <p class="wrong-answer">
                    Please answer all questions before submitting.
                </p>
            </div>
        `;
        return;
    }

    questions.forEach((question, index) => {
        const selected = document.querySelector(
            `input[name="question-${index}"]:checked`
        );

        const selectedAnswer = Number(selected.value);
        const isCorrect = selectedAnswer === question.answer;

        if (isCorrect) {
            score++;
        }

        feedbackHTML += `
            <div class="quiz-feedback">
                <p class="${isCorrect ? "correct-answer" : "wrong-answer"}">
                    Question ${index + 1}: ${isCorrect ? "Correct!" : "Incorrect."}
                </p>

                <p>Correct answer: ${question.options[question.answer]}</p>
                <p>${question.explanation}</p>
            </div>
        `;
    });

    const percentage = Math.round(
        (score / questions.length) * 100
    );

    feedback.innerHTML = `
        <div class="quiz-result">
            <h3>Quiz Result</h3>
            <p>Score: ${score} / ${questions.length}</p>
            <p>Percentage: ${percentage}%</p>
        </div>
        ${feedbackHTML}
    `;

    document.querySelectorAll(
        '#quizForm input, #quizForm button'
    ).forEach(element => {
        element.disabled = true;
    });

    saveQuizAttempt(topic, score, questions.length, percentage);
}


// ========================================
// SAVE QUIZ HISTORY
// ========================================

function saveQuizAttempt(topic, score, total, percentage) {
    let history = JSON.parse(
        localStorage.getItem("quizHistory") || "[]"
    );

    history.push({
        lesson: lessons[topic].title,
        topic: topic,
        score: score,
        total: total,
        percentage: percentage,
        date: new Date().toLocaleString()
    });

    localStorage.setItem(
        "quizHistory",
        JSON.stringify(history)
    );

    updateProgress();
}


// ========================================
// STUDENT PROGRESS TRACKER
// ========================================

function updateProgress() {
    const history = JSON.parse(
        localStorage.getItem("quizHistory") || "[]"
    );

    const totalAttempts = history.length;

    const averageScore = totalAttempts > 0
        ? Math.round(
            history.reduce((sum, item) => sum + item.percentage, 0)
            / totalAttempts
        )
        : 0;

    const completedLessons = new Set(
        history.map(item => item.topic)
    ).size;

    document.getElementById("totalAttempts").textContent =
        totalAttempts;

    document.getElementById("averageScore").textContent =
        averageScore + "%";

    document.getElementById("completedLessons").textContent =
        completedLessons + " / 4";

    displayQuizHistory(history);
}


// ========================================
// DISPLAY QUIZ HISTORY
// ========================================

function displayQuizHistory(history) {
    const historyContainer =
        document.getElementById("quizHistory");

    if (!historyContainer) return;

    if (history.length === 0) {
        historyContainer.innerHTML = `
            <p>No quiz attempts yet. Complete a lesson quiz to see your results.</p>
        `;
        return;
    }

    historyContainer.innerHTML = "";

    [...history].reverse().forEach(item => {
        const historyItem = document.createElement("div");

        historyItem.className = "history-item";

        historyItem.innerHTML = `
            <strong>${item.lesson}</strong>
            <p>Score: ${item.score} / ${item.total}</p>
            <p>Percentage: ${item.percentage}%</p>
            <small>${item.date}</small>
        `;

        historyContainer.appendChild(historyItem);
    });
}


// ========================================
// INITIALIZE WEBSITE
// ========================================

// ========================================
// SEARCH AND CATEGORY FILTERS
// ========================================

let selectedCategory = "all";

function filterByCategory(category, button) {
    selectedCategory = category;

    document.querySelectorAll(".category-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");

    filterLessons();
}

function filterLessons() {
    const searchInput = document.getElementById("lessonSearch");
    const searchText = searchInput.value.toLowerCase().trim();

    const cards = document.querySelectorAll(".lesson-card");
    let visibleCount = 0;

    cards.forEach(card => {
        const category = card.dataset.category;
        const title = card.querySelector("h3").textContent.toLowerCase();
        const description = card.querySelector("p").textContent.toLowerCase();

        const matchesCategory =
            selectedCategory === "all" || category === selectedCategory;

        const matchesSearch =
            title.includes(searchText) || description.includes(searchText);

        if (matchesCategory && matchesSearch) {
            card.style.display = "";
            visibleCount++;
        } else {
            card.style.display = "none";
        }
    });

    document.getElementById("moduleCount").textContent =
        visibleCount + (visibleCount === 1 ? " MODULE" : " MODULES");

    document.getElementById("noLessonsFound").hidden = visibleCount !== 0;
}

// ========================================
// INITIALIZE WEBSITE
// ========================================

document.addEventListener("DOMContentLoaded", function() {
    updateProgress();
    filterLessons();
});


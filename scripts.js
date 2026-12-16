const questions = [
    {
        text: "What is the capital city of Liberia?",
        options: ["Accra", "Monrovia", "Tamale", "Freetown"],
        answer: "Monrovia"
    },
    {
        text: "What is the capital city of Ghana?",
        options: ["Accra", "Kaneshie", "Cape Coast", "West Hills"],
        answer: "Accra"
    },
    {
        text: "How many sides does a hexagon have?",
        options: ["5", "6", "7", "8"],
        answer: "6"
    },
    {
        text: "Which planet is known as the Red Planet?",
        options: ["Venus", "Jupiter", "Mars", "Saturn"],
        answer: "Mars"
    },
    {
        text: "Which word is a noun?",
        options: ["Quickly", "Beautiful", "Teacher", "Run"],
        answer: "Teacher"
    },
    {
        text: "What is the largest mammal?",
        options: ["Elephant", "Blue whale", "Giraffe", "Lion"],
        answer: "Blue whale"
    },
    {
        text: "Which is the largest ocean in the world?",
        options: ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Southern Ocean"],
        answer: "Pacific Ocean"
    },
    {
        text: "What is the capital city of France?",
        options: ["Berlin", "Madrid", "Rome", "Paris"],
        answer: "Paris"
    },
    {
        text: "Which is the largest desert in the world?",
        options: ["Sahara Desert", "Gobi Desert", "Mojave Desert", "Antarctic Desert"],
        answer: "Antarctic Desert"
    },
    {
        text: "What is the chemical symbol for gold?",
        options: ["Au", "Ag", "Fe", "Hg"],
        answer: "Au"
    },
    {
        text: "Which is the largest continent in the world?",
        options: ["Africa", "Asia", "Europe", "North America"],
        answer: "Asia"
    },
    {
        text: "What is the capital city of Japan?",
        options: ["Beijing", "Seoul", "Tokyo", "Bangkok"],
        answer: "Tokyo"
    },
    {
        text: "Which is the largest planet in our solar system?",
        options: ["Earth", "Jupiter", "Saturn", "Neptune"],
        answer: "Jupiter"
    },
    {
        text: "What is the capital city of Australia?",
        options: ["Sydney", "Melbourne", "Canberra", "Brisbane"],
        answer: "Canberra"
    },
    {
        text: "Which is the largest country in the world by land area?",
        options: ["United States", "China", "Russia", "Canada"],
        answer: "Russia"
    }
];

const state = {
    currentIndex: 0,
    score: 0,
    secondsLeft: 600,
    playerName: "",
    timerId: null,
    answers: Array(questions.length).fill(null)
};

const elements = {
    nameEntry: document.querySelector("#name-entry"),
    username: document.querySelector("#username"),
    nameError: document.querySelector("#name-error"),
    startButton: document.querySelector("#start-btn"),
    quizPage: document.querySelector("#quiz-page"),
    welcomeMessage: document.querySelector("#welcome-message"),
    score: document.querySelector("#score"),
    time: document.querySelector("#time"),
    progressContainer: document.querySelector("#progress-container"),
    progressBar: document.querySelector("#progress-bar"),
    currentQuestion: document.querySelector("#current-question"),
    totalQuestion: document.querySelector("#total-question"),
    questionText: document.querySelector("#question-text"),
    answerOptions: document.querySelector("#answer-options"),
    feedback: document.querySelector("#feedback"),
    previousButton: document.querySelector("#previous-btn"),
    nextButton: document.querySelector("#next-btn"),
    resultPage: document.querySelector("#result-page"),
    resultMessage: document.querySelector("#result-message"),
    finalScore: document.querySelector("#final-score"),
    scoreTotal: document.querySelector("#score-total"),
    restartButton: document.querySelector("#restart-btn"),
    darkModeButton: document.querySelector("#dark-mode-btn")
};

elements.totalQuestion.textContent = questions.length;
elements.scoreTotal.textContent = `out of ${questions.length}`;

function formatTime(totalSeconds) {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

function startQuiz() {
    const name = elements.username.value.trim();

    if (!name) {
        elements.nameError.textContent = "Please enter your name to begin.";
        elements.username.focus();
        return;
    }

    state.playerName = name;
    state.currentIndex = 0;
    state.score = 0;
    state.secondsLeft = 600;
    state.answers = Array(questions.length).fill(null);
    elements.nameError.textContent = "";
    elements.nameEntry.hidden = true;
    elements.resultPage.hidden = true;
    elements.quizPage.hidden = false;
    elements.welcomeMessage.textContent = `Good luck, ${state.playerName}!`;
    elements.score.textContent = "0";
    elements.time.textContent = formatTime(state.secondsLeft);

    renderQuestion();
    startTimer();
}

function startTimer() {
    window.clearInterval(state.timerId);
    state.timerId = window.setInterval(() => {
        state.secondsLeft -= 1;
        elements.time.textContent = formatTime(Math.max(state.secondsLeft, 0));

        if (state.secondsLeft <= 0) {
            window.clearInterval(state.timerId);
            finishQuiz();
        }
    }, 1000);
}

function renderQuestion() {
    const question = questions[state.currentIndex];
    elements.currentQuestion.textContent = state.currentIndex + 1;
    elements.questionText.textContent = question.text;
    elements.answerOptions.replaceChildren();
    elements.feedback.textContent = "";
    elements.feedback.className = "feedback";

    const progress = ((state.currentIndex + 1) / questions.length) * 100;
    elements.progressBar.style.width = `${progress}%`;
    elements.progressContainer.setAttribute("aria-valuenow", String(progress));

    question.options.forEach((option, optionIndex) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "answer-option";
        button.innerHTML = `<span class="option-letter">${String.fromCharCode(65 + optionIndex)}</span><span>${option}</span>`;
        button.dataset.answer = option;
        button.setAttribute("aria-pressed", "false");

        const savedAnswer = state.answers[state.currentIndex];
        if (savedAnswer) {
            button.disabled = true;
            if (option === question.answer) {
                button.classList.add("correct");
            } else if (option === savedAnswer) {
                button.classList.add("wrong");
            }
            button.setAttribute("aria-pressed", option === savedAnswer ? "true" : "false");
        }

        button.addEventListener("click", () => selectAnswer(option, button));
        elements.answerOptions.appendChild(button);
    });

    if (state.answers[state.currentIndex]) {
        showSavedFeedback();
    }

    elements.previousButton.disabled = state.currentIndex === 0;
    elements.nextButton.textContent =
        state.currentIndex === questions.length - 1 ? "Finish Quiz" : "Next";
}

function selectAnswer(option, selectedButton) {
    if (state.answers[state.currentIndex]) {
        return;
    }

    const question = questions[state.currentIndex];
    state.answers[state.currentIndex] = option;

    Array.from(elements.answerOptions.children).forEach((button) => {
        button.disabled = true;
        if (button.dataset.answer === question.answer) {
            button.classList.add("correct");
        } else if (button === selectedButton) {
            button.classList.add("wrong");
        }
    });

    if (option === question.answer) {
        state.score += 1;
        elements.score.textContent = state.score;
        elements.feedback.textContent = "Correct!";
        elements.feedback.className = "feedback correct-feedback";
    } else {
        elements.feedback.textContent = `Not quite. The answer is ${question.answer}.`;
        elements.feedback.className = "feedback wrong-feedback";
    }
}

function showSavedFeedback() {
    const question = questions[state.currentIndex];
    const savedAnswer = state.answers[state.currentIndex];

    if (savedAnswer === question.answer) {
        elements.feedback.textContent = "Correct!";
        elements.feedback.className = "feedback correct-feedback";
    } else {
        elements.feedback.textContent = `Not quite. The answer is ${question.answer}.`;
        elements.feedback.className = "feedback wrong-feedback";
    }
}

function goToPreviousQuestion() {
    if (state.currentIndex > 0) {
        state.currentIndex -= 1;
        renderQuestion();
    }
}

function goToNextQuestion() {
    if (!state.answers[state.currentIndex]) {
        elements.feedback.textContent = "Choose an answer before continuing.";
        elements.feedback.className = "feedback warning-feedback";
        return;
    }

    if (state.currentIndex < questions.length - 1) {
        state.currentIndex += 1;
        renderQuestion();
    } else {
        finishQuiz();
    }
}

function finishQuiz() {
    window.clearInterval(state.timerId);
    elements.quizPage.hidden = true;
    elements.resultPage.hidden = false;
    elements.finalScore.textContent = state.score;

    const percentage = (state.score / questions.length) * 100;
    let message = "Keep practicing and you will improve.";
    if (percentage === 100) {
        message = `Excellent work, ${state.playerName}! You got every answer right.`;
    } else if (percentage >= 70) {
        message = `Great job, ${state.playerName}! You have a strong result.`;
    } else if (percentage >= 40) {
        message = `Good effort, ${state.playerName}! A little more practice will help.`;
    } else {
        message = `Nice try, ${state.playerName}. Review the answers and try again!`;
    }
    elements.resultMessage.textContent = message;
}

function restartQuiz() {
    state.currentIndex = 0;
    state.score = 0;
    state.secondsLeft = 600;
    state.answers = Array(questions.length).fill(null);
    elements.resultPage.hidden = true;
    elements.nameEntry.hidden = false;
    elements.username.value = "";
    elements.username.focus();
}

function toggleDarkMode() {
    const isDark = document.body.classList.toggle("dark-mode");
    elements.darkModeButton.textContent = isDark ? "Light Mode" : "Dark Mode";
    elements.darkModeButton.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
    );
    localStorage.setItem("quiz-theme", isDark ? "dark" : "light");
}

function loadSavedTheme() {
    const savedTheme = localStorage.getItem("quiz-theme");
    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
        elements.darkModeButton.textContent = "Light Mode";
    }
}

elements.startButton.addEventListener("click", startQuiz);
elements.username.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        startQuiz();
    }
});
elements.previousButton.addEventListener("click", goToPreviousQuestion);
elements.nextButton.addEventListener("click", goToNextQuestion);
elements.restartButton.addEventListener("click", restartQuiz);
elements.darkModeButton.addEventListener("click", toggleDarkMode);

document.addEventListener("keydown", (event) => {
    if (elements.quizPage.hidden) {
        return;
    }

    const optionIndex = Number(event.key) - 1;
    if (optionIndex >= 0 && optionIndex < 4) {
        const optionButtons = elements.answerOptions.querySelectorAll(".answer-option");
        optionButtons[optionIndex]?.click();
    }
});

loadSavedTheme();
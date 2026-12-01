
const questions = [
    {
        question: "1. Which language is used for web styling?",
        options: ["HTML", "CSS", "Java", "Python"],
        answer: "CSS"
    },
    {
        question: "2. Which language makes a webpage interactive?",
        options: ["CSS", "HTML", "JavaScript", "SQL"],
        answer: "JavaScript"
    },
    {
        question: "3. What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Multi Language",
            "Home Text Markup Language"
        ],
        answer: "Hyper Text Markup Language"
    },
    {
        question: "4. Which symbol is used for JavaScript comments?",
        options: ["//", "##", "<!-- -->", "**"],
        answer: "//"
    },
    {
        question: "5. Which method selects an element by ID?",
        options: [
            "getElementById()",
            "queryClass()",
            "getElement()",
            "selectId()"
        ],
        answer: "getElementById()"
    }
];

let currentQuestion = 0;
let score = 0;
let timeLeft = 15;
let timer;

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const resultElement = document.getElementById("result");

function startTimer() {
    clearInterval(timer);
    timeLeft = 15;
    document.getElementById("time").innerText = timeLeft;

    timer = setInterval(() => {
        timeLeft--;

        document.getElementById("time").innerText = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timer);
            selectAnswer(null, null);
        }
    }, 1000);
}

function showQuestion() {
    let q = questions[currentQuestion];

    questionElement.innerText = q.question;
    optionsElement.innerHTML = "";

    document.getElementById("question-count").innerText =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    let percentage = ((currentQuestion + 1) / questions.length) * 100;

    document.getElementById("progress").style.width =
        percentage + "%";

    document.getElementById("progress-text").innerText =
        Math.round(percentage) + "% Completed";

    q.options.forEach(option => {
        const button = document.createElement("button");

        button.innerText = option;
        button.classList.add("option");

        button.addEventListener("click", () => {
            selectAnswer(button, option);
        });

        optionsElement.appendChild(button);
    });

    nextBtn.style.display = "none";
    startTimer();
    document.querySelector(".timer").style.display = "block";
}

function selectAnswer(button, selectedOption) {
    clearInterval(timer);

    const correctAnswer = questions[currentQuestion].answer;
    const allOptions = document.querySelectorAll(".option");

    allOptions.forEach(option => {
        option.disabled = true;

        if (option.innerText === correctAnswer) {
            option.style.backgroundColor = "#22c55e";
            option.style.color = "white";
        }
    });

    if (selectedOption === correctAnswer) {
        score++;
    } else if (button !== null) {
        button.style.backgroundColor = "#ef4444";
        button.style.color = "white";
    }

    nextBtn.style.display = "block";
}

nextBtn.addEventListener("click", () => {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    clearInterval(timer);

    questionElement.innerText = "Quiz Completed!";
    optionsElement.innerHTML = "";
    nextBtn.style.display = "none";

    let percentage = (score / questions.length) * 100;

    resultElement.innerHTML = `
        <h2>Congratulations!</h2>
        <p>Your Score: ${score} / ${questions.length}</p>
        <p>Percentage: ${percentage}%</p>
    `;

    const restartBtn = document.createElement("button");
    restartBtn.innerText = "Restart Quiz";
    restartBtn.classList.add("option", "restart-btn");

    restartBtn.addEventListener("click", restartQuiz);

    optionsElement.appendChild(restartBtn);
    clearInterval(timer);
document.querySelector(".timer").style.display = "none";
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    resultElement.innerHTML = "";
    showQuestion();
}

showQuestion();
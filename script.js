const questions = [
    {
        question: 'Which is the largest animal in the world?',
        answers: [
            { text: "Shark", correct: false },
            { text: "Blue Whale", correct: true },
            { text: "Elephant", correct: false },
            { text: "Giraffe", correct: false },
        ]
    },
    {
        question: 'Which is the smallest country in the world?',
        answers: [
            { text: "Vatican City", correct: true },
            { text: "Bhutan", correct: false },
            { text: "Nepal", correct: false },
            { text: "Sri Lanka", correct: false },
        ]
    },
    {
        question: 'Which is the largest desert in the world?',
        answers: [
            { text: "Kalahari", correct: false },
            { text: "Gobi", correct: false },
            { text: "Sahara", correct: false },
            { text: "Antarctica", correct: true },
        ]
    },
    {
        question: 'Which is the smallest continent in the world?',
        answers: [
            { text: "Asia", correct: false },
            { text: " Australia", correct: true },
            { text: "Arctic", correct: false },
            { text: "Africa", correct: false },
        ]
    },
    {
        question: ' What is the largest lake in the world?',
        answers: [
            { text: "Caspian sea", correct: false },
            { text: " Baikal", correct: true },
            { text: "Lake Superior", correct: false },
            { text: "Ontario", correct: false },
        ]
    },
    {
        question: 'Which planet in the solar system is known as the “Red Planet”?',
        answers: [
            { text: "Venus", correct: false },
            { text: "Earth", correct: false },
            { text: "Mars", correct: true },
            { text: "Jupiter", correct: false },
        ]
    },
    {
        question: 'Which river is the longest in the world?',
        answers: [
            { text: "Amazon", correct: false },
            { text: " Mississippi", correct: false },
            { text: "Nile", correct: true },
            { text: "Yangtze", correct: false },
        ]
    },
    {
        question: 'What gas is used to extinguish fires?',
        answers: [
            { text: "Oxygen", correct: false },
            { text: " Nitrogen", correct: false },
            { text: "Carbon dioxide", correct: true },
            { text: "Hydrogen", correct: false },
        ]
    },
    {
        question: 'Which of the following planets is not a gas giant?',
        answers: [
            { text: "Mars", correct: true },
            { text: " Jupiter", correct: false },
            { text: "Saturn", correct: false },
            { text: "Uranus", correct: false },
        ]
    },
    {
        question: ' Which is the largest island?',
        answers: [
            { text: "New Guinea", correct: false },
            { text: " Andaman Nicobar", correct: false },
            { text: "Greenland", correct: true },
            { text: "Hawaii", correct: false },
        ]
    },
];

const questionEl = document.getElementById("question");
const answerBtn = document.getElementById("answer-button");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}
function showQuestion() {
    resetState();

    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionEl.innerHTML = questionNo + "." + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerBtn.appendChild(button);
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer)
    })
};

function resetState() {
    nextButton.style.display = "none";
    while (answerBtn.firstChild) {
        answerBtn.removeChild(answerBtn.firstChild);
    }
}

function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if (isCorrect) {
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("incorrect");
    }

    Array.from(answerBtn.children).forEach(button => {
        if (button.dataset.correct == "true") {
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextButton.style.display = "block";
}

function showScore() {
    resetState();
    questionEl.innerHTML = `You scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}


function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    }
    else {
        showScore();
    }
}




nextButton.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length) {
        handleNextButton();
    } else {
        startQuiz();
    }
})
startQuiz();
//DOM Eelement
const startScreen = document.getElementById("start-screen")
const quizScreen = document.getElementById("quiz-screen")
const resultScreen = document.getElementById("result-screen")
const startButton = document.getElementById("start-btn")
const questionText = document.getElementById("question-text")
const answersContainer = document.getElementById("answers-container")
const currentQuestionSpan = document.getElementById("current-question")
const totalQuestionSpan = document.getElementById("total-questions")
const scoreSpan = document.getElementById("score")
const finalScoreSpan = document.getElementById("final-score")
const maxScoreSpan = document.getElementById("max-score")
const resultMessage = document.getElementById("result-message")
const restartButton = document.getElementById("restart-btn")
const progressBar = document.getElementById("progress");


const quizQuestions = [
    {
        question: "What is the capital of France?",
        answers: [
            { text: "London", correct: false },
            { text: "Berlin", correct: false },
            { text: "Paris", correct: true },
            { text: "Madrid", correct: false },


        ],
    },
    {
        question: "Which planet is Known as Red Planet?",
        answers: [
            { text: "Venus", correct: false },
            { text: "Mars", correct: true },
            { text: "Jupitar", correct: false },
            { text: "Saturn", correct: false },

        ],
    },
    {
        question: "What is the largest ocean on Earth?",
        answers: [
            { text: "Atlantic Ocean", correct: false },
            { text: "Indian Ocean", correct: false },
            { text: "Arctic Ocean", correct: false },
            { text: "Pacific Ocean", correct: true },
        ],
    },
    {
        question: "Which of these is NOT a programming language?",
        answers: [
            { text: "Java", correct: false },
            { text: "Python", correct: false },
            { text: "Banana", correct: true },
            { text: "JavaScript", correct: false },
        ]
    },
    {
        question: "What is The Chemical Symbol for gold?",
        answers: [
            { text: "Go", correct: false },
            { text: "Gd", correct: false },
            { text: "Au", correct: true },
            { text: "Ag", correct: false },
        ],
    },
    {
  question: "What is Capital of India?",
        answers: [
            { text: "Mumbai", correct: false },
            { text: "Kolkata", correct: false },
            { text: "UP", correct: false },
            { text: "Delhi", correct: true },
        ],


    },
     {
  question: "Which is the national Animal of India?",
        answers: [
            { text: "Tiger", correct: true },
            { text: "Lion", correct: false },
            { text: "Cheetah", correct: false },
            { text: "Zebra", correct: false },
        ],


    },
     {
  question: "Who is the Current Prime minister of India?",
        answers: [
            { text: "Rahul Gandhi", correct: false },
            { text: "JawaherLalNehru", correct: false },
            { text: "Rajiv Gandhi", correct: false },
            { text: "Narendra Modi", correct: true },
        ],


    }, {
  question: "Who is the current chef Minister of UP?",
        answers: [
            { text: "MayaWati", correct: false },
            { text: "Yogi Aditya Nath", correct: true },
            { text: "Akhilesh Yadav", correct: false },
            { text: "Arvind kejeriwal", correct: false },
        ],


    }, {
  question: "What is the national Bird of India?",
        answers: [
            { text: "Hen", correct: false },
            { text: "Sparrow", correct: false },
            { text: "peacock", correct: false },
            { text: "kiwi", correct: true },
        ],


    }

];

//Quiz State VARS

let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;


totalQuestionSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;


//enevnt listeners

startButton.addEventListener("click", startQuiz)
restartButton.addEventListener("click", restartQuiz)

function startQuiz() {

    //reset VARS
    currentQuestionIndex = 0;
    score = 0;
    scoreSpan.textContent = 0;

    startScreen.classList.remove("active")
    quizScreen.classList.add("active")

    showQuestion();

}

function showQuestion() {
    //reset States
    answersDisabled = false;

    const currentQuestion = quizQuestions[currentQuestionIndex];

    currentQuestionSpan.textContent = currentQuestionIndex + 1;

    const progressPercent  = (currentQuestionIndex / quizQuestions.length) * 100;
    progressBar.style.width = progressPercent + "%"

    questionText.textContent = currentQuestion.question;

    // todo: explain this in a second clear privius question
    answersContainer.innerHTML = "";
//add button and name of text or option
    currentQuestion.answers.forEach((answer) => {
        const button = document.createElement("button")
        button.textContent = answer.text
        button.classList.add("answer-btn")
       
        //recoinize correct option
        // dataset  -> store some custoom data
        button.dataset.crt = answer.correct;
        button.addEventListener("click", selectAnswer)

        answersContainer.appendChild(button)

    })

}

function selectAnswer(event) {

    if (answersDisabled) return

    answersDisabled = true;

    const selectedButton = event.target;
    const isCorrect = selectedButton.dataset.crt === "true";

    Array.from(answersContainer.children).forEach((button) => {

        if (button.dataset.crt === "true") {
            button.classList.add("correct")
        } else if (button === selectedButton) {
            button.classList.add("incorrect")
        }
    })

    if (isCorrect) {
        score++;
        scoreSpan.textContent = score
    }
    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < quizQuestions.length) {
            showQuestion()

        } else {
            showResults()
        }
    }, 800)




}

function showResults() {

    quizScreen.classList.remove("active")
    resultScreen.classList.add("active")

    finalScoreSpan.textContent = score;

    const percentage = (score / quizQuestions.length) * 100

    if (percentage == 100) {
        resultMessage.textContent = "Perfect! You're a genius"
    } else if (percentage >= 80) {
        resultMessage.textContent = "Great job! you Know your Stuff"
    }
    else if (percentage >= 60) {
        resultMessage.textContent = "Great effort! Keeep learning"
    }
    else if (percentage >= 40) {
        resultMessage.textContent = "Not bad! Try again to improve!"
    }
    else {
        resultMessage.textContent = "keep studying! "
    }

}

function restartQuiz() {

    resultScreen.classList.remove("active");
    startQuiz();
}



let questions = [];

let currentQuestion = 0;
let score = 0;

const question = document.getElementById("question");
const answer = document.getElementById("answer");
const result = document.getElementById("result");
const button = document.getElementById("checkBtn");
answer.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        event.preventDefault();

        button.click();

    }

});
const correctSound = new Audio("sounds/correct.wav");
const wrongSound = new Audio("sounds/wrong.wav");

// Đọc lesson1.json
async function loadLesson() {

    const response = await fetch("lessons/lesson1.json");

    questions = await response.json();

    showQuestion();

}

function showQuestion() {

    question.innerHTML = `
        <h3>Câu ${currentQuestion + 1} / ${questions.length}</h3>
        <p>${questions[currentQuestion].vi}</p>
    `;

    answer.value = "";
    result.innerHTML = "";

    button.innerText = "Check";
    button.onclick = checkAnswer;

}

function normalizeText(text) {

    return text
        .toLowerCase()                 // Không phân biệt hoa/thường
        .trim()                        // Bỏ khoảng trắng đầu cuối
        .replace(/[.,!?;:'"()]/g, "")  // Bỏ dấu câu
        .replace(/\s+/g, " ");         // Nhiều khoảng trắng -> 1 khoảng trắng

}

function checkAnswer() {

    const userAnswer =
        normalizeText(answer.value);

    const correctAnswer =
        normalizeText(questions[currentQuestion].en);

    if (userAnswer === correctAnswer) {

        score++;

        correctSound.currentTime = 0;
        correctSound.play();

        result.innerHTML = "✅ Chính xác!";

    } else {

        wrongSound.currentTime = 0;
        wrongSound.play();

        result.innerHTML = `
        ❌ Sai<br><br>

        <b>Đáp án đúng:</b><br>

        ${questions[currentQuestion].en}
        `;

    }

    button.innerText = "Next";

    button.onclick = nextQuestion;

}

function nextQuestion() {

    currentQuestion++;

    if (currentQuestion >= questions.length) {

        showResult();

        return;

    }

    showQuestion();

}

function showResult() {

    document.querySelector(".container").innerHTML = `

        <h1>🎉 Hoàn thành!</h1>

        <h2>Điểm của bạn</h2>

        <h1>${score} / ${questions.length}</h1>

        <button onclick="location.reload()">

            Chơi lại

        </button>

    `;

}

loadLesson();
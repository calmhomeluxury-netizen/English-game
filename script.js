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


const contractions = {
    "i'm": "i am",
    "you're": "you are",
    "he's": "he is",
    "she's": "she is",
    "it's": "it is",
    "we're": "we are",
    "they're": "they are",

    "i've": "i have",
    "you've": "you have",
    "we've": "we have",
    "they've": "they have",

    "i'll": "i will",
    "you'll": "you will",
    "he'll": "he will",
    "she'll": "she will",
    "we'll": "we will",
    "they'll": "they will",

    "don't": "do not",
    "doesn't": "does not",
    "didn't": "did not",

    "can't": "cannot",
    "won't": "will not",

    "isn't": "is not",
    "aren't": "are not",
    "wasn't": "was not",
    "weren't": "were not",

    "hasn't": "has not",
    "haven't": "have not",
    "hadn't": "had not",
    "my name's": "my name is"
};

function normalizeText(text) {

    text = text.toLowerCase();

    for (const shortForm in contractions) {

        const regex = new RegExp("\\b" + shortForm.replace("'", "\\'") + "\\b", "g");

        text = text.replace(regex, contractions[shortForm]);

    }

    return text
        .replace(/[.,!?;:'"()[\]{}]/g, "")
        .replace(/\s+/g, " ")
        .trim();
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
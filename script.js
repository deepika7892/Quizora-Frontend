const BASE_URL = "http://localhost:8081";

console.log("SCRIPT LOADED");

/* ===========================
   ADMIN PAGE FUNCTIONS
=========================== */

async function loadQuestions() {

    const table = document.getElementById("questionTable");

    if (!table) return;

    console.log("Loading questions...");

    const response = await fetch(`${BASE_URL}/questions`);

    const questions = await response.json();

    console.log("Questions:", questions);

    table.innerHTML = "";

    questions.forEach(q => {

        table.innerHTML += `
            <tr>
                <td>${q.id}</td>
                <td>${q.question}</td>
                <td>${q.correctAnswer}</td>
                <td>
                    <button class="btn delete-btn"
                    onclick="deleteQuestion(${q.id})">
                    Delete
                    </button>
                </td>
            </tr>
        `;
    });
}

async function addQuestion() {

    const question = {
        question: document.getElementById("question").value,
        optionA: document.getElementById("optionA").value,
        optionB: document.getElementById("optionB").value,
        optionC: document.getElementById("optionC").value,
        optionD: document.getElementById("optionD").value,
        correctAnswer: document.getElementById("correctAnswer").value
    };

    await fetch(`${BASE_URL}/questions`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(question)
    });

    alert("Question Added Successfully");

    location.reload();
}

async function deleteQuestion(id) {

    await fetch(`${BASE_URL}/questions/${id}`, {
        method: "DELETE"
    });

    alert("Question Deleted");

    location.reload();
}

/* ===========================
   QUIZ PAGE FUNCTIONS
=========================== */

async function loadQuiz() {

    const container = document.getElementById("quizContainer");

    if (!container) return;

    const response = await fetch(`${BASE_URL}/quiz`);

    const questions = await response.json();

    console.log("Questions Loaded:", questions);
    console.log("Total Questions:", questions.length);

    container.innerHTML = "";

    questions.forEach((q, index) => {

        container.innerHTML += `
        <div class="question-card">

            <div style="display:flex;justify-content:space-between">

                <h2 class="question-title">
                    Q${index + 1}. ${q.question}
                </h2>

                <h3>
                    ${index + 1}/${questions.length}
                </h3>

            </div>

            <div class="option">
                <input type="radio" name="question${q.id}" value="A">
                A. ${q.optionA}
            </div>

            <div class="option">
                <input type="radio" name="question${q.id}" value="B">
                B. ${q.optionB}
            </div>

            <div class="option">
                <input type="radio" name="question${q.id}" value="C">
                C. ${q.optionC}
            </div>

            <div class="option">
                <input type="radio" name="question${q.id}" value="D">
                D. ${q.optionD}
            </div>

        </div>
        `;
    });
}

async function submitQuiz() {

    const response = await fetch(`${BASE_URL}/quiz`);

    const questions = await response.json();

    let answers = {};

    questions.forEach(q => {

        const selected = document.querySelector(
            `input[name="question${q.id}"]:checked`
        );

        if (selected) {
            answers[q.id] = selected.value;
        }
    });

    const resultResponse = await fetch(
        `${BASE_URL}/quiz/submit`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(answers)
        }
    );

    const result = await resultResponse.json();

    localStorage.setItem(
        "quizResult",
        JSON.stringify(result)
    );

    window.location.href = "result.html";
}


loadQuestions();
loadQuiz();
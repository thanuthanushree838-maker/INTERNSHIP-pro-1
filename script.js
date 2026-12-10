let flashcards = [
    {
        question: "What is HTML?",
        answer: "HTML stands for HyperText Markup Language."
    },
    {
        question: "What is CSS?",
        answer: "CSS stands for Cascading Style Sheets."
    },
    {
        question: "What is JavaScript?",
        answer: "JavaScript is used to make websites interactive."
    }
];

let currentIndex = 0;
let answerVisible = false;

function displayCard() {
    if (flashcards.length === 0) {
        document.getElementById("cardLabel").innerText = "NO CARDS";
        document.getElementById("cardText").innerText = "Add a new flashcard!";
        document.getElementById("counter").innerText = "0 / 0";
        return;
    }

    let card = flashcards[currentIndex];

    document.getElementById("cardLabel").innerText =
        answerVisible ? "ANSWER" : "QUESTION";

    document.getElementById("cardText").innerText =
        answerVisible ? card.answer : card.question;

    document.getElementById("counter").innerText =
        (currentIndex + 1) + " / " + flashcards.length;
}

function showAnswer() {
    if (flashcards.length === 0) return;

    answerVisible = !answerVisible;
    displayCard();
}

function nextCard() {
    if (currentIndex < flashcards.length - 1) {
        currentIndex++;
        answerVisible = false;
        displayCard();
    }
}

function previousCard() {
    if (currentIndex > 0) {
        currentIndex--;
        answerVisible = false;
        displayCard();
    }
}

function addCard() {
    let question = document.getElementById("question").value.trim();
    let answer = document.getElementById("answer").value.trim();

    if (question === "" || answer === "") {
        alert("Please enter both question and answer!");
        return;
    }

    flashcards.push({
        question: question,
        answer: answer
    });

    currentIndex = flashcards.length - 1;

    document.getElementById("question").value = "";
    document.getElementById("answer").value = "";

    displayCard();
    displayList();
}

function displayList() {
    let list = document.getElementById("cardList");
    list.innerHTML = "";

    flashcards.forEach((card, index) => {
        let div = document.createElement("div");
        div.className = "card-item";

        let question = document.createElement("p");
        question.innerText = card.question;

        let editButton = document.createElement("button");
        editButton.innerText = "Edit";
        editButton.onclick = function() {
            editCard(index);
        };

        let deleteButton = document.createElement("button");
        deleteButton.innerText = "Delete";
        deleteButton.onclick = function() {
            deleteCard(index);
        };

        div.appendChild(question);
        div.appendChild(editButton);
        div.appendChild(deleteButton);

        list.appendChild(div);
    });
}

function editCard(index) {
    let newQuestion = prompt(
        "Edit question:",
        flashcards[index].question
    );

    if (newQuestion === null) return;

    let newAnswer = prompt(
        "Edit answer:",
        flashcards[index].answer
    );

    if (newAnswer === null) return;

    if (newQuestion.trim() === "" || newAnswer.trim() === "") {
        alert("Question and answer cannot be empty!");
        return;
    }

    flashcards[index].question = newQuestion.trim();
    flashcards[index].answer = newAnswer.trim();

    displayCard();
    displayList();
}

function deleteCard(index) {
    if (confirm("Are you sure you want to delete this card?")) {
        flashcards.splice(index, 1);

        if (currentIndex >= flashcards.length) {
            currentIndex = Math.max(0, flashcards.length - 1);
        }

        answerVisible = false;
        displayCard();
        displayList();
    }
}

displayCard();
displayList();
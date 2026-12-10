// WORD GEOGRAPHY QUIZ
// Store thr quiz questions in an array

const questions = [
	"What is the capital of France?",

  "Which is the largest ocean on Earth?",

  "Which continent contains most of Egypt?",

  "What is the capital of Australia?",

  "Which is the largest country by area?"
]

// Display all quiz questions

function displayQuestions() {

    // Loop through the questions array

    for (let i = 0; i < questions.length; i++) {

        // Display the question in its HTML element

        document.getElementById("question" + i).textContent = questions[i];

    }

}
displayQuestions();
// WORD GEOGRAPHY QUIZ
// Store thr quiz questions in an array

const questions = [
	"What is the capital of France?",

  "Which is the largest ocean on Earth?",

  "Which continent contains most of Egypt?",

  "What is the capital of Australia?",

  "Which is the largest country by area?"
]

// ARRAY 2 - CORRECT ANSWERS

const correctAnswers = [

	"paris",

	"pacific",

	"africa",

	"canberra",

	"russia"

];


// Display all quiz questions

function displayQuestions() {

    // Loop through the questions array

    for (let i = 0; i < questions.length; i++) {

        // Display the question in its HTML element

        document.getElementById("question" + i).textContent = questions[i];

    }

}

// ========================================
// FUNCTION 2 - CHECK ANSWERS
// ========================================

function checkAnswers(event) {

  // Prevent the form from refreshing the webpage

  event.preventDefault();


    // Reset the score for each submission

    let score = 0;


    // Loop through every question

    for (let i = 0; i < questions.length; i++) {

        // Retrieve the selected radio button

        const selectedAnswer = document.querySelector(
            `input[name="question${i}"]:checked`
        );


        // Retrieve the feedback element

        const feedback = document.getElementById("result" + i);


        // Check whether the user selected an answer

        if (selectedAnswer === null) {

            feedback.textContent = "Please select an answer.";

            feedback.className = "feedback incorrect";

        } else if (selectedAnswer.value === correctAnswers[i]) {

            // The selected answer is correct

            feedback.textContent = "Correct!";

            feedback.className = "feedback correct";


            // Increase the score

            score++;

        } else {

            // The selected answer is incorrect

            feedback.textContent = "Incorrect.";

            feedback.className = "feedback incorrect";

        }

    }


    // Display the total score

    document.getElementById("finalScore").textContent =
      `Score: ${score} out of ${questions.length}`;


    // Determine whether the user has passed

    const finalResult = document.getElementById("finalResult");

    if (score >= 3) {

			finalResult.textContent =
					"Congratulations! You passed the quiz.";

			finalResult.className = "correct";

    } else {

			finalResult.textContent =
					"Unfortunately, you did not pass. Please try again.";

			finalResult.className = "incorrect";

    }

}

displayQuestions();

// ========================================
// EVENT LISTENERS
// ========================================

// Check answers when the form is submitted

document.getElementById("quizForm")
    .addEventListener("submit", checkAnswers);
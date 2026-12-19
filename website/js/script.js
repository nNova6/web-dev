
/* =================================
   1. UPDATE THE CURRENT YEAR
================================= */

const yearElements = document.querySelectorAll(
    "#current-year, .current-year"
);

const currentYear = new Date().getFullYear();

yearElements.forEach(function(element) {
    element.textContent = currentYear;
});


/* =================================
   2. VOCABULARY FLASHCARDS
================================= */

// Our vocabulary database

const vocabulary = [

    {
        word: "Ambitious",
        type: "Adjective",
        definition: "Having a strong desire to achieve success.",
        example: "She is an ambitious student who wants to study abroad."
    },

    {
        word: "Reliable",
        type: "Adjective",
        definition: "Someone or something that can be trusted.",
        example: "He is a reliable person who always keeps his promises."
    },

    {
        word: "Improve",
        type: "Verb",
        definition: "To become better or make something better.",
        example: "I want to improve my English speaking skills."
    },

    {
        word: "Opportunity",
        type: "Noun",
        definition: "A situation that gives you a chance to do something.",
        example: "Learning English can create new career opportunities."
    },

    {
        word: "Confident",
        type: "Adjective",
        definition: "Feeling sure about your abilities or yourself.",
        example: "She feels confident when speaking English."
    }

];


// Keep track of the current word

let currentWordIndex = 0;


// Get HTML elements

const wordElement = document.getElementById("vocabulary-word");

const typeElement = document.getElementById("word-type");

const numberElement = document.getElementById("word-number");

const definitionElement = document.getElementById("word-definition");

const definitionText = document.getElementById("definition-text");

const exampleText = document.getElementById("example-text");

const revealButton = document.getElementById("reveal-button");

const nextButton = document.getElementById("next-word-button");


// Display a vocabulary word

function displayWord() {

    const currentWord = vocabulary[currentWordIndex];

    wordElement.textContent = currentWord.word;

    typeElement.textContent = currentWord.type;

    numberElement.textContent = currentWordIndex + 1;

    definitionText.textContent = currentWord.definition;

    exampleText.textContent = currentWord.example;

    definitionElement.classList.add("hidden");

    revealButton.classList.remove("hidden");

    nextButton.classList.add("hidden");

}


// Reveal the meaning

function revealMeaning() {

    definitionElement.classList.remove("hidden");

    revealButton.classList.add("hidden");

    nextButton.classList.remove("hidden");

}


// Move to the next word

function nextWord() {

    currentWordIndex++;

    if (currentWordIndex >= vocabulary.length) {

        currentWordIndex = 0;

    }

    displayWord();

}


// Connect buttons to functions

if (revealButton && nextButton) {

    revealButton.addEventListener("click", revealMeaning);

    nextButton.addEventListener("click", nextWord);

    displayWord();

}

/* =================================
   STAGE 5 - INTERACTIVE QUIZ
================================= */


// 1. QUIZ QUESTIONS DATABASE

const quizQuestions = [

    {
        question: "Which sentence is grammatically correct?",
        answers: [
            "She go to school every day.",
            "She goes to school every day.",
            "She going to school every day.",
            "She gone to school every day."
        ],
        correctAnswer: 1
    },

    {
        question: "What is the past tense of 'go'?",
        answers: [
            "Goed",
            "Gone",
            "Went",
            "Going"
        ],
        correctAnswer: 2
    },

    {
        question: "Choose the correct article: ___ apple a day keeps the doctor away.",
        answers: [
            "A",
            "An",
            "The",
            "No article"
        ],
        correctAnswer: 1
    },

    {
        question: "Which word is an adjective?",
        answers: [
            "Quickly",
            "Run",
            "Beautiful",
            "Happiness"
        ],
        correctAnswer: 2
    },

    {
        question: "Choose the correct sentence.",
        answers: [
            "I have lived here since 2020.",
            "I live here since 2020.",
            "I living here since 2020.",
            "I has lived here since 2020."
        ],
        correctAnswer: 0
    }

];


// 2. QUIZ VARIABLES

let currentQuestionIndex = 0;

let score = 0;

let questionAnswered = false;


// 3. GET HTML ELEMENTS

const questionCounter = document.getElementById("question-counter");

const scoreCounter = document.getElementById("score-counter");

const questionText = document.getElementById("question-text");

const answerButtons = document.getElementById("answer-buttons");

const feedbackMessage = document.getElementById("feedback-message");

const nextQuestionButton = document.getElementById("next-question-button");

const progressFill = document.getElementById("progress-fill");

const questionArea = document.getElementById("question-area");

const resultArea = document.getElementById("result-area");

const finalScore = document.getElementById("final-score");

const resultMessage = document.getElementById("result-message");

const restartButton = document.getElementById("restart-button");


// 4. DISPLAY A QUESTION

function displayQuestion() {

    // Get the current question

    const currentQuestion = quizQuestions[currentQuestionIndex];

    // Update question number and score

    questionCounter.textContent =
        "Question " + (currentQuestionIndex + 1) +
        " of " + quizQuestions.length;

    scoreCounter.textContent = "Score: " + score;

    // Display the question

    questionText.textContent = currentQuestion.question;

    // Clear previous answer buttons

    answerButtons.innerHTML = "";

    // Reset feedback

    feedbackMessage.textContent = "";

    feedbackMessage.className = "feedback-message";

    // Hide the next button

    nextQuestionButton.classList.add("hidden");

    // Allow the student to answer

    questionAnswered = false;

    // Create an answer button for each answer

    currentQuestion.answers.forEach(function(answer, index) {

        const button = document.createElement("button");

        button.textContent = answer;

        button.classList.add("answer-button");

        button.addEventListener("click", function() {

            checkAnswer(index);

        });

        answerButtons.appendChild(button);

    });

    // Update progress bar

    const progress =
        ((currentQuestionIndex + 1) / quizQuestions.length) * 100;

    progressFill.style.width = progress + "%";

}


// 5. CHECK THE STUDENT'S ANSWER

function checkAnswer(selectedIndex) {

    // Prevent answering more than once

    if (questionAnswered) {
        return;
    }

    questionAnswered = true;

    const currentQuestion = quizQuestions[currentQuestionIndex];

    const buttons = answerButtons.querySelectorAll("button");

    // Check whether the answer is correct

    if (selectedIndex === currentQuestion.correctAnswer) {

        score++;

        feedbackMessage.textContent = "Correct! Well done.";

        feedbackMessage.classList.add("correct-feedback");

    } else {

        feedbackMessage.textContent =
            "Incorrect! The correct answer is: " +
            currentQuestion.answers[currentQuestion.correctAnswer];

        feedbackMessage.classList.add("incorrect-feedback");

    }

    // Update the score

    scoreCounter.textContent = "Score: " + score;

    // Disable all answer buttons

    buttons.forEach(function(button) {

        button.disabled = true;

    });

    // Highlight the correct and incorrect answers

    buttons[currentQuestion.correctAnswer].classList.add("correct");

    if (selectedIndex !== currentQuestion.correctAnswer) {

        buttons[selectedIndex].classList.add("incorrect");

    }

    // Show the next question button

    nextQuestionButton.classList.remove("hidden");

}


// 6. MOVE TO THE NEXT QUESTION

function nextQuestion() {

    currentQuestionIndex++;

    if (currentQuestionIndex < quizQuestions.length) {

        displayQuestion();

    } else {

        showResults();

    }

}


// 7. DISPLAY FINAL RESULTS

function showResults() {

    questionArea.classList.add("hidden");

    resultArea.classList.remove("hidden");

    finalScore.textContent =
        "Your score: " + score + " / " + quizQuestions.length;

    if (score === quizQuestions.length) {

        resultMessage.textContent =
            "Excellent! You answered every question correctly.";

    } else if (score >= 3) {

        resultMessage.textContent =
            "Good job! Keep practicing to improve your English.";

    } else {

        resultMessage.textContent =
            "Keep learning! Review your grammar lessons and try again.";

    }

}


// 8. RESTART THE QUIZ

function restartQuiz() {

    currentQuestionIndex = 0;

    score = 0;

    questionAnswered = false;

    resultArea.classList.add("hidden");

    questionArea.classList.remove("hidden");

    displayQuestion();

}


// 9. CONNECT BUTTONS TO FUNCTIONS

if (questionText && nextQuestionButton && restartButton) {

    nextQuestionButton.addEventListener("click", nextQuestion);

    restartButton.addEventListener("click", restartQuiz);

    displayQuestion();

}

/* =================================
   STAGE 6 - DASHBOARD
================================= */


// 1. FIND THE DASHBOARD PROGRESS BARS

const dashboardProgressBars = document.querySelectorAll(
    ".dashboard-progress-fill"
);


// 2. ANIMATE EACH PROGRESS BAR

dashboardProgressBars.forEach(function(bar) {

    // Read the percentage from the HTML data attribute

    const progressValue = bar.dataset.progress;

    // Set the width of the progress bar

    bar.style.width = progressValue + "%";

});

/* =================================
   STAGE 8 - LISTENING FUNCTIONALITY
================================= */


// 1. THE CONVERSATION

const listeningConversation = [

    "Waiter: Good morning! Welcome to our coffee shop. What would you like?",

    "Customer: Good morning! I would like a cup of coffee, please.",

    "Waiter: Of course. Would you like something to eat?",

    "Customer: Yes, please. Can I have a chicken sandwich?",

    "Waiter: Certainly. Anything else?",

    "Customer: No, thank you. How much is everything?",

    "Waiter: The coffee is three dollars, and the sandwich is five dollars. That will be eight dollars.",

    "Customer: Here you are. Thank you!",

    "Waiter: You're welcome. Have a nice day!"

];


// 2. FIND THE LISTENING PAGE ELEMENTS

const playAudioButton = document.getElementById("play-audio-button");

const pauseAudioButton = document.getElementById("pause-audio-button");

const stopAudioButton = document.getElementById("stop-audio-button");

const audioStatus = document.getElementById("audio-status");

const submitListeningButton = document.getElementById("submit-listening-button");

const listeningResults = document.getElementById("listening-results");

const listeningScore = document.getElementById("listening-score");

const listeningFeedback = document.getElementById("listening-feedback");

const retryListeningButton = document.getElementById("retry-listening-button");

const transcriptButton = document.getElementById("transcript-button");

const transcriptContent = document.getElementById("transcript-content");


// 3. LISTENING QUIZ ANSWERS

const listeningCorrectAnswers = [1, 0, 1];


// 4. CHECK THAT WE ARE ON THE LISTENING PAGE

if (playAudioButton && submitListeningButton) {


    // 5. PLAY THE CONVERSATION

    playAudioButton.addEventListener("click", function() {

        // Check whether the browser supports speech synthesis

        if (!("speechSynthesis" in window)) {

            audioStatus.textContent =
                "Sorry, your browser does not support audio playback.";

            return;

        }

        // Stop any previous audio

        window.speechSynthesis.cancel();

        // Combine all conversation lines into one text

        const conversationText = listeningConversation.join(" ");

        // Create a speech object

        const speech = new SpeechSynthesisUtterance(conversationText);

        // Choose English pronunciation

        speech.lang = "en-US";

        // Adjust speaking speed

        speech.rate = 0.9;

        // Set the volume

        speech.volume = 1;

        // Update status when playback starts

        speech.onstart = function() {

            audioStatus.textContent = "Playing conversation...";

        };

        // Update status when playback finishes

        speech.onend = function() {

            audioStatus.textContent = "Audio completed. You can replay it.";

        };

        // Handle audio errors

        speech.onerror = function() {

            audioStatus.textContent = "An audio error occurred. Please try again.";

        };

        // Start speaking

        window.speechSynthesis.speak(speech);

    });


    // 6. PAUSE THE AUDIO

    pauseAudioButton.addEventListener("click", function() {

        if ("speechSynthesis" in window) {

            window.speechSynthesis.pause();

            audioStatus.textContent = "Audio paused.";

        }

    });


    // 7. STOP THE AUDIO

    stopAudioButton.addEventListener("click", function() {

        if ("speechSynthesis" in window) {

            window.speechSynthesis.cancel();

            audioStatus.textContent = "Audio stopped.";

        }

    });


    // 8. CHECK THE STUDENT'S ANSWERS

    let listeningSubmitted = false;

    submitListeningButton.addEventListener("click", function() {

        // Prevent submitting multiple times

        if (listeningSubmitted) {
            return;
        }

        let score = 0;

        let allAnswered = true;

        // Check each question

        listeningCorrectAnswers.forEach(function(correctAnswer, index) {

            const selectedAnswer = document.querySelector(
                'input[name="listening-q' + index + '"]:checked'
            );

            // Make sure the student answered the question

            if (!selectedAnswer) {

                allAnswered = false;

                return;

            }

            // Compare the selected answer with the correct answer

            if (Number(selectedAnswer.value) === correctAnswer) {

                score++;

            }

        });


        // Do not submit if a question is unanswered

        if (!allAnswered) {

            alert("Please answer all three questions before submitting.");

            return;

        }


        // Save the result

        if (typeof saveQuizResult === "function") {

            saveQuizResult(score, listeningCorrectAnswers.length);

        }


        // Mark the quiz as submitted

        listeningSubmitted = true;

        // Display the results

        listeningResults.classList.remove("hidden");

        listeningScore.textContent =
            "Your score: " + score + " / " + listeningCorrectAnswers.length;

        // Give feedback

        if (score === 3) {

            listeningFeedback.textContent =
                "Excellent! You understood the entire conversation.";

        } else if (score === 2) {

            listeningFeedback.textContent =
                "Good job! You understood most of the conversation.";

        } else {

            listeningFeedback.textContent =
                "Keep practicing! Listen again and review the transcript.";

        }

        // Hide the submit button

        submitListeningButton.classList.add("hidden");

        // Disable answer selections

        document.querySelectorAll(
            '.listening-question input[type="radio"]'
        ).forEach(function(input) {

            input.disabled = true;

        });

    });


    // 9. RESTART THE LISTENING QUIZ

    retryListeningButton.addEventListener("click", function() {

        // Stop audio if it is playing

        if ("speechSynthesis" in window) {

            window.speechSynthesis.cancel();

        }

        // Clear all selected answers

        document.querySelectorAll(
            '.listening-question input[type="radio"]'
        ).forEach(function(input) {

            input.checked = false;

            input.disabled = false;

        });

        // Reset the quiz

        listeningSubmitted = false;

        // Hide previous results

        listeningResults.classList.add("hidden");

        // Show the submit button again

        submitListeningButton.classList.remove("hidden");

        // Reset audio status

        audioStatus.textContent = "Audio ready. Press Play to begin.";

    });


    // 10. SHOW OR HIDE THE TRANSCRIPT

    transcriptButton.addEventListener("click", function() {

        transcriptContent.classList.toggle("hidden");

        if (transcriptContent.classList.contains("hidden")) {

            transcriptButton.textContent =
                "Show Conversation Transcript";

        } else {

            transcriptButton.textContent =
                "Hide Conversation Transcript";

        }

    });

}


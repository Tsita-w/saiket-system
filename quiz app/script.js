// Define the quiz questions
const questions = [
  {
    question: "What is the capital of France?",
    options: ["Berlin", "Madrid", "Paris", "Rome"],
    answer: "Paris",
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Jupiter", "Venus"],
    answer: "Mars",
  },
  {
    question: "What is the largest ocean on Earth?",
    options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
    answer: "Pacific Ocean",
  },
]

// Get the main application container
const appContainer = document.getElementById("app")

// Quiz state variables
let currentQuestionIndex = 0
let score = 0
let selectedAnswer = null // This must be null initially to signify no selection

// Function to render the current question and options
function renderQuestion() {
  const currentQuestion = questions[currentQuestionIndex]
  appContainer.innerHTML = "" // Clear previous content

  // Create question element
  const questionElement = document.createElement("h2")
  questionElement.className = "question"
  questionElement.textContent = currentQuestion.question
  appContainer.appendChild(questionElement)

  // Create options container
  const optionsContainer = document.createElement("div")
  optionsContainer.className = "options-container"
  appContainer.appendChild(optionsContainer)

  // Create and append options
  currentQuestion.options.forEach((option, index) => {
    const radioId = `option-${index}`

    const label = document.createElement("label")
    label.htmlFor = radioId
    label.className = "option-label"

    const radioInput = document.createElement("input")
    radioInput.type = "radio"
    radioInput.id = radioId
    radioInput.name = "quiz-option" // Important for radio group behavior
    radioInput.value = option
    radioInput.addEventListener("change", (event) => {
      selectedAnswer = event.target.value
    })

    const optionText = document.createTextNode(option)

    label.appendChild(radioInput)
    label.appendChild(optionText)
    optionsContainer.appendChild(label)
  })

  // Create Next/Finish button
  const nextButton = document.createElement("button")
  nextButton.id = "next-button"
  nextButton.className = "button"
  nextButton.textContent = currentQuestionIndex === questions.length - 1 ? "Finish Quiz" : "Next Question"
  nextButton.addEventListener("click", handleNextQuestion)
  appContainer.appendChild(nextButton)

  selectedAnswer = null // Reset selected answer for the new question
}

// Function to handle next question button click
function handleNextQuestion() {
  // Validation: Ensure an answer is selected
  if (selectedAnswer === null) {
    alert("Please select an answer before proceeding!")
    return
  }

  // Check if the selected answer is correct
  if (selectedAnswer === questions[currentQuestionIndex].answer) {
    score++
  }

  currentQuestionIndex++

  if (currentQuestionIndex < questions.length) {
    renderQuestion() // Render the next question
  } else {
    renderScore() // All questions answered, render score
  }
}

// Function to render the final score
function renderScore() {
  appContainer.innerHTML = "" // Clear quiz content

  const scoreContainer = document.createElement("div")
  scoreContainer.className = "score-container"
  scoreContainer.innerHTML = `Your final score is: <span id="final-score">${score}</span> / <span id="total-questions">${questions.length}</span>`
  appContainer.appendChild(scoreContainer)

  const restartButton = document.createElement("button")
  restartButton.id = "restart-button"
  restartButton.className = "button"
  restartButton.textContent = "Restart Quiz"
  restartButton.addEventListener("click", restartQuiz)
  appContainer.appendChild(restartButton)
}

// Function to restart the quiz
function restartQuiz() {
  currentQuestionIndex = 0
  score = 0
  selectedAnswer = null
  renderQuestion() // Start the quiz over
}

// Initial render when the page loads
document.addEventListener("DOMContentLoaded", renderQuestion)

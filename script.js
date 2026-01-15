const questions = [
    {
      question:'What will be output of this code "console.log(typeof []);" ?',
      options: ["array", "object", "list", "undefined"],
      correct: 1
    },
    {
      question:'Which of the following is used to convert a string to a number?',
      options: ["Number()", "String()", "Boolean()", "Array()"],
      correct: 0
    },
    {
      question:'What is the output of this code "console.log(2 + "2");" ?',
      options: ['4', '"4"', '"22"', 'NaN'],
      correct: 2
    },
    {
      question:'Which keyword is used to declare a constant in JavaScript?',
      options: ["var", "let", "const", "static"],
      correct: 2
    },
    {
      question:'What does isNaN("hello") return?',
      options: ["true", "false", "NaN", "0"],
      correct: 0
    }
  ];


  let currentQuestionIndex = 0;
  let score = 0;
  let quizStarted = false;


  const startBtn = document.getElementById('start-btn');
  const quizContent = document.getElementById('quiz-content');
  const questionContainer = document.getElementById('question-container');
  const nextBtn = document.getElementById('next-btn');
  const resultDiv = document.getElementById('result');


  startBtn.addEventListener('click', startQuiz);

  function startQuiz() {
    quizStarted = true;
    startBtn.classList.add('hidden');
    quizContent.classList.remove('hidden');
    nextBtn.classList.remove('hidden');
    showQuestion();
  }

  function showQuestion() {
    
    nextBtn.disabled = true;
    nextBtn.classList.add("opacity-50", "cursor-not-allowed");
    nextBtn.classList.remove("cursor-pointer");

    if (currentQuestionIndex >= questions.length) {
      showResult();
      return;
    }

    const question = questions[currentQuestionIndex];
    questionContainer.innerHTML = `
      <div class="question active">
        <h2 class="text-xl font-semibold mb-4 text-gray-700">Question ${currentQuestionIndex + 1} of ${questions.length}</h2>
        <p class="text-lg mb-6 text-gray-800">${question.question}</p>
        <div class="space-y-3">
         ${question.options.map((option, index) => `
            <label class="option-label flex items-center gap-3 p-3 bg-gray-100 rounded-lg cursor-pointer hover:bg-gray-200"
                    data-index="${index}">
                <input 
                type="radio"
                name="quiz-option"
                value="${index}"
                class="w-5 h-5"
                onclick="checkAnswer(${index})"
                >
                <span class="text-gray-800 font-medium">${option}</span>
            </label>
            `).join('')}
        </div>
      </div>
    `;
  }

  function checkAnswer(selectedIndex) {
    if (!quizStarted) return;

    nextBtn.disabled = false;
    nextBtn.classList.remove("opacity-50", "cursor-not-allowed");
    nextBtn.classList.add("cursor-pointer");

    const question = questions[currentQuestionIndex];
    const labels = document.querySelectorAll('.option-label');
    const radios = document.querySelectorAll('input[name="quiz-option"]');
    
    radios.forEach(radio => radio.disabled = true);

 
    
    if (selectedIndex === question.correct) {
      labels[selectedIndex].classList.remove('bg-gray-100', 'hover:bg-gray-200');
      labels[selectedIndex].classList.add('bg-green-500', 'text-white');
      score++;
      
    } else {
      labels[selectedIndex].classList.remove('bg-gray-100', 'hover:bg-gray-200');
      labels[selectedIndex].classList.add('bg-red-500', 'text-white');
      labels[question.correct].classList.remove('bg-gray-100', 'hover:bg-gray-200');
      labels[question.correct].classList.add('bg-green-500', 'text-white');

    }
  
}
  

  function showResult() {
    questionContainer.innerHTML = '';
    resultDiv.classList.remove('hidden');
    nextBtn.classList.add('hidden');
    resultDiv.innerHTML = `
      <h2 class="text-2xl font-bold mb-4 text-gray-800">Quiz Complete!</h2>
      <p class="text-lg mb-2 text-gray-700">Your score: ${score} out of ${questions.length}</p>
      <p class="text-lg mb-6 text-gray-700">Percentage: ${Math.round((score / questions.length) * 100)}%</p>
      <button onclick="resetQuiz()" class="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg transition duration-300">
        Try Again
      </button>
    `;
  }

  function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    }else{
        showResult();
    }
  }

  nextBtn.addEventListener("click", ()=>{
    if(currentQuestionIndex < questions.length){
        handleNextButton();
    }else{
        startQuiz();
    }
  })

  function resetQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    quizStarted = false;
    resultDiv.classList.add('hidden');
    startBtn.classList.remove('hidden');
    quizContent.classList.add('hidden');
    
  }
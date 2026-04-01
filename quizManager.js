class QuizManager {
    constructor(data, containerId) {
        this.data = data; // Les questions (JSON)
        this.container = document.getElementById(containerId);
        this.currentIndex = 0;
        this.score = 0;
    }

    // Lance le mini-jeu
    start() {
        this.currentIndex = 0;
        this.score = 0;
        this.renderQuestion();
    }

    // Génère le HTML d'une question
    renderQuestion() {
        const questionData = this.data.questions[this.currentIndex];
        
        // On vide le conteneur et on injecte le nouveau HTML
        this.container.innerHTML = `
            <div class="quiz-container">
                <div class="quiz-header">
                    <span class="question-number">Question ${this.currentIndex + 1}/${this.data.questions.length}</span>
                </div>
                
                <div class="quiz-image-frame">
                    <div class="quiz-image" style="background-image: url('${questionData.image}')"></div>
                </div>

                <h2 class="quiz-question-text">${questionData.question}</h2>

                <div class="quiz-options">
                    ${questionData.answers.map((answer, index) => `
                        <button class="quiz-answer-btn" onclick="currentQuiz.submitAnswer(${index})">
                            <span class="btn-letter">${String.fromCharCode(65 + index)}</span>
                            <span class="btn-text">${answer}</span>
                        </button>
                    `).join('')}
                </div>
            </div>
        `;
    }

    submitAnswer(selectedIndex) {
        const correctIndex = this.data.questions[this.currentIndex].correct;
        const buttons = document.querySelectorAll('.quiz-answer-btn');

        buttons.forEach(btn => btn.style.pointerEvents = 'none');

        if (selectedIndex === correctIndex) {
            buttons[selectedIndex].classList.add('correct');
            // Optionnel : ajouter un petit son de "clic" électronique
        } else {
            buttons[selectedIndex].classList.add('wrong');
            buttons[correctIndex].classList.add('correct');
            // Effet de tremblement sur l'écran si c'est faux
            this.container.classList.add('shake-effect');
            setTimeout(() => this.container.classList.remove('shake-effect'), 500);
        }

        setTimeout(() => {
            this.nextQuestion();
        }, 1500);
    }

    nextQuestion() {
        this.currentIndex++;
        if (this.currentIndex < this.data.questions.length) {
            this.renderQuestion();
        } else {
            this.showResult();
        }
    }

    showResult() {
        this.container.innerHTML = `
            <div class="quiz-result">
                <h2>Expérience Terminée</h2>
                <p class="final-score">Score : ${this.score} / ${this.data.questions.length}</p>
                <button class="retry-btn" onclick="location.reload()">Retour au Menu</button>
            </div>
        `;
    }
}
class QuizModule {
    constructor(config, onComplete, onError) {
        this.config = config; // Questions, images, etc.
        this.onComplete = onComplete; // Fonction à appeler quand le jeu est fini
        this.onError = onError;
        this.currentIndex = 0;
        this.container = document.getElementById('level-container');
    }

    init() {
        this.render();
    }

    render() {
        const q = this.config.questions[this.currentIndex];
        this.container.innerHTML = `
            <div class="quiz-box">
                <h2>${q.question}</h2>
                <img src="${q.image}" class="quiz-img">
                <div class="options">
                    ${q.answers.map((a, i) => `<button class="quiz-btn" onclick="activeGame.check(${i})">${a}</button>`).join('')}
                </div>
            </div>
        `;
    }

    check(index) {
        const currentQuestion = this.config.questions[this.currentIndex];
        
        // On vérifie la réponse AVANT d'incrémenter l'index
        if(index === currentQuestion.correct) {
            this.currentIndex++;
            
            if(this.currentIndex < this.config.questions.length) {
                this.render();
            } else {
                this.onComplete(); // Fin du module
            }
        } else {
            this.onError();
        }
    }
}
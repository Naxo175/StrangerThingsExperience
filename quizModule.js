class QuizModule {
    constructor(config, onComplete) {
        this.config = config; // Questions, images, etc.
        this.onComplete = onComplete; // Fonction à appeler quand le jeu est fini
        this.currentIndex = 0;
        this.container = document.getElementById('game-screen');
    }

    init() {
        this.render();
    }

    render() {
        const q = this.config.questions[this.currentIndex];
        this.container.innerHTML = `
            <div class="quiz-box">
                <h2>${q.question}</h2>
                <img src="${q.image}">
                <div class="options">
                    ${q.answers.map((a, i) => `<button class="quiz-btn" onclick="activeGame.check(${i})">${a}</button>`).join('')}
                </div>
            </div>
        `;
    }

    check(index) {
        if(index === this.config.questions[this.currentIndex].correct) {
            this.currentIndex++;
            if(this.currentIndex < this.config.questions.length) {
                this.render();
            } else {
                this.onComplete(); // On passe à l'étape suivante du niveau !
            }
        } else {
            alert("ERREUR DANS LA MATRICE...");
        }
    }
}
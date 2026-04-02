class TrueFalseModule {
    constructor(config, onComplete, onError) {
        this.config = config; // Contient la question, l'image et la réponse correcte (true/false)
        this.onComplete = onComplete;
        this.onError = onError;
        this.container = document.getElementById('level-container');
    }

    init() {
        this.render();
    }

    render() {
        this.container.innerHTML = `
            <div class="tf-box">
                <h2 class="tf-question">${this.config.question}</h2>
                
                ${this.config.image ? `<img src="${this.config.image}" class="tf-img">` : ''}
                
                <div class="tf-options">
                    <button class="st-btn-main tf-btn true" onclick="activeGame.check(true)">VRAI</button>
                    <button class="st-btn-main tf-btn false" onclick="activeGame.check(false)">FAUX</button>
                </div>
            </div>
        `;
    }

    check(userChoice) {
        if (userChoice === this.config.correct) {
            // Succès : on déclenche la suite
            this.onComplete();
        } else {
            this.onError();
        }
    }
}
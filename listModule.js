class ListModule {
    constructor(config, onComplete, onError) {
        this.config = config; // { title, answers: [] }
        this.onComplete = onComplete;
        this.onError = onError;
        this.container = null; 
        this.foundAnswers = [];
    }

    init() {
        this.render();
    }

    render() {
        this.container.innerHTML = `
            <div class="list-game">
                <h2 class="st-title">${this.config.title}</h2>
                
                <input type="text" id="list-input" placeholder="Entrée pour valider" autocomplete="off">
                
                <div class="list-stats">
                    Score : <span id="list-score">0</span> / ${this.config.answers.length}
                </div>

                <div class="answers-grid" id="answers-grid">
                    ${this.config.answers.map(() => `<div class="list-answer-slot">?</div>`).join('')}
                </div>
            </div>
        `;

        const input = document.getElementById('list-input');
        input.focus();

        // Gestion de la touche Entrée
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                this.handleGuess(e.target.value);
            }
        });
    }

    handleGuess(val) {
        const cleanVal = val.trim().toLowerCase();
        if (cleanVal === "") return;

        // On cherche si le mot est dans la liste et n'a pas encore été trouvé
        const matchIndex = this.config.answers.findIndex(ans => 
            ans.toLowerCase() === cleanVal && !this.foundAnswers.includes(ans)
        );

        const input = document.getElementById('list-input');

        if (matchIndex !== -1) {
            // BONNE RÉPONSE
            const correctAns = this.config.answers[matchIndex];
            this.foundAnswers.push(correctAns);
            this.updateDisplay();
            input.value = ""; // On vide l'input
            
            // Si tout est trouvé, on termine le module
            if (this.foundAnswers.length === this.config.answers.length) {
                setTimeout(() => this.onComplete(), 500);
            }
        } else {
            // MAUVAISE RÉPONSE (ou déjà trouvé)
            this.onError(); // Enlève une vie + effet shake via le moteur
            input.value = ""; // On vide l'input pour la prochaine tentative
        }
    }

    updateDisplay() {
        const slots = document.querySelectorAll('.list-answer-slot');
        // On remplit les slots dans l'ordre de découverte
        this.foundAnswers.forEach((ans, i) => {
            slots[i].innerText = ans;
            slots[i].classList.add('revealed');
        });
        document.getElementById('list-score').innerText = this.foundAnswers.length;
    }
}
let activeGame = null;

class GameEngine {
    constructor(levels) {
        this.levels = levels;
        this.container = document.getElementById('level-container');
        this.init();
    }

    init() {
        this.renderLevelsGrid();
        
        // Liaison du bouton "Démarrer" vers le sélecteur
        document.getElementById('start-btn').onclick = () => this.showStep('levels');
    }

    showStep(stepId) {
        document.querySelectorAll('.game-step').forEach(s => s.classList.remove('active'));
        document.getElementById(`step-${stepId}`).classList.add('active');
    }

    renderLevelsGrid() {
        const grid = document.getElementById('levels-grid');
        grid.innerHTML = ""; // On vide la grille

        this.levels.forEach((level, index) => {
            const card = document.createElement('div');
            card.className = 'level-card';
            card.innerHTML = `
                <div class="level-img" style="background-image: url('${level.thumbnail}')"></div>
                <div class="level-info">
                    <h3>${level.name}</h3>
                    <p>${level.description}</p>
                </div>
            `;
            card.onclick = () => this.startLevel(index);
            grid.appendChild(card);
        });
    }

    startLevel(index) {
        this.currentLevelIdx = index;
        this.currentStepIdx = 0;
        this.showStep('play');
        this.loadStep();
    }

    loadStep() {
        const step = this.levels[this.currentLevelIdx].steps[this.currentStepIdx];
        this.container.innerHTML = ""; // On vide la zone de jeu

        if (step.type === 'quiz') {
            activeGame = new QuizModule(step.data, () => this.nextStep());
        } else if (step.type === 'link') {
            activeGame = new LinkModule(step.data, () => this.nextStep());
        }
        activeGame.init();
    }

    nextStep() {
        this.currentStepIdx++;
        const level = this.levels[this.currentLevelIdx];

        if (this.currentStepIdx < level.steps.length) {
            this.loadStep();
        } else {
            // Au lieu de location.reload(), on utilise showStep
            this.container.innerHTML = `
                <div class="quiz-result">
                    <h2>CHAPITRE TERMINÉ</h2>
                    <button class="st-btn-main" onclick="engine.showStep('levels')">RETOUR AU MENU</button>
                </div>
            `;
        }
    }
}

// Initialisation globale
const engine = new GameEngine(LEVELS_CONFIG);
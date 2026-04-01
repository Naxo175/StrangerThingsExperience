let activeGame = null;

class GameEngine {
    constructor(levels) {
        this.levels = levels;
        this.currentLevelIdx = 0;
        this.currentStepIdx = 0;
        this.container = document.getElementById('game-screen');
    }

    startLevel(index) {
        this.currentLevelIdx = index;
        this.currentStepIdx = 0;
        this.loadStep();
    }

    loadStep() {
        const level = this.levels[this.currentLevelIdx];
        const step = level.steps[this.currentStepIdx];

        console.log(`Lancement de : ${level.name} - Étape ${this.currentStepIdx + 1}`);

        if (step.type === 'quiz') {
            activeGame = new QuizModule(step.data, () => this.nextStep());
        } else if (step.type === 'link') {
            activeGame = new LinkModule(step.data, () => this.nextStep());
        }

        activeGame.init();
        // else if (step.type === 'plateforme') { ... }
    }

    nextStep() {
        this.currentStepIdx++;
        const level = this.levels[this.currentLevelIdx];

        if (this.currentStepIdx < level.steps.length) {
            this.loadStep();
        } else {
            this.container.innerHTML = "<h1>NIVEAU TERMINÉ !</h1>";
        }
    }
}

// Lancement au clic sur le bouton d'accueil
const engine = new GameEngine(LEVELS_CONFIG);
document.getElementById('start-btn').addEventListener('click', () => {
    engine.startLevel(0);
});
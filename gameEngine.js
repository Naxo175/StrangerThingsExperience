let activeGame = null;

class GameEngine {
    constructor(levels) {
        this.levels = levels;
        this.container = document.getElementById('level-container');
        this.lives = 3;

        this.unlockedLevels = JSON.parse(localStorage.getItem('st_unlocked_levels')) || [0];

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
        grid.innerHTML = "";

        this.levels.forEach((level, index) => {
            const isUnlocked = this.unlockedLevels.includes(index);
            const card = document.createElement('div');
            
            // Ajout de la classe locked si besoin
            card.className = `level-card ${isUnlocked ? '' : 'locked'}`;
            
            card.innerHTML = `
                <div class="level-img" style="background-image: url('${level.thumbnail}')">
                    ${!isUnlocked ? '<div class="lock-icon">🔒</div>' : ''}
                </div>
                <div class="level-info">
                    <h3>${isUnlocked ? level.name : "?????"}</h3>
                    <p>${isUnlocked ? level.description : "Terminez le chapitre précédent pour débloquer"}</p>
                </div>
            `;

            if (isUnlocked) {
                card.onclick = () => this.startLevel(index);
            }
            grid.appendChild(card);
        });
    }

    startLevel(index) {
        this.currentLevelIdx = index;
        this.currentStepIdx = 0;
        this.lives = 3;
        this.showStep('play');
        this.loadStep();
    }

    loadStep() {
        const step = this.levels[this.currentLevelIdx].steps[this.currentStepIdx];
        this.container.innerHTML = `
            <div id="lives-display" class="lives-counter"></div>
            <div id="module-content"></div>
        `;

        this.updateLivesUI();
        const moduleContainer = document.getElementById('module-content');
        const onComplete = () => this.nextStep();
        const onError = () => this.handleError();

        if (step.type === 'quiz') {
            activeGame = new QuizModule(step.data, onComplete, onError);
        } else if (step.type === 'link') {
            activeGame = new LinkModule(step.data, onComplete, onError);
        } else if (step.type === 'truefalse') {
            activeGame = new TrueFalseModule(step.data, onComplete, onError);
        } else if (step.type === 'list') {
            activeGame = new ListModule(step.data, onComplete, onError);
        } else if (step.type === 'light') {
            activeGame = new LightModule(step.data, onComplete, onError);
        } else if (step.type === 'spot') {
            activeGame = new SpotModule(step.data, onComplete, onError);
        }
        
        
        activeGame.container = moduleContainer;
        activeGame.init();
    }

    nextStep() {
        const level = this.levels[this.currentLevelIdx];
        const currentStep = level.steps[this.currentStepIdx];

        // 1. Vérifier s'il y a une info à afficher pour l'étape qu'on vient de finir
        if (currentStep.info && !this.infoDisplayed) {
            this.showInfoPopup(currentStep.info);
            this.infoDisplayed = true; // Flag pour éviter de boucler sur l'info
            return; // On s'arrête ici, on ne passe pas encore à l'étape suivante
        }

        // 2. Si on arrive ici, soit pas d'info, soit on a déjà cliqué sur "Continuer"
        this.infoDisplayed = false;
        this.currentStepIdx++;

        if (this.currentStepIdx < level.steps.length) {
            this.loadStep();
        } else {
            const nextLevelIdx = this.currentLevelIdx + 1;
            if (nextLevelIdx < this.levels.length && !this.unlockedLevels.includes(nextLevelIdx)) {
                this.unlockedLevels.push(nextLevelIdx);
                localStorage.setItem('st_unlocked_levels', JSON.stringify(this.unlockedLevels));

                this.renderLevelsGrid();
            }

            this.container.innerHTML = `
                <div class="level-finished">
                    <h2>CHAPITRE TERMINÉ</h2>
                    <button class="st-btn-main" onclick="engine.showStep('levels')">CONTINUER</button>
                </div>
            `;
        }
    }

    handleError() {
        console.log(this.lives);
        this.lives--;
        this.updateLivesUI();

        // EFFET DE SECOUSSE (SHAKE)
        const moduleContainer = document.getElementById('module-content');
        moduleContainer.classList.add('shake');
        // On retire la classe après l'animation (500ms) pour pouvoir la réutiliser
        setTimeout(() => moduleContainer.classList.remove('shake'), 500);

        if (this.lives <= 0) {
            this.gameOver();
        }
    }

    updateLivesUI() {
        // On affichera les vies dans un petit conteneur
        const livesDisplay = document.getElementById('lives-display');
        if (livesDisplay) {
            livesDisplay.innerHTML = "❤️".repeat(this.lives);
        }
    }

    gameOver() {
        this.container.innerHTML = `
            <div class="level-finished">
                <h2 style="color: var(--st-red); font-size: 3rem;">GAME OVER</h2>
                <div style="display:flex; gap:20px; margin-top:30px;">
                    <button class="st-btn-main" onclick="engine.startLevel(${this.currentLevelIdx})">RÉESSAYER</button>
                    <button class="st-btn-main" onclick="engine.showStep('levels')">RETOUR AU MENU</button>
                </div>
            </div>
        `;
    }

    showInfoPopup(info) {
        this.container.innerHTML = `
            <div class="info-wrapper fade-in">
                <h1 class="info-congrats-title">BIEN JOUÉ !</h1>
                
                <div class="info-card">
                    ${info.image ? `<img src="${info.image}" class="info-img">` : ''}
                    <h2 class="st-title">${info.title || "LE SAVIEZ-VOUS ?"}</h2>
                    <p class="info-text">${info.text}</p>
                    <button class="st-btn-main" onclick="engine.nextStep()">CONTINUER</button>
                </div>
            </div>
        `;
    }
}

// Initialisation globale
const engine = new GameEngine(LEVELS_CONFIG);
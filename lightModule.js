class LightModule {
    constructor(config, onComplete, onError) {
        this.config = config; // { word: "RUN", speed: 800, alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZ" }
        this.onComplete = onComplete;
        this.onError = onError;
        this.container = null;
        this.isDisplaying = true; // Empêche de taper pendant que les lumières clignotent
    }

    init() {
        this.render();
        
        // On écoute une seule fois pour toute la durée de vie du module
        const input = document.getElementById('light-input');
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !this.isDisplaying) { // On vérifie qu'on n'est pas en train d'afficher
                this.handleGuess(e.target.value);
            }
        });

        setTimeout(() => this.playSequence(), 2000);
    }

    render() {
        this.container.innerHTML = `
            <div class="light-game">
                <h2 class="st-title">DÉCRYPTEZ LE MESSAGE TRANSMIS PAR WILL DEPUIS L'UPSIDE DOWN.</h2>
                
                <div class="light-wall-alphabet">
                    ${this.config.alphabet.split('').map(letter => `
                        <div class="light-node" id="light-${letter}">
                            <div class="light-bulb"></div>
                            <span class="light-letter">${letter}</span>
                        </div>
                    `).join('')}
                </div>

                <div class="light-input-zone">
                    <input type="text" id="light-input" placeholder="..." autocomplete="off" disabled>
                </div>
            </div>
        `;
    }

    async playSequence() {
        this.isDisplaying = true;
        const letters = this.config.word.toUpperCase().split('');
        
        for (const char of letters) {
            await this.flashLetter(char);
            await this.delay(this.config.speed / 2); // Pause entre deux lettres
        }

        this.isDisplaying = false;
        const input = document.getElementById('light-input');
        input.disabled = false;
        input.focus();
    }

    async flashLetter(char) {
        const el = document.getElementById(`light-${char}`);
        if (!el) return;

        el.classList.add('active');
        // Optionnel : ajouter un petit son de grésillement ici
        await this.delay(this.config.speed);
        el.classList.remove('active');
    }

    handleGuess(val) {
        if (val.trim().toUpperCase() === this.config.word.toUpperCase()) {
            this.onComplete();
        } else {
            // 1. Déclencher l'erreur (secousse + perte de vie via le moteur)
            this.onError();

            // 2. Préparer l'interface pour rejouer
            const input = document.getElementById('light-input');
            input.value = "";
            input.disabled = true; // Désactive l'input pendant le clignotement

            // 3. Rejouer la séquence après un court délai pour laisser l'animation de secousse finir
            setTimeout(() => {
                this.playSequence();
            }, 1000);
        }
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}
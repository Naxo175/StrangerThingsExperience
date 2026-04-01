class LinkModule {
    constructor(config, onComplete) {
        this.config = config;
        this.onComplete = onComplete;
        this.container = document.getElementById('level-container');
        this.selection = { left: null, right: null };
        this.userLinks = []; 
    }

    init() {
        this.render();
    }

    render() {
        this.container.innerHTML = `
            <div class="link-game">
                <h2>${this.config.question}</h2>
                
                <div class="link-main-wrapper">
                    <div class="column" id="col-left">
                        ${this.config.left.map(item => `
                            <div class="link-item ${this.isUsed(item) ? 'hidden' : ''} ${this.selection.left === item ? 'selected' : ''}" 
                                 onclick="activeGame.select('${item}', 'left')">${item}</div>
                        `).join('')}
                    </div>

                    <div class="column link-central-zone">
                        ${this.userLinks.map((pair, index) => `
                            <div class="link-pair-row" onclick="activeGame.deselectPair(${index})" title="Cliquer pour délier">
                                <div class="link-item used">${pair.left}</div>
                                <div class="link-item used">${pair.right}</div>
                            </div>
                        `).join('')}
                    </div>

                    <div class="column" id="col-right">
                        ${this.config.right.map(item => `
                            <div class="link-item ${this.isUsed(item) ? 'hidden' : ''} ${this.selection.right === item ? 'selected' : ''}" 
                                 onclick="activeGame.select('${item}', 'right')">${item}</div>
                        `).join('')}
                    </div>
                </div>

                <button class="validate-btn" onclick="activeGame.validate()">Terminer</button>
            </div>
        `;
    }

    isUsed(val) {
        return this.userLinks.some(p => p.left === val || p.right === val);
    }

    // NOUVELLE MÉTHODE : Délier un couple
    deselectPair(index) {
        // On retire le couple du tableau via son index
        this.userLinks.splice(index, 1);
        // On rafraîchit l'affichage : les éléments ne seront plus "used", donc plus "hidden"
        this.render();
    }

    select(value, side) {
        if (this.isUsed(value)) return;
        
        // Si on clique sur un élément déjà sélectionné, on le désélectionne
        if (this.selection[side] === value) {
            this.selection[side] = null;
        } else {
            this.selection[side] = value;
        }
        
        if (this.selection.left && this.selection.right) {
            this.userLinks.push({ left: this.selection.left, right: this.selection.right });
            this.selection = { left: null, right: null };
        }
        this.render();
    }

    validate() {
        let isCorrect = true;
        const totalPairsNeeded = Object.keys(this.config.pairs).length;

        if (this.userLinks.length !== totalPairsNeeded) {
            isCorrect = false;
        } else {
            this.userLinks.forEach(pair => {
                if (this.config.pairs[pair.left] !== pair.right) isCorrect = false;
            });
        }

        if (isCorrect) {
            this.onComplete();
        } else {
            alert("Certaines liaisons sont incorrectes. Vérifiez vos couples !");
            // On ne reset plus tout automatiquement, on laisse l'utilisateur corriger lui-même
        }
    }
}
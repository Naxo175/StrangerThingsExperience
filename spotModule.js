class SpotModule {
    constructor(config, onComplete, onError) {
        this.config = config;
        this.onComplete = onComplete;
        this.onError = onError;
        this.container = document.getElementById('level-container');
        this.foundIndices = []; // Stocke les index des différences trouvées
    }

    init() {
        this.render();
    }

    render() {
        this.container.innerHTML = `
            <div class="spot-game">
                <h2 class="st-title">${this.config.title}</h2>
                <p class="spot-count">Trouvées : ${this.foundIndices.length} / ${this.config.differences.length}</p>
                
                <div class="spot-images-container">
                    <div class="spot-img-wrapper normal">
                        <img src="${this.config.originalImage}" draggable="false">
                    </div>
                    
                    <div class="spot-img-wrapper upside" id="spot-target-area">
                        <img src="${this.config.editedImage}" draggable="false">
                        <div id="spot-markers"></div>
                    </div>
                </div>
            </div>
        `;

        document.getElementById('spot-target-area').onclick = (e) => this.handleImgClick(e);
    }

    handleImgClick(e) {
        const rect = e.currentTarget.getBoundingClientRect();
        // Calcul de la position du clic en pourcentage relatif à l'image
        const clickX = ((e.clientX - rect.left) / rect.width) * 100;
        const clickY = ((e.clientY - rect.top) / rect.height) * 100;
        
        // Debug
        console.log(`Coordonnées cliquées : { x: ${clickX.toFixed(2)}, y: ${clickY.toFixed(2)}, radius: 5 }`);

        let foundSomething = false;

        this.config.differences.forEach((diff, index) => {
            if (this.foundIndices.includes(index)) return;

            // Calcul de la distance (Théorème de Pythagore)
            const dist = Math.sqrt(Math.pow(clickX - diff.x, 2) + Math.pow(clickY - diff.y, 2));

            if (dist <= (diff.radius || 5)) {
                this.foundIndices.push(index);
                this.addMarker(diff.x, diff.y);
                foundSomething = true;
            }
        });

        if (foundSomething) {
            this.updateCounter();
            if (this.foundIndices.length === this.config.differences.length) {
                setTimeout(() => this.onComplete(), 1000);
            }
        } else {
            this.onError();
        }
    }

    addMarker(x, y) {
        const marker = document.createElement('div');
        marker.className = 'spot-marker';
        marker.style.left = x + '%';
        marker.style.top = y + '%';
        document.getElementById('spot-markers').appendChild(marker);
    }

    updateCounter() {
        const el = document.querySelector('.spot-count');
        if (el) el.innerText = `Trouvées : ${this.foundIndices.length} / ${this.config.differences.length}`;
    }
}
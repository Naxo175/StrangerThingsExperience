class Particle {
    constructor(canvasWidth, canvasHeight) {
        this.canvasWidth = canvasWidth;
        this.canvasHeight = canvasHeight;
        this.reset();
    }

    reset() {
        this.x = Math.random() * this.canvasWidth;
        this.y = Math.random() * this.canvasHeight;
        this.size = Math.random() * 2 + 0.5; // Taille entre 0.5 et 2.5px
        this.speedX = Math.random() * 0.5 - 0.25; // Dérive latérale légère
        this.speedY = Math.random() * 0.4 + 0.1;  // Descente lente
        this.opacity = Math.random() * 0.5 + 0.2;
    }

    update() {
        this.y += this.speedY;
        this.x += this.speedX;

        // Si la particule sort de l'écran, on la remet en haut
        if (this.y > this.canvasHeight) {
            this.y = -10;
            this.x = Math.random() * this.canvasWidth;
        }
        if (this.x > this.canvasWidth || this.x < 0) {
            this.speedX *= -1;
        }
    }

    draw(ctx) {
        ctx.fillStyle = `rgba(200, 220, 255, ${this.opacity})`; // Blanc bleuté
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

const canvas = document.getElementById('upside-down-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
const particleCount = 100;

function initParticles() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    particles = [];
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle(canvas.width, canvas.height));
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    particles.forEach(p => {
        p.update();
        p.draw(ctx);
    });
    
    requestAnimationFrame(animate);
}

// Redimensionner si la fenêtre change
window.addEventListener('resize', initParticles);

// Lancement
initParticles();
animate();
const introOverlay = document.getElementById('intro-overlay');
const readyBtn = document.getElementById('ready-btn');
const themeMusic = document.getElementById('st-theme');

// Étape 1 : Clic sur "Prêt"
readyBtn.addEventListener('click', () => {
    // On lance la musique (obligatoire suite à une action utilisateur)
    themeMusic.play();
    
    // On peut baisser un peu le volume au début si on veut
    themeMusic.volume = 0.5;

    // On fait disparaître l'écran d'intro
    introOverlay.classList.add('fade-out');
    
    // On peut aussi déclencher l'animation du logo ici si on veut qu'elle 
    // ne commence QUE quand l'utilisateur est "prêt"
});

// Étape 2 : Ton code précédent pour le bouton "Démarrer l'expérience"
const startBtn = document.getElementById('start-btn');
startBtn.addEventListener('click', () => {
    // On peut monter le volume au max pour l'expérience
    themeMusic.volume = 1.0;
    
    document.body.classList.add('flash-effect');
    startBtn.textContent = "CONNEXION...";
    
    setTimeout(() => {
        document.body.classList.remove('flash-effect');
        // Redirection ou suite...
    }, 400);
});

// --- EFFET DE PARTICULES (LE MONDE À L'ENVERS) ---
const canvas = document.getElementById('upside-down-spores');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particlesArray = [];
const numberOfParticles = 120; // Nombre de particules à l'écran

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 3 + 0.5; // Taille de la particule
        this.speedX = Math.random() * 1 - 0.5; // Déplacement horizontal
        this.speedY = Math.random() * -1 - 0.2; // Déplacement vers le haut (flottaison)
    }
    
    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Si la particule sort de l'écran par le haut, elle réapparaît en bas
        if (this.y < 0) {
            this.y = canvas.height;
            this.x = Math.random() * canvas.width;
        }
        // Si elle sort sur les côtés
        if (this.x < 0) this.x = canvas.width;
        if (this.x > canvas.width) this.x = 0;
    }
    
    draw() {
        ctx.fillStyle = 'rgba(180, 190, 255, 0.6)'; // Couleur blanc-bleuté (cendres)
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function init() {
    for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
    }
    requestAnimationFrame(animate);
}

init();
animate();

// Redimensionnement dynamique du canvas si on change la taille de la fenêtre
window.addEventListener('resize', function() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

startBtn.addEventListener('click', () => {
    // Ajoute la classe d'éclair
    document.body.classList.add('flash-effect');
    
    // Change le texte du bouton avec un effet rétro
    startBtn.textContent = "CONNEXION...";
    startBtn.style.pointerEvents = "none"; // Empêche le double clic
    
    // Retire la classe d'éclair après l'animation (400ms)
    setTimeout(() => {
        document.body.classList.remove('flash-effect');
        
        // C'est ici que tu pourras ajouter ta redirection vers la page suivante
        // window.location.href = "page_suivante.html";
    }, 400);
});
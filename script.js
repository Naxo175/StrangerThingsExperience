/**
 * STRANGER THINGS - EXPÉRIENCE
 * Script nettoyé et optimisé
 */

// --- SÉLECTEURS ---
const introOverlay = document.getElementById('intro-overlay');
const readyBtn = document.getElementById('ready-btn');
const startBtn = document.getElementById('start-btn');
const heroSection = document.getElementById('hero-section');
const mainMenu = document.getElementById('main-menu');
const themeMusic = document.getElementById('menu-music');
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');

// --- CONFIGURATION PARTICULES ---
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
const particlesArray = [];
const numberOfParticles = 120;

// --- LOGIQUE D'INTRODUCTION (Écran "Prêt") ---
readyBtn.addEventListener('click', () => {
    // Gestion du son
    if(themeMusic) print("HEY")
        else print("hooo");
    themeMusic.play();
    themeMusic.volume = 0.5;

    // Transition visuelle
    introOverlay.classList.add('intro-fade-out');
});

// --- LOGIQUE DU BOUTON DÉMARRER (Transition vers le Menu) ---
startBtn.addEventListener('click', () => {
    startBtn.style.pointerEvents = "none";
    startBtn.textContent = "CONNEXION...";
    themeMusic.volume = 1.0;
    document.body.classList.add('flash-effect');

    setTimeout(() => {
        document.body.classList.remove('flash-effect');
        heroSection.classList.add('shift-up');
        mainMenu.classList.add('visible');

        // AJOUTE CETTE LIGNE ICI :
        if (typeof initMenuEvents === "function") {
            initMenuEvents();
        }
    }, 600);
});

// --- SYSTÈME DE PARTICULES (Upside Down) ---
class Particle {
    constructor() {
        this.init();
    }

    init() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 3 + 0.5;
        this.speedX = Math.random() * 1 - 0.5;
        this.speedY = Math.random() * -1 - 0.2;
    }
    
    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Recyclage des particules
        if (this.y < 0) {
            this.y = canvas.height;
            this.x = Math.random() * canvas.width;
        }
        if (this.x < 0) this.x = canvas.width;
        if (this.x > canvas.width) this.x = 0;
    }
    
    draw() {
        ctx.fillStyle = 'rgba(180, 190, 255, 0.6)';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function initParticles() {
    for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particlesArray.forEach(particle => {
        particle.update();
        particle.draw();
    });
    requestAnimationFrame(animateParticles);
}

// --- INITIALISATION & ÉVÉNEMENTS FENÊTRE ---
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

initParticles();
animateParticles();
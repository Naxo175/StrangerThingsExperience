// Récupérer les éléments HTML
const introOverlay = document.getElementById('intro-overlay');
const readyBtn = document.getElementById('ready-btn');
const themeMusic = document.getElementById('menu-music');
const logo = document.querySelector('.st-logo');

// Quand le bouton "Prêt" est cliqué
readyBtn.addEventListener('click', () => {
    themeMusic.play(); // Jouer la musique du menu
    introOverlay.classList.add('intro-fade-out'); // Faire disparaître l'écran d'intro
    logo.classList.add('animate'); // Ajouter les animations au logo
});
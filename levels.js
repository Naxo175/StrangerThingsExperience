const ST_LEVELS = {
    hawkins_1983: {
        title: "Hawkins 1983",
        type: "quiz",
        questions: [
            {
                question: "Quel matricule est tatoué sur le poignet de la jeune fille mystérieuse ?",
                image: "img/quiz/eleven_tattoo.jpg", // Assure-toi d'avoir ces images
                answers: ["001", "011", "008"],
                correct: 1
            },
            {
                question: "Quel est l'aliment préféré d'Eleven qu'elle vole au supermarché ?",
                image: "img/quiz/eggos.jpg",
                answers: ["Des frites", "Des gaufres Eggo", "Des donuts"],
                correct: 1
            },
            {
                question: "Comment s'appelle la dimension sombre où Will est prisonnier ?",
                image: "img/quiz/upside_down.jpg",
                answers: ["Le Monde à l'Envers", "Le Néant", "L'Ombre"],
                correct: 0
            }
        ]
    }
};

let currentQuiz;

// 2. Fonction pour lancer un niveau
function startLevel(levelKey) {
    const levelData = ST_LEVELS[levelKey];
    const menuGrid = document.querySelector('.grid-container');
    
    // Animation de sortie de la grille
    menuGrid.style.opacity = '0';
    menuGrid.style.transform = 'scale(0.9)';
    menuGrid.style.transition = 'all 0.5s ease';

    setTimeout(() => {
        // On vide le menu et on injecte le conteneur du quiz
        mainMenu.innerHTML = '<div id="quiz-engine"></div>';
        
        // Initialisation et lancement
        currentQuiz = new QuizManager(levelData, 'quiz-engine');
        currentQuiz.start();
    }, 500);
}

// 3. Liaison avec les clics sur les cartes du menu
function initMenuEvents() {
    const items = document.querySelectorAll('.menu-item');
    
    // On lie le premier item au niveau Hawkins 1983
    if(items[0]) {
        items[0].addEventListener('click', () => startLevel('hawkins_1983'));
    }
    
    // On peut ajouter les autres ici plus tard
}

// Appelle cette fonction après avoir rendu le menu visible
// Dans ton écouteur startBtn.addEventListener...
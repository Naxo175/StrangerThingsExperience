const LEVELS_CONFIG = [
    {
        name: "Chapitre 1",
        description: "La disparition de Will Byers",
        thumbnail: "img/level1/thumbnail.png",
        steps:
        [
            {
                type: "quiz",
                data:
                {
                    question: "À quel jeu Mike, Will, Lucas et Dustin jouent-ils dans le sous-sol ?",
                    image: "img/level1/quiz1.png",
                    answers: ["Monopoly", "Donjons & Dragons", "Risk"],
                    correct: 1
                }
            },
            {
                type: "spot",
                data:
                {
                    title: "Will part se cacher dans la cabane. Trouve les 2 différences.",
                    originalImage: "img/level1/spot_original.png",
                    editedImage: "img/level1/spot_edited.png",
                    differences:
                    [
                        { x: 60, y: 73.5, radius: 5 }, // Position en % et rayon de tolérance
                        { x: 12.8, y: 46.2, radius: 10 }
                    ]
                }
            },
            {
                type: "truefalse",
                data:
                {
                    question: "Le lendemain, Joyce Byers appelle-t-elle Karen Wheeler pour savoir si Will a dormi là-bas ?",
                    image: "img/level1/truefalse.png",
                    correct: true
                }
            },
            {
                type: "list",
                data:
                {
                    title: "Citer tout le groupe des enfants.",
                    answers: ["Mike", "Will", "Dustin", "Lucas"]
                }
            },
            {
                type:"quiz",
                data:
                {
                    question: "Quel personnage Eleven va-t-elle rencontrer en premier ?",
                    image: "img/level1/quiz2.png",
                    answers: ["Benny", "Mike", "Hopper"],
                    correct: 0
                }
            }
        ]
    },
    {
        name: "Chapitre 2",
        description: "Le barjot de Maple Street",
        thumbnail: "img/level2/thumbnail.png",
        steps:
        [
            {
                type: "truefalse",
                data:
                {
                    question: "En construction. Mettre vrai.",
                    image: "img/level2/lab_escape.png",
                    correct: true
                }
            }
        ]
    },
    {
        name: "Stranger Things 1",
        description: "Toute la saison 1",
        thumbnail: "img/level3/thumbnail.png",
        steps:
        [
            {
                type: "quiz",
                data:
                {
                    question: "Qu'est-ce qui s'échappe du Laboratoire d'Hawkins lors de la toute première scène ?",
                    image: "img/level3/lab_inside.png",
                    answers: ["Un agent Russe", "Le Demogorgon", "Eleven"],
                    correct: 1
                }
            },
            {
                type: "list",
                data:
                {
                    title: "Citer les 4 membres originaux du groupe des enfants.",
                    answers: ["Mike", "Will", "Dustin", "Lucas"]
                }
            },
            {
                type: "truefalse",
                data:
                {
                    question: "Les garçons trouvent-ils Eleven près de l'endroit où le vélo de Will a été abandonné ?",
                    image: "img/level3/eleven_forest.png",
                    correct: true
                }
            },
            {
                type: "spot",
                data:
                {
                    title: "Trouve les 3 différences.",
                    originalImage: "img/level3/pool_normal.png",
                    editedImage: "img/level3/pool_upsidedown.png",
                    differences: [
                        { x: 94.7, y: 39.5, radius: 5 },
                        { x: 39.4, y: 37.1, radius: 4 }
                    ]
                }
            },
            {
                type: "light",
                data:
                {
                    word: "RUN",
                    speed: 400,
                    alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
                },
                info:
                {
                    title: "Le mur de Joyce",
                    text: "Will utilise les lumières pour prévenir sa mère du danger imminent."
                }
            },
            {
                type: "link",
                data:
                {
                    question: "Relier chaque personnage à son lien avec le Laboratoire.",
                    left: ["011", "Terry Ives", "Dr. Brenner"],
                    right: ["Sujet principal", "Mère biologique", "Le 'Papa'"],
                    pairs: {
                        "011": "Sujet principal",
                        "Terry Ives": "Mère biologique",
                        "Dr. Brenner": "Le Papa"
                    }
                }
            },
            {
                type: "quiz",
                data:
                {
                    question: "Quelle est la couleur de la robe que Mike donne à Eleven pour la déguiser ?",
                    image: "img/level3/eleven_dress.png",
                    answers: ["Bleu ciel", "Rose", "Jaune"],
                    correct: 1
                }
            },
            {
                type: "quiz",
                data:
                {
                    question: "Comment Eleven parvient-elle à vaincre le Demogorgon au collège ?",
                    image: "img/level3/school_battle.png",
                    answers: ["Avec un lance-pierre", "En utilisant la télékinésie", "En l'enfermant dans une cage"],
                    correct: 1
                }
            },
            {
                type: "truefalse",
                data:
                {
                    question: "À la fin de la saison, voit-on Will recracher une limace dans le lavabo ?",
                    image: "img/level3/will_sink.png",
                    correct: true
                }
            }
        ]
    }
];
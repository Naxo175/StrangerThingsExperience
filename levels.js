const LEVELS_CONFIG = [
    {
        name: "Chapitre 1",
        description: "Les personnages",
        thumbnail: "img/thumb_ch1.png",
        steps:
        [
            {
                type: 'light',
                data:
                {
                    word: "RUN",
                    speed: 500,
                    alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
                },
                info:
                {
                    title: "Les guirlandes de Joyce",
                    text: "Dans l'épisode 2, Joyce Byers installe des guirlandes dans toute sa maison pour communiquer avec son fils Will.",
                    image: "img/alphabet_wall.png"
                }
            },
            {
                type: 'quiz',
                data:
                {
                    questions:
                    [
                        {
                            question: "Qui est-ce ?",
                            image: "img/dustin.jpg",
                            answers: ["Will", "Dustin", "Un Demogorgon"],
                            correct: 1
                        }
                    ]
                },
                info:
                {
                    title: "Dustin Henderson",
                    text: "Dustin est le scientifique du groupe des enfants.",
                    image: "img/dustin.jpg"
                }
            },
            {
                type: 'list',
                data:
                {
                    title: "Trouver tout le groupe des enfants",
                    answers: ["Mike", "Dustin", "Lucas", "Will", "Eleven"]
                },
                info:
                {
                    title: "Le saviez-vous ?",
                    text: "Dustin Henderson est le diplomate du groupe. Son lien avec le Dart (un jeune Demodog) a été crucial lors de la saison 2.",
                    image: "img/dustin.jpg" // Optionnel
                }
            },
            {
                type: 'quiz',
                data:
                {
                    questions:
                    [
                        {
                            question: "Qui est-ce ?",
                            image: "img/hopper.png",
                            answers: ["Joyce Byers", "Murray Bauman", "Hopper"],
                            correct: 2
                        }
                    ]
                }
            },
            {
                type: 'link',
                data:
                {
                    question: "Former les couples.",
                    left: ["Mike", "Nancy", "Joyce"],
                    right: ["Jonathan", "Hopper", "Onze"],
                    pairs:
                    {
                        "Mike": "Onze",
                        "Nancy": "Jonathan",
                        "Joyce": "Hopper"
                    }
                },
                info:
                {
                    title: "Le saviez-vous ?",
                    text: "Dustin Henderson est le diplomate du groupe. Son lien avec le Dart (un jeune Demodog) a été crucial lors de la saison 2.",
                    image: "img/dustin.jpg" // Optionnel
                }
            }
        ]
    },
    {
        name: "Chapitre 2",
        description: "L'Upside Down",
        thumbnail: "img/thumb_ch2.png",
        steps: [
            {
                type: 'light',
                data:
                {
                    word: "hjjelsj",
                    speed: 300,
                    alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
                }
            },
            {
                type: 'truefalse',
                data:
                {
                    question: "Eleven a-t-elle ouvert le portail en 1983 ?",
                    image: "img/eleven_portal.png",
                    correct: true
                }
            }
        ]
    },
    {
        name: "Chapitre 3",
        description: "L'eee Down",
        thumbnail: "img/thumb_ch2.png",
        steps: [
            {
                type: 'truefalse',
                data:
                {
                    question: "Eleven a-t-elle ouvert le portail en 1983 ?",
                    image: "img/casque.png",
                    correct: true
                }
            }
        ]
    },
    {
        name: "Chapitre 4",
        description: "56788",
        thumbnail: "img/thumb_ch2.png",
        steps: [
            {
                type: 'truefalse',
                data:
                {
                    question: "Faux",
                    image: "img/eleven_portal.png",
                    correct: false
                }
            }
        ]
    },
    {
        name: "Chapitre 4",
        description: "56788",
        thumbnail: "img/thumb_ch2.png",
        steps: [
            {
                type: 'truefalse',
                data:
                {
                    question: "Faux",
                    image: "img/eleven_portal.png",
                    correct: false
                }
            }
        ]
    },
    {
        name: "Chapitre 4",
        description: "56788",
        thumbnail: "img/thumb_ch2.png",
        steps: [
            {
                type: 'truefalse',
                data:
                {
                    question: "Faux",
                    image: "img/eleven_portal.png",
                    correct: false
                }
            }
        ]
    },
    {
        name: "Chapitre 4",
        description: "56788",
        thumbnail: "img/thumb_ch2.png",
        steps: [
            {
                type: 'truefalse',
                data:
                {
                    question: "Faux",
                    image: "img/eleven_portal.png",
                    correct: false
                }
            }
        ]
    },
    {
        name: "Chapitre 4",
        description: "56788",
        thumbnail: "img/thumb_ch2.png",
        steps: [
            {
                type: 'truefalse',
                data:
                {
                    question: "Faux",
                    image: "img/eleven_portal.png",
                    correct: false
                }
            }
        ]
    },
    {
        name: "Chapitre 4",
        description: "56788",
        thumbnail: "img/thumb_ch2.png",
        steps: [
            {
                type: 'truefalse',
                data:
                {
                    question: "Faux",
                    image: "img/eleven_portal.png",
                    correct: false
                }
            }
        ]
    },
    {
        name: "Chapitre 4",
        description: "56788",
        thumbnail: "img/thumb_ch2.png",
        steps: [
            {
                type: 'truefalse',
                data:
                {
                    question: "Faux",
                    image: "img/eleven_portal.png",
                    correct: false
                }
            }
        ]
    },
    {
        name: "Chapitre 4",
        description: "56788",
        thumbnail: "img/thumb_ch2.png",
        steps: [
            {
                type: 'truefalse',
                data:
                {
                    question: "Faux",
                    image: "img/eleven_portal.png",
                    correct: false
                }
            }
        ]
    },
    {
        name: "Chapitre 4",
        description: "56788",
        thumbnail: "img/thumb_ch2.png",
        steps: [
            {
                type: 'truefalse',
                data:
                {
                    question: "Faux",
                    image: "img/eleven_portal.png",
                    correct: false
                }
            }
        ]
    },
    {
        name: "Chapitre 4",
        description: "56788",
        thumbnail: "img/thumb_ch2.png",
        steps: [
            {
                type: 'truefalse',
                data:
                {
                    question: "Faux",
                    image: "img/eleven_portal.png",
                    correct: false
                }
            }
        ]
    },
    {
        name: "Chapitre 4",
        description: "56788",
        thumbnail: "img/thumb_ch2.png",
        steps: [
            {
                type: 'truefalse',
                data:
                {
                    question: "Faux",
                    image: "img/eleven_portal.png",
                    correct: false
                }
            }
        ]
    },
    {
        name: "Chapitre 4",
        description: "56788",
        thumbnail: "img/thumb_ch2.png",
        steps: [
            {
                type: 'truefalse',
                data:
                {
                    question: "Faux",
                    image: "img/eleven_portal.png",
                    correct: false
                }
            }
        ]
    },
    {
        name: "Chapitre 4",
        description: "56788",
        thumbnail: "img/thumb_ch2.png",
        steps: [
            {
                type: 'truefalse',
                data:
                {
                    question: "Faux",
                    image: "img/eleven_portal.png",
                    correct: false
                }
            }
        ]
    },
    {
        name: "Chapitre 4",
        description: "56788",
        thumbnail: "img/thumb_ch2.png",
        steps: [
            {
                type: 'truefalse',
                data:
                {
                    question: "Faux",
                    image: "img/eleven_portal.png",
                    correct: false
                }
            }
        ]
    },
    {
        name: "Chapitre 4",
        description: "56788",
        thumbnail: "img/thumb_ch2.png",
        steps: [
            {
                type: 'truefalse',
                data:
                {
                    question: "Faux",
                    image: "img/eleven_portal.png",
                    correct: false
                }
            }
        ]
    },
    {
        name: "Chapitre 4",
        description: "56788",
        thumbnail: "img/thumb_ch2.png",
        steps: [
            {
                type: 'truefalse',
                data:
                {
                    question: "Faux",
                    image: "img/eleven_portal.png",
                    correct: false
                }
            }
        ]
    },
    {
        name: "Chapitre 4",
        description: "56788",
        thumbnail: "img/thumb_ch2.png",
        steps: [
            {
                type: 'truefalse',
                data:
                {
                    question: "Faux",
                    image: "img/eleven_portal.png",
                    correct: false
                }
            }
        ]
    }
];
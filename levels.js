const LEVELS_CONFIG = [
    {
        name: "Chapitre 1",
        description: "Les personnages",
        thumbnail: "thumb_ch1.png",
        steps: [
            { type: 'quiz', data: { questions: [{ question: "Qui est-ce ?", image: "dustin.jpg", answers: ["Will", "Dustin", "Un Demogorgon"], correct: 1 }] } },
            { type: 'quiz', data: { questions: [{ question: "Qui est-ce ?", image: "hopper.png", answers: ["Joyce Byers", "Murray Bauman", "Hopper"], correct: 2 }] } },
            {
                type: 'link',
                data: {
                    question: "Former les couples.",
                    left: ["Mike", "Nancy", "Joyce"],
                    right: ["Jonathan", "Hopper", "Onze"],
                    pairs: {
                        "Mike": "Onze",
                        "Nancy": "Jonathan",
                        "Joyce": "Hopper"
                    }
                }
            }
        ]
    },
    {
        name: "Chapitre 2",
        description: "L'Upside Down",
        thumbnail: "thumb_ch2.png",
        steps: [
            { type: 'quiz', data: { questions: [{ question: "Salsifie", answers: ["Baba", "au", "rhum!"], correct: 2 }] } },
            { type: 'quiz', data: { questions: [{ question: "Salsifie2", answers: ["Baba", "au!", "rhum"], correct: 1 }] } },
            // { type: 'memory', data: { ... } },
            // { type: 'quiz', data: { ... } }
        ]
    }
];
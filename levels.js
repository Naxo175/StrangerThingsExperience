const LEVELS_CONFIG = [
    {
        name: "Niveau 1 : Hawkins",
        steps: [
            { type: 'quiz', data: { questions: [{question: "Nom du gamin ?", image: "logo.png", answers: ["Will", "Dustin"], correct: 0}] } },
            { type: 'quiz', data: { questions: [{question: "Nom du gamin ?", image: "casque.png", answers: ["Will", "Dustin", "Barbie"], correct: 2}] } },
            { 
                type: 'link', 
                data: { 
                    question: "Formez les couples célèbres :",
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
        name: "Niveau 2 : Le Monde à l'Envers",
        steps: [
            { type: 'quiz', data: { questions: [{question: "Salsifie", answers: ["Baba", "au", "rhum"], correct: 2}] } },
            // { type: 'memory', data: { ... } },
            // { type: 'quiz', data: { ... } }
        ]
    }
];
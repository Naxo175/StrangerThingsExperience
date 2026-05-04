class QuizModule {
    constructor(config, onComplete, onError) {
        this.config = config;
        this.onComplete = onComplete;
        this.onError = onError;
        this.container = document.getElementById('level-container');
    }

    init() {
        this.render();
    }

    render() {
        this.container.innerHTML = `
            <div class="quiz-box">
                <h2>${this.config.question}</h2>
                <img src="${this.config.image}" class="quiz-img">
                <div class="options">
                    ${this.config.answers.map((a, i) => `<button class="quiz-btn" onclick="activeGame.check(${i})">${a}</button>`).join('')}
                </div>
            </div>
        `;
    }

    check(index) {
        if(index === this.config.correct) {
            this.onComplete();
        } else {
            this.onError();
        }
    }
}
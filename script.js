// ADVANCED COLOR MATCH GAME
class AdvancedColorGame {
    constructor() {
        this.colors = [];
        this.targetColor = null;
        this.score = 0;
        this.streak = 0;
        this.gameActive = true;
        this.currentDifficulty = 'medium';
        this.timeout = null;

        this.initializeGame();
        this.createParticles();
    }

    initializeGame() {
        this.setupEventListeners();
        this.startNewRound();
    }

    setupEventListeners() {
        // Hint button
        document.getElementById('hintBtn').addEventListener('click', () => {
            this.giveHint();
        });

        // Skip button
        document.getElementById('skipBtn').addEventListener('click', () => {
            this.skipRound();
        });

        // Difficulty buttons
        document.querySelectorAll('.difficulty-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.setDifficulty(e.target.dataset.difficulty);
            });
        });
    }

    setDifficulty(difficulty) {
        this.currentDifficulty = difficulty;
        document.querySelectorAll('.difficulty-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        event.target.classList.add('active');
        this.startNewRound();
    }

    startNewRound() {
        this.generateColors();
        this.pickTargetColor();
        this.createColorGrid();
        this.updateDisplay();
        this.gameActive = true;

        this.showMessage('<i class="fas fa-mouse-pointer"></i> Select the matching color', '#4ecdc4');

        // Auto-advance after 10 seconds if no selection
        clearTimeout(this.timeout);
        this.timeout = setTimeout(() => this.skipRound(), 10000);
    }

    generateColors() {
        this.colors = [];
        const count = this.currentDifficulty === 'easy' ? 3 :
            this.currentDifficulty === 'medium' ? 6 : 9;

        for (let i = 0; i < count; i++) {
            this.colors.push(this.getRandomColor());
        }
    }

    getRandomColor() {
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);
        return `rgb(${r}, ${g}, ${b})`;
    }

    pickTargetColor() {
        const randomIndex = Math.floor(Math.random() * this.colors.length);
        this.targetColor = this.colors[randomIndex];
    }

    createColorGrid() {
        const colorGrid = document.getElementById('colorGrid');
        colorGrid.innerHTML = '';

        this.colors.forEach((color) => {
            const colorBox = document.createElement('div');
            colorBox.className = 'color-box';
            colorBox.style.backgroundColor = color;
            colorBox.dataset.color = color;

            colorBox.addEventListener('click', () => {
                if (this.gameActive) {
                    this.checkGuess(color);
                }
            });

            colorGrid.appendChild(colorBox);
        });
    }

    checkGuess(selectedColor) {
        if (!this.gameActive) return;

        this.gameActive = false;
        clearTimeout(this.timeout);

        if (selectedColor === this.targetColor) {
            // Correct guess
            this.score++;
            this.streak++;
            this.showMessage('<i class="fas fa-check-circle"></i> Perfect match!', '#43e97b');
            this.celebrate();
            this.createConfetti();

            // Auto-advance to next round after 1.5 seconds
            setTimeout(() => this.startNewRound(), 1500);
        } else {
            // Wrong guess
            this.streak = 0;
            this.showMessage('<i class="fas fa-times-circle"></i> Try again!', '#fa709a');
            this.hideIncorrectColor(selectedColor);

            // Re-enable game after 1 second
            setTimeout(() => {
                this.gameActive = true;
                this.timeout = setTimeout(() => this.skipRound(), 10000);
            }, 1000);
        }

        this.updateDisplay();
    }

    showMessage(text, color) {
        const messageElement = document.getElementById('message');
        messageElement.innerHTML = text;
        messageElement.style.background = color;
    }

    hideIncorrectColor(color) {
        const colorBoxes = document.querySelectorAll('.color-box');
        colorBoxes.forEach(box => {
            if (box.dataset.color === color) {
                box.style.opacity = '0.3';
                box.style.pointerEvents = 'none';
                box.classList.add('incorrect');
            }
        });
    }

    celebrate() {
        const colorBoxes = document.querySelectorAll('.color-box');
        colorBoxes.forEach(box => {
            box.style.backgroundColor = this.targetColor;
            box.classList.add('correct');
        });

        document.getElementById('targetColor').classList.add('correct');
    }

    giveHint() {
        const similarBoxes = this.findSimilarColors();
        if (similarBoxes.length > 0) {
            similarBoxes.forEach(box => {
                box.style.boxShadow = '0 0 20px rgba(255, 255, 255, 0.6)';
            });

            this.showMessage('<i class="fas fa-lightbulb"></i> Hint: Similar colors highlighted', '#ffd93d');

            setTimeout(() => {
                similarBoxes.forEach(box => {
                    box.style.boxShadow = '';
                });
            }, 2000);
        }
    }

    findSimilarColors() {
        const boxes = Array.from(document.querySelectorAll('.color-box'));
        return boxes.filter(box => {
            return box.dataset.color !== this.targetColor;
        }).slice(0, 2);
    }

    skipRound() {
        if (!this.gameActive) return;

        this.gameActive = false;
        clearTimeout(this.timeout);

        this.showMessage('<i class="fas fa-forward"></i> Round skipped', '#a8a8a8');

        // Auto-advance to next round after 1 second
        setTimeout(() => this.startNewRound(), 1000);
    }

    updateDisplay() {
        // Update target color display
        document.getElementById('targetColor').style.backgroundColor = this.targetColor;
        document.getElementById('rgbValue').textContent = this.targetColor.toUpperCase();

        // Convert RGB to HEX
        const rgb = this.targetColor.match(/\d+/g);
        const hex = '#' + rgb.map(x => {
            const hex = parseInt(x).toString(16);
            return hex.length === 1 ? '0' + hex : hex;
        }).join('');
        document.getElementById('hexValue').textContent = hex;

        // Update stats
        document.getElementById('score').textContent = this.score;
        document.getElementById('streak').textContent = this.streak;
    }

    createParticles() {
        const container = document.getElementById('particles');
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.cssText = `
                width: ${Math.random() * 20 + 5}px;
                height: ${Math.random() * 20 + 5}px;
                top: ${Math.random() * 100}%;
                left: ${Math.random() * 100}%;
                background: rgba(255, 255, 255, ${Math.random() * 0.2});
                animation-duration: ${Math.random() * 10 + 5}s;
                animation-delay: ${Math.random() * 5}s;
            `;
            container.appendChild(particle);
        }
    }

    createConfetti() {
        const canvas = document.getElementById('confettiCanvas');
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const confetti = [];
        const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3'];

        for (let i = 0; i < 50; i++) {
            confetti.push({
                x: Math.random() * canvas.width,
                y: -20,
                width: Math.random() * 10 + 5,
                height: Math.random() * 10 + 5,
                speed: Math.random() * 5 + 2,
                color: colors[Math.floor(Math.random() * colors.length)],
                rotation: Math.random() * 360,
                rotationSpeed: Math.random() * 10 - 5
            });
        }

        let animationId;
        const animateConfetti = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            let stillFalling = false;

            confetti.forEach(particle => {
                ctx.save();
                ctx.translate(particle.x, particle.y);
                ctx.rotate(particle.rotation * Math.PI / 180);

                ctx.fillStyle = particle.color;
                ctx.fillRect(-particle.width / 2, -particle.height / 2, particle.width, particle.height);

                ctx.restore();

                particle.y += particle.speed;
                particle.x += Math.sin(particle.y * 0.1) * 2;
                particle.rotation += particle.rotationSpeed;

                if (particle.y < canvas.height) {
                    stillFalling = true;
                }
            });

            if (stillFalling) {
                animationId = requestAnimationFrame(animateConfetti);
            } else {
                cancelAnimationFrame(animationId);
                ctx.clearRect(0, 0, canvas.width, canvas.height);
            }
        };

        animateConfetti();
    }
}

// Start the game when page loads
document.addEventListener('DOMContentLoaded', () => {
    new AdvancedColorGame();
});

// Handle window resize
window.addEventListener('resize', () => {
    const canvas = document.getElementById('confettiCanvas');
    if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
});
import { GAME, UI } from '../../config/constants.js';
import { Button } from '../ui/button.js';

export class SplashState {
    constructor(game) {
        this.game = game;
        this.ui = game.uiLayer;
        
        // Create splash screen elements
        this.splashContainer = document.createElement('div');
        this.splashContainer.className = 'splash-screen';
        
        // Create title
        this.title = document.createElement('h1');
        this.title.className = 'splash-title';
        this.title.textContent = GAME.TITLE;
        
        // Create start button
        this.startButton = new Button({
            text: 'Start Game',
            width: UI.BUTTON_WIDTH,
            height: UI.BUTTON_HEIGHT,
            onClick: () => this.game.stateManager.changeState('play')
        });
        
        // Assemble elements
        this.splashContainer.appendChild(this.title);
        this.splashContainer.appendChild(this.startButton.element);
        
        // Create ferret SVG animation for splash screen
        this.createFerretAnimation();
    }
    
    enter() {
        // Show splash screen
        this.ui.appendChild(this.splashContainer);
    }
    
    exit() {
        // Hide splash screen
        if (this.splashContainer.parentNode === this.ui) {
            this.ui.removeChild(this.splashContainer);
        }
    }
    
    update(deltaTime) {
        // Update animations or effects if needed
    }
    
    render(ctx) {
        // Draw gradient background
        const gradient = ctx.createLinearGradient(0, 0, 0, this.game.canvas.height);
        gradient.addColorStop(0, '#87CEEB'); // Light Sky Blue
        gradient.addColorStop(1, '#1E90FF'); // Dodger Blue
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, this.game.canvas.width, this.game.canvas.height);
        
        // Draw some decorative balls
        for (let i = 0; i < 20; i++) {
            const x = Math.random() * this.game.canvas.width;
            const y = Math.random() * this.game.canvas.height;
            const radius = Math.random() * 20 + 10;
            
            ctx.beginPath();
            ctx.arc(x, y, radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${Math.random() * 255}, ${Math.random() * 255}, ${Math.random() * 255}, 0.7)`;
            ctx.fill();
        }
    }
    
    createFerretAnimation() {
        // Create animated ferret SVG for splash screen
        const ferretContainer = document.createElement('div');
        ferretContainer.style.marginBottom = '30px';
        
        const ferretSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        ferretSvg.setAttribute('width', '200');
        ferretSvg.setAttribute('height', '80');
        ferretSvg.setAttribute('viewBox', '0 0 200 80');
        
        // Ferret body
        const body = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse');
        body.setAttribute('cx', '100');
        body.setAttribute('cy', '40');
        body.setAttribute('rx', '70');
        body.setAttribute('ry', '20');
        body.setAttribute('fill', '#795548');
        
        // Ferret head
        const head = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        head.setAttribute('cx', '160');
        head.setAttribute('cy', '35');
        head.setAttribute('r', '20');
        head.setAttribute('fill', '#8D6E63');
        
        // Ferret eyes
        const eye = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        eye.setAttribute('cx', '170');
        eye.setAttribute('cy', '30');
        eye.setAttribute('r', '3');
        eye.setAttribute('fill', '#000');
        
        // Ferret tail
        const tail = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse');
        tail.setAttribute('cx', '40');
        tail.setAttribute('cy', '40');
        tail.setAttribute('rx', '20');
        tail.setAttribute('ry', '10');
        tail.setAttribute('fill', '#8D6E63');
        
        // Animation
        const animateY = document.createElementNS('http://www.w3.org/2000/svg', 'animate');
        animateY.setAttribute('attributeName', 'cy');
        animateY.setAttribute('values', '40;30;40');
        animateY.setAttribute('dur', '1s');
        animateY.setAttribute('repeatCount', 'indefinite');
        body.appendChild(animateY);
        
        // Assemble ferret
        ferretSvg.appendChild(tail);
        ferretSvg.appendChild(body);
        ferretSvg.appendChild(head);
        ferretSvg.appendChild(eye);
        
        ferretContainer.appendChild(ferretSvg);
        this.splashContainer.insertBefore(ferretContainer, this.title);
    }
}
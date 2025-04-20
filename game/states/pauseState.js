import { GAME, UI } from '../../config/constants.js';
import { Button } from '../ui/button.js';

export class PauseState {
    constructor(game) {
        this.game = game;
        this.ui = game.uiLayer;
        
        // Create pause screen elements
        this.pauseContainer = document.createElement('div');
        this.pauseContainer.className = 'splash-screen';
        
        // Create title
        this.title = document.createElement('h1');
        this.title.className = 'splash-title';
        this.title.textContent = 'Game Paused';
        
        // Create resume button
        this.resumeButton = new Button({
            text: 'Resume Game',
            width: UI.BUTTON_WIDTH,
            height: UI.BUTTON_HEIGHT,
            onClick: () => this.game.stateManager.changeState('play')
        });
        
        // Create main menu button
        this.menuButton = new Button({
            text: 'Main Menu',
            width: UI.BUTTON_WIDTH,
            height: UI.BUTTON_HEIGHT,
            onClick: () => this.game.stateManager.changeState('splash')
        });
        
        // Assemble elements
        this.pauseContainer.appendChild(this.title);
        this.pauseContainer.appendChild(this.resumeButton.element);
        
        // Add some space between buttons
        const spacer = document.createElement('div');
        spacer.style.height = '20px';
        this.pauseContainer.appendChild(spacer);
        
        this.pauseContainer.appendChild(this.menuButton.element);
    }
    
    enter() {
        // Show pause screen
        this.ui.appendChild(this.pauseContainer);
    }
    
    exit() {
        // Hide pause screen
        if (this.pauseContainer.parentNode === this.ui) {
            this.ui.removeChild(this.pauseContainer);
        }
    }
    
    update(deltaTime) {
        // No updates needed in pause state
    }
    
    render(ctx) {
        // Show frozen game state (game will still render in background)
        // No additional rendering needed
    }
}


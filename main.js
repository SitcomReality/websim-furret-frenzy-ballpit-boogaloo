import { GAME } from './config/constants.js';
import { GameLoop } from './engine/core/gameLoop.js';
import { StateManager } from './game/states/stateManager.js';
import { SplashState } from './game/states/splashState.js';
import { PlayState } from './game/states/playState.js';
import { PauseState } from './game/states/pauseState.js';

class FurretFrenzy {
    constructor() {
        this.canvas = document.getElementById('game-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.uiLayer = document.getElementById('ui-layer');
        
        // Set canvas dimensions
        this.canvas.width = GAME.CANVAS_WIDTH;
        this.canvas.height = GAME.CANVAS_HEIGHT;
        
        // Initialize state manager
        this.stateManager = new StateManager();
        
        // Register game states
        this.stateManager.registerState('splash', new SplashState(this));
        this.stateManager.registerState('play', new PlayState(this));
        this.stateManager.registerState('pause', new PauseState(this));
        
        // Set initial state
        this.stateManager.changeState('splash');
        
        // Initialize game loop
        this.gameLoop = new GameLoop(this.update.bind(this), this.render.bind(this));
    }
    
    start() {
        this.gameLoop.start();
    }
    
    update(deltaTime) {
        this.stateManager.update(deltaTime);
    }
    
    render() {
        // Clear canvas
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Render current state
        this.stateManager.render(this.ctx);
    }
}

// Initialize and start the game
window.addEventListener('DOMContentLoaded', () => {
    const game = new FurretFrenzy();
    game.start();
});


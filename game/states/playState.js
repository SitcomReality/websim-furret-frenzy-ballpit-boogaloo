import { GAME, BALL, UI } from '../../config/constants.js';
import { PhysicsWorld } from '../../engine/physics/world.js';
import { Ferret } from '../../engine/entities/ferret.js';
import { Ball } from '../../engine/entities/ball.js';
import { InputManager } from '../../engine/input/inputManager.js';
import { Button } from '../ui/button.js';

export class PlayState {
    constructor(game) {
        this.game = game;
        this.canvas = game.canvas;
        this.ctx = game.ctx;

        // Initialize physics world with canvas dimensions
        this.world = new PhysicsWorld(GAME.CANVAS_WIDTH, GAME.CANVAS_HEIGHT);

        // Initialize input manager
        this.input = new InputManager();

        // Create ferret
        this.ferret = new Ferret(GAME.CANVAS_WIDTH / 2, GAME.CANVAS_HEIGHT / 2);

        // Array to store balls
        this.balls = [];

        this.uiControlsPanel = document.createElement('div');
        this.uiControlsPanel.className = 'ui-panel controls-panel';
        this.uiControlsPanel.innerHTML = `
            <div class="instructions">
                <h3>Controls</h3>
                <ul>
                    <li>← → Arrow Keys: Move</li>
                    <li>↑ Arrow Key: Jump</li>
                    <li>ESC: Pause Game</li>
                </ul>
            </div>
        `;

        this.uiButtonPanel = document.createElement('div');
        this.uiButtonPanel.className = 'ui-panel button-panel';
        
        this.addBallButton = new Button({
            text: 'Add Ball',
            width: UI.BUTTON_WIDTH / 1.5, // Adjusted size
            height: UI.BUTTON_HEIGHT / 1.5, // Adjusted size
            onClick: () => this.createBalls(1)
        });
        
        this.uiButtonPanel.appendChild(this.addBallButton.element);
    }

    enter() {
        // Register input handlers
        this.registerInputHandlers();

        // Add ferret to physics world
        this.world.addBody(this.ferret);

        // Create initial balls
        this.createBalls(BALL.INITIAL_COUNT);

        // No need to create boundaries explicitly in physics world anymore
        // Boundary checks are handled internally by the world

        this.game.uiLayer.appendChild(this.uiControlsPanel);
        this.game.uiLayer.appendChild(this.uiButtonPanel);
    }

    exit() {
        // Unregister input handlers
        this.input.unregisterAll();

        if (this.uiControlsPanel.parentNode) {
            this.game.uiLayer.removeChild(this.uiControlsPanel);
        }
        if (this.uiButtonPanel.parentNode) {
            this.game.uiLayer.removeChild(this.uiButtonPanel);
        }

        // Clean up world
        this.world.removeBody(this.ferret);
        this.balls.forEach(ball => this.world.removeBody(ball));
        this.balls = [];
    }

    update(deltaTime) {
        // Handle input (currently handled by listeners directly)
        // this.handleInput();

        // Update physics world (pass deltaTime in milliseconds)
        this.world.update(deltaTime / 1000); // Physics engine expects seconds

        // Update ferret specific logic (like isOnGround check based on physics body)
        this.ferret.updateStateFromPhysics();
    }

    render(ctx) {
        // Draw gradient background
        const gradient = ctx.createLinearGradient(0, 0, 0, this.canvas.height);
        gradient.addColorStop(0, '#87CEEB'); // Light Sky Blue at the top
        gradient.addColorStop(1, '#1E90FF'); // Dodger Blue at the bottom
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Render balls
        this.balls.forEach(ball => ball.render(ctx));

        // Render ferret
        this.ferret.render(ctx);
    }

    registerInputHandlers() {
        // Register keyboard handlers
        this.input.registerKeyDown('ArrowLeft', () => this.ferret.moveLeft());
        this.input.registerKeyDown('ArrowRight', () => this.ferret.moveRight());
        this.input.registerKeyDown('ArrowUp', () => this.ferret.jump());
        this.input.registerKeyDown('Escape', () => this.game.stateManager.changeState('pause'));

        // Register key up handlers
        this.input.registerKeyUp('ArrowLeft', () => {
            if (this.ferret.velocity.x < 0) this.ferret.velocity.x = 0;
        });
        this.input.registerKeyUp('ArrowRight', () => {
            if (this.ferret.velocity.x > 0) this.ferret.velocity.x = 0;
        });
    }

    handleInput() {
        // Input is handled by event listeners
    }

    createBalls(count) {
        for (let i = 0; i < count; i++) {
            const x = Math.random() * GAME.CANVAS_WIDTH;
            const y = Math.random() * GAME.CANVAS_HEIGHT / 2; // Start balls in top half

            const ball = new Ball(x, y);
            this.balls.push(ball);
            this.world.addBody(ball);
        }
    }
}
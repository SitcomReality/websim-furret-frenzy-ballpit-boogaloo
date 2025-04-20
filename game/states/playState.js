import { GAME, BALL } from '../../config/constants.js';
import { PhysicsWorld } from '../../engine/physics/world.js';
import { Ferret } from '../../engine/entities/ferret.js';
import { Ball } from '../../engine/entities/ball.js';
import { InputManager } from '../../engine/input/inputManager.js';

export class PlayState {
    constructor(game) {
        this.game = game;
        this.canvas = game.canvas;
        this.ctx = game.ctx;
        
        // Initialize physics world
        this.world = new PhysicsWorld();
        
        // Initialize input manager
        this.input = new InputManager();
        
        // Create ferret
        this.ferret = new Ferret(GAME.CANVAS_WIDTH / 2, GAME.CANVAS_HEIGHT / 2);
        
        // Array to store balls
        this.balls = [];
    }
    
    enter() {
        // Register input handlers
        this.registerInputHandlers();
        
        // Add ferret to physics world
        this.world.addBody(this.ferret);
        
        // Create initial balls
        this.createBalls(BALL.INITIAL_COUNT);
        
        // Add boundary walls to physics world
        this.createBoundaries();
    }
    
    exit() {
        // Unregister input handlers
        this.input.unregisterAll();
    }
    
    update(deltaTime) {
        // Handle input
        this.handleInput();
        
        // Update physics world
        this.world.update(deltaTime);
    }
    
    render(ctx) {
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
    
    createBoundaries() {
        // Create boundary walls to contain the balls and ferret
        // (Implementation of boundary creation)
    }
}


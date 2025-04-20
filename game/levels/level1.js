import { GAME, BALL } from '../../config/constants.js';

export class Level1 {
    constructor(world) {
        this.world = world;
        this.balls = [];
        this.obstacles = [];
    }
    
    initialize() {
        // Create initial balls
        this.createBalls(BALL.INITIAL_COUNT);
        
        // Create level boundaries
        this.createBoundaries();
        
        // Create level-specific obstacles
        this.createObstacles();
    }
    
    createBalls(count) {
        // Implementation for creating balls
    }
    
    createBoundaries() {
        // Implementation for creating boundaries
    }
    
    createObstacles() {
        // Implementation for creating obstacles specific to level 1
    }
    
    update(deltaTime) {
        // Level-specific update logic
    }
    
    render(ctx) {
        // Render level-specific elements
        
        // Render balls
        this.balls.forEach(ball => {
            ball.render(ctx);
        });
        
        // Render obstacles
        this.obstacles.forEach(obstacle => {
            obstacle.render(ctx);
        });
    }
    
    cleanup() {
        // Remove all bodies from physics world
        this.balls.forEach(ball => {
            this.world.removeBody(ball);
        });
        
        this.obstacles.forEach(obstacle => {
            this.world.removeBody(obstacle);
        });
        
        this.balls = [];
        this.obstacles = [];
    }
}


import { FERRET, PHYSICS } from '../../config/constants.js';
import { PhysicsBody } from '../physics/body.js';

export class Ferret extends PhysicsBody {
    constructor(x, y) {
        super({
            x: x,
            y: y,
            width: FERRET.WIDTH,
            height: FERRET.HEIGHT,
            mass: 1,
            isStatic: false
        });
        
        this.speed = FERRET.SPEED;
        this.jumpForce = FERRET.JUMP_FORCE;
        this.rotationSpeed = FERRET.ROTATION_SPEED;
        this.maxRotation = FERRET.MAX_ROTATION;
        
        this.isOnGround = false;
        this.facing = 1; // 1 for right, -1 for left
        
        // Create SVG for ferret
        this.createSvg();
    }
    
    update(deltaTime) {
        super.update(deltaTime);
        
        // Update ferret's rotation based on velocity
        this.updateRotation();
        
        // Check if ferret is on ground
        this.checkGroundContact();
    }
    
    moveLeft() {
        this.velocity.x = -this.speed;
        this.facing = -1;
    }
    
    moveRight() {
        this.velocity.x = this.speed;
        this.facing = 1;
    }
    
    jump() {
        if (this.isOnGround) {
            this.velocity.y = -this.jumpForce;
            this.isOnGround = false;
        }
    }
    
    updateRotation() {
        // Update rotation based on velocity
        const targetRotation = this.velocity.x * 0.05;
        this.rotation += (targetRotation - this.rotation) * this.rotationSpeed;
        
        // Clamp rotation
        if (this.rotation > this.maxRotation) this.rotation = this.maxRotation;
        if (this.rotation < -this.maxRotation) this.rotation = -this.maxRotation;
    }
    
    checkGroundContact() {
        // Implementation to check if ferret is on the ground
    }
    
    createSvg() {
        // Create SVG representation of ferret
    }
    
    render(ctx) {
        ctx.save();
        
        // Translate to ferret's position
        ctx.translate(this.position.x, this.position.y);
        
        // Apply rotation
        ctx.rotate(this.rotation);
        
        // Apply scale for facing direction
        ctx.scale(this.facing, 1);
        
        // Draw ferret body
        ctx.fillStyle = '#795548'; // Brown color for ferret
        ctx.fillRect(-this.width/2, -this.height/2, this.width, this.height);
        
        // Draw head
        ctx.fillStyle = '#8D6E63';
        ctx.beginPath();
        ctx.ellipse(this.width/2 - 10, -5, 15, 10, 0, 0, Math.PI * 2);
        ctx.fill();
        
        // Draw eyes
        ctx.fillStyle = '#000';
        ctx.beginPath();
        ctx.arc(this.width/2, -8, 2, 0, Math.PI * 2);
        ctx.fill();
        
        // Draw tail
        ctx.fillStyle = '#8D6E63';
        ctx.beginPath();
        ctx.ellipse(-this.width/2 + 5, 0, 10, 5, 0, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.restore();
    }
}


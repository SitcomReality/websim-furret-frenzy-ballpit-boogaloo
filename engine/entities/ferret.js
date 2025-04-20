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
            isStatic: false,
            isCircle: false // Ferret is a rectangle
        });

        this.speed = FERRET.SPEED;
        this.jumpForce = FERRET.JUMP_FORCE;
        this.rotationSpeed = FERRET.ROTATION_SPEED;
        this.maxRotation = FERRET.MAX_ROTATION;

        // isOnGround will be updated by the physics engine now
        // this.isOnGround = false;
        this.facing = 1; // 1 for right, -1 for left

        // Create SVG for ferret (optional, using canvas rendering for now)
        // this.createSvg();
    }

    update(deltaTime) {
        // The PhysicsBody's update method handles position/velocity based on forces
        // We don't call super.update() here as the world calls body.update()
        // This update method is for game logic specific to the Ferret entity

        // Update ferret's rotation based on horizontal velocity
        this.updateRotation();

        // Note: isOnGround is now set directly on the PhysicsBody by the world's boundary check
    }

    // Add a method to update internal state based on physics body state if needed
    updateStateFromPhysics() {
        // Example: if you had other state dependent on isOnGround
        // if (this.isOnGround) { ... }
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
        if (this.isOnGround) { // Check the isOnGround property from the PhysicsBody
            this.velocity.y = -this.jumpForce;
            // Physics engine will set isOnGround to false when it leaves the ground
        }
    }

    updateRotation() {
        // Target rotation based on horizontal velocity, scaled down
        const targetRotation = (this.velocity.x / this.speed) * this.maxRotation * 0.8; // Scale target rotation

        // Smoothly interpolate towards the target rotation
        const lerpFactor = 0.1; // Adjust for desired smoothness
        this.rotation += (targetRotation - this.rotation) * lerpFactor;

        // Clamp rotation (optional, maxRotation is handled in target calculation now)
        // if (this.rotation > this.maxRotation) this.rotation = this.maxRotation;
        // if (this.rotation < -this.maxRotation) this.rotation = -this.maxRotation;
    }

    // checkGroundContact is no longer needed here, handled by PhysicsWorld
    // checkGroundContact() { ... }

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
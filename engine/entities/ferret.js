import { FERRET, PHYSICS } from '../../config/constants.js';
import { PhysicsBody } from '../physics/body.js';

export class Ferret extends PhysicsBody {
    constructor(x, y) {
        super({
            x: x,
            y: y,
            width: FERRET.WIDTH,
            height: FERRET.HEIGHT,
            mass: FERRET.MASS, 
            isStatic: false,
            isCircle: false 
        });

        this.speed = FERRET.SPEED;
        this.jumpForce = FERRET.JUMP_FORCE;
        this.rotationSpeed = FERRET.ROTATION_SPEED;
        this.maxRotation = FERRET.MAX_ROTATION;
        this.moveForce = FERRET.MOVE_FORCE; 

        this.facing = 1; 

        // Create SVG for ferret (optional, using canvas rendering for now)
        // this.createSvg();
    }

    update(deltaTime) {
        // The PhysicsBody's update method handles position/velocity based on forces
        // This update method is for game logic specific to the Ferret entity

        // Apply friction/damping based on state (handled in PhysicsBody.update)

        // Update ferret's rotation based on horizontal velocity
        this.updateRotation();

        // Update internal state based on physics body state if needed
        // this.updateStateFromPhysics();
    }

    moveLeft() {
        this.applyForce(-this.moveForce, 0);
        this.facing = -1;
        if (this.velocity.x < -this.speed) {
             this.velocity.x = -this.speed;
         }
    }

    moveRight() {
        this.applyForce(this.moveForce, 0);
        this.facing = 1;
        if (this.velocity.x > this.speed) {
             this.velocity.x = this.speed;
         }
    }

    stopMoving() {
       this.velocity.x *= 0.8; 
    }

    jump() {
        if (this.isOnGround) { 
             this.applyImpulse(0, -this.jumpForce);
             this.isOnGround = false; 
        }
    }

    updateRotation() {
        const targetRotation = (this.velocity.x / (this.speed * 1.5)) * this.maxRotation; 

        const lerpFactor = 0.1; 
        this.rotation += (targetRotation - this.rotation) * lerpFactor;

    }

    createSvg() {
        // Create SVG representation of ferret
    }

    render(ctx) {
        ctx.save();

        ctx.translate(this.position.x, this.position.y);

        ctx.rotate(this.rotation);

        ctx.scale(this.facing, 1);

        ctx.fillStyle = '#795548'; 
        ctx.fillRect(-this.width / 2, -this.height / 2, this.width, this.height);

        const headOffsetX = this.width * 0.35;
        const headOffsetY = -this.height * 0.1;
        const headRadiusX = this.width * 0.2;
        const headRadiusY = this.height * 0.5;
        ctx.fillStyle = '#8D6E63';
        ctx.beginPath();
        ctx.ellipse(headOffsetX, headOffsetY, headRadiusX, headRadiusY, 0, 0, Math.PI * 2);
        ctx.fill();

        const eyeOffsetX = this.width * 0.4;
        const eyeOffsetY = -this.height * 0.2;
        const eyeRadius = 2;
        ctx.fillStyle = '#000';
        ctx.beginPath();
        ctx.arc(eyeOffsetX, eyeOffsetY, eyeRadius, 0, Math.PI * 2);
        ctx.fill();

        const tailOffsetX = -this.width * 0.4;
        const tailOffsetY = 0;
        const tailRadiusX = this.width * 0.15;
        const tailRadiusY = this.height * 0.25;
        ctx.fillStyle = '#8D6E63';
        ctx.beginPath();
        ctx.ellipse(tailOffsetX, tailOffsetY, tailRadiusX, tailRadiusY, Math.PI / 10, 0, Math.PI * 2); 
        ctx.fill();

        ctx.restore();
    }
}
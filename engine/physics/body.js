import { PHYSICS } from '../../config/constants.js';
import { Vector } from './vector.js';

export class PhysicsBody {
    constructor({ x, y, width, height, radius, mass = 1, isStatic = false, isCircle = false }) {
        this.position = new Vector(x, y);
        this.velocity = new Vector(0, 0);
        this.acceleration = new Vector(0, 0);
        this.forces = new Vector(0, 0);
        
        // Shape properties
        this.isCircle = isCircle;
        
        if (isCircle) {
            this.radius = radius;
            // For collision calculations
            this.width = this.radius * 2;
            this.height = this.radius * 2;
        } else {
            this.width = width;
            this.height = height;
        }
        
        // Physics properties
        this.mass = mass;
        this.inverseMass = isStatic ? 0 : 1 / mass;
        this.restitution = PHYSICS.RESTITUTION;
        this.friction = PHYSICS.FRICTION;
        this.isStatic = isStatic;
        
        // Rotation (in radians)
        this.rotation = 0;
        this.angularVelocity = 0;
        
        // Status flags
        this.isOnGround = false;
    }
    
    update(deltaTime) {
        if (this.isStatic) return;
        
        // Calculate acceleration from forces
        this.acceleration.x = this.forces.x * this.inverseMass;
        this.acceleration.y = this.forces.y * this.inverseMass;
        
        // Update velocity with acceleration
        this.velocity.x += this.acceleration.x;
        this.velocity.y += this.acceleration.y;
        
        // Apply friction
        if (this.isOnGround) {
            this.velocity.x *= (1 - this.friction);
        }
        
        // Update position with velocity
        this.position.x += this.velocity.x;
        this.position.y += this.velocity.y;
        
        // Reset forces for next frame
        this.forces.x = 0;
        this.forces.y = 0;
        
        // Update rotation
        this.rotation += this.angularVelocity;
    }
    
    applyForce(x, y) {
        this.forces.x += x;
        this.forces.y += y;
    }
    
    applyImpulse(x, y) {
        this.velocity.x += x * this.inverseMass;
        this.velocity.y += y * this.inverseMass;
    }
}


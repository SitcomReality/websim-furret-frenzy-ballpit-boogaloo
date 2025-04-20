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
            // For simplified AABB checks if needed later
            this.width = this.radius * 2;
            this.height = this.radius * 2;
        } else {
            this.width = width;
            this.height = height;
            // For simplified AABB checks if needed later
            this.radius = Math.max(width, height) / 2; // Approximate radius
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
        this.torque = 0; // For rotational forces
        // Moment of inertia (simplified for now, assuming uniform density)
        this.inertia = isStatic ? 0 : (isCircle ? (0.5 * mass * this.radius * this.radius) : (mass * (width*width + height*height) / 12));
        this.inverseInertia = this.inertia === 0 ? 0 : 1 / this.inertia;


        // Status flags - primarily managed by PhysicsWorld collisions
        this.isOnGround = false;
    }

    update(deltaTime) {
        if (this.isStatic) return;

        // Integrate forces to find acceleration
        this.acceleration.x = this.forces.x * this.inverseMass;
        this.acceleration.y = this.forces.y * this.inverseMass;

        // Integrate acceleration to find velocity
        this.velocity.x += this.acceleration.x; 
        this.velocity.y += this.acceleration.y; 

        // Apply linear damping (friction/air resistance) - simplified
        // More complex friction should be applied on contact points
        if (this.isOnGround) {
             // Apply ground friction more directly when on ground
             const frictionForce = this.velocity.clone().multiply(-this.friction * this.mass * 10); // Simplified ground friction
             this.applyForce(frictionForce.x, 0); // Only apply horizontal friction

             // Damp vertical velocity completely if on ground and moving downwards slowly
             if (this.velocity.y > -0.1) { // Threshold to prevent sinking/jitter
                 // this.velocity.y = 0; // This happens in boundary collision now
             }
        } else {
             // Apply air drag (example, might need tuning)
             const dragCoefficient = 0.01;
             const dragForce = this.velocity.clone().multiply(-dragCoefficient * this.velocity.length());
             this.applyForce(dragForce.x, dragForce.y);
        }


        // Integrate velocity to find position
        this.position.x += this.velocity.x; 
        this.position.y += this.velocity.y; 

        // Integrate torque to find angular acceleration
        const angularAcceleration = this.torque * this.inverseInertia;

        // Integrate angular acceleration to find angular velocity
        this.angularVelocity += angularAcceleration; 

        // Apply angular damping
        this.angularVelocity *= (1 - (this.friction * 0.5)); // Simplified angular damping

        // Integrate angular velocity to find rotation
        this.rotation += this.angularVelocity; 

        // Clear forces and torque for the next step
        this.forces.x = 0;
        this.forces.y = 0;
        this.torque = 0;
    }

    applyForce(x, y) {
        this.forces.x += x;
        this.forces.y += y;
    }

    applyImpulse(x, y) {
        this.velocity.x += x * this.inverseMass;
        this.velocity.y += y * this.inverseMass;
    }

    applyTorque(torque) {
        this.torque += torque;
    }
}
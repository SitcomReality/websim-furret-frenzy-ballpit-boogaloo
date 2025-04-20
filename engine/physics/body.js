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
        this.friction = PHYSICS.FRICTION; // Base friction coefficient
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
        // F = ma => a = F/m = F * inverseMass
        this.acceleration.x = this.forces.x * this.inverseMass;
        this.acceleration.y = this.forces.y * this.inverseMass;

        // Integrate acceleration to find velocity
        // v = v0 + a * dt
        this.velocity.x += this.acceleration.x * deltaTime;
        this.velocity.y += this.acceleration.y * deltaTime;

        // Apply linear damping (friction/air resistance) - simplified
        let damping = 0.99; // General air resistance
        if (this.isOnGround) {
            // Apply stronger ground friction horizontally
            const groundFrictionFactor = 1.0 - (this.friction * 5 * deltaTime); // Adjust multiplier as needed
            this.velocity.x *= groundFrictionFactor;

            // Damp vertical velocity significantly if on ground
            // (Boundary check already handles the main stop)
            // This prevents tiny bounces from persisting
             if (Math.abs(this.velocity.y) < 0.5) { // Threshold
                 this.velocity.y = 0;
             }

        } else {
            // Apply air drag (example, might need tuning)
            const dragCoefficient = 0.02; // Adjust as needed
            const speed = this.velocity.length();
            if (speed > 0) {
                const dragMagnitude = dragCoefficient * speed * speed * deltaTime;
                const dragForce = this.velocity.clone().normalize().multiply(-dragMagnitude);
                // Apply drag by directly reducing velocity (simpler than applying as force)
                this.velocity.add(dragForce.multiply(this.inverseMass)); 
            }
            damping = 1.0 - (0.01 * deltaTime); // Less damping in air
        }
        
        // Apply general velocity damping
        this.velocity.x *= damping;
        this.velocity.y *= damping;


        // Integrate velocity to find position
        // p = p0 + v * dt
        this.position.x += this.velocity.x * deltaTime;
        this.position.y += this.velocity.y * deltaTime;

        // Integrate torque to find angular acceleration
        // alpha = torque / inertia = torque * inverseInertia
        const angularAcceleration = this.torque * this.inverseInertia;

        // Integrate angular acceleration to find angular velocity
        // omega = omega0 + alpha * dt
        this.angularVelocity += angularAcceleration * deltaTime;

        // Apply angular damping
        const angularDampingFactor = 1.0 - (this.friction * 2 * deltaTime); // Adjust multiplier
        this.angularVelocity *= angularDampingFactor;

        // Integrate angular velocity to find rotation
        // theta = theta0 + omega * dt
        this.rotation += this.angularVelocity * deltaTime;

        // Clear forces and torque for the next step
        this.forces.x = 0;
        this.forces.y = 0;
        this.torque = 0;
    }

    applyForce(x, y) {
        if (this.isStatic) return;
        this.forces.x += x;
        this.forces.y += y;
    }

    applyImpulse(x, y) {
        if (this.isStatic) return;
        this.velocity.x += x * this.inverseMass;
        this.velocity.y += y * this.inverseMass;
    }

    applyTorque(torque) {
        if (this.isStatic) return;
        this.torque += torque;
    }
}
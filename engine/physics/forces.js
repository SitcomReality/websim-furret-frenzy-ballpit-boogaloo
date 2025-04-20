import { Vector } from './vector.js';

export class Forces {
    static gravity(body, strength) {
        body.applyForce(0, strength * body.mass);
    }
    
    static drag(body, coefficient) {
        const speed = body.velocity.length();
        if (speed > 0) {
            const dragMagnitude = coefficient * speed * speed;
            const drag = new Vector(body.velocity.x, body.velocity.y)
                .normalize()
                .multiply(-dragMagnitude);
            
            body.applyForce(drag.x, drag.y);
        }
    }
    
    static friction(body, coefficient) {
        // Calculate friction magnitude
        const normal = body.mass * 1; // 1 is the gravity constant for this example
        const frictionMag = coefficient * normal;
        
        // Create friction vector in opposite direction of velocity
        const friction = new Vector(body.velocity.x, body.velocity.y)
            .normalize()
            .multiply(-frictionMag);
        
        body.applyForce(friction.x, friction.y);
    }
    
    static spring(bodyA, bodyB, restLength, stiffness) {
        // Calculate the vector between the two bodies
        const force = new Vector(
            bodyB.position.x - bodyA.position.x,
            bodyB.position.y - bodyA.position.y
        );
        
        // Calculate the current distance
        const currentLength = force.length();
        
        // Calculate extension
        const extension = currentLength - restLength;
        
        // Calculate spring force magnitude
        const springForce = stiffness * extension;
        
        // Normalize and apply the force
        force.normalize().multiply(springForce);
        
        // Apply the force to both bodies in opposite directions
        bodyA.applyForce(force.x, force.y);
        bodyB.applyForce(-force.x, -force.y);
    }
}


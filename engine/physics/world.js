import { PHYSICS } from '../../config/constants.js';

export class PhysicsWorld {
    constructor() {
        this.bodies = [];
        this.gravity = PHYSICS.GRAVITY;
        this.friction = PHYSICS.FRICTION;
        this.restitution = PHYSICS.RESTITUTION;
    }
    
    addBody(body) {
        this.bodies.push(body);
        return body;
    }
    
    removeBody(body) {
        const index = this.bodies.indexOf(body);
        if (index !== -1) {
            this.bodies.splice(index, 1);
        }
    }
    
    update(deltaTime) {
        // Apply gravity to all bodies
        this.bodies.forEach(body => {
            if (!body.isStatic) {
                body.applyForce(0, this.gravity * body.mass);
            }
        });
        
        // Update positions
        this.bodies.forEach(body => {
            body.update(deltaTime);
        });
        
        // Check for collisions
        this.checkCollisions();
    }
    
    checkCollisions() {
        for (let i = 0; i < this.bodies.length; i++) {
            const bodyA = this.bodies[i];
            
            // Check boundary collisions
            this.checkBoundaryCollision(bodyA);
            
            // Check collisions with other bodies
            for (let j = i + 1; j < this.bodies.length; j++) {
                const bodyB = this.bodies[j];
                this.checkBodyCollision(bodyA, bodyB);
            }
        }
    }
    
    checkBoundaryCollision(body) {
        // Implement boundary collision detection and response
        const { CANVAS_WIDTH, CANVAS_HEIGHT } = PHYSICS;
        
        if (body.isCircle) {
            // For circular bodies
            if (body.position.x - body.radius < 0) {
                body.position.x = body.radius;
                body.velocity.x *= -body.restitution;
            } else if (body.position.x + body.radius > CANVAS_WIDTH) {
                body.position.x = CANVAS_WIDTH - body.radius;
                body.velocity.x *= -body.restitution;
            }
            
            if (body.position.y - body.radius < 0) {
                body.position.y = body.radius;
                body.velocity.y *= -body.restitution;
            } else if (body.position.y + body.radius > CANVAS_HEIGHT) {
                body.position.y = CANVAS_HEIGHT - body.radius;
                body.velocity.y *= -body.restitution;
                body.isOnGround = true;
            } else {
                body.isOnGround = false;
            }
        } else {
            // For rectangular bodies
            if (body.position.x - body.width/2 < 0) {
                body.position.x = body.width/2;
                body.velocity.x *= -body.restitution;
            } else if (body.position.x + body.width/2 > CANVAS_WIDTH) {
                body.position.x = CANVAS_WIDTH - body.width/2;
                body.velocity.x *= -body.restitution;
            }
            
            if (body.position.y - body.height/2 < 0) {
                body.position.y = body.height/2;
                body.velocity.y *= -body.restitution;
            } else if (body.position.y + body.height/2 > CANVAS_HEIGHT) {
                body.position.y = CANVAS_HEIGHT - body.height/2;
                body.velocity.y *= -body.restitution;
                body.isOnGround = true;
            } else {
                body.isOnGround = false;
            }
        }
    }
    
    checkBodyCollision(bodyA, bodyB) {
        // Circle-Circle collision
        if (bodyA.isCircle && bodyB.isCircle) {
            this.resolveCircleCollision(bodyA, bodyB);
        }
        // Circle-Rectangle collision
        else if (bodyA.isCircle && !bodyB.isCircle) {
            this.resolveCircleRectangleCollision(bodyA, bodyB);
        }
        // Rectangle-Circle collision
        else if (!bodyA.isCircle && bodyB.isCircle) {
            this.resolveCircleRectangleCollision(bodyB, bodyA);
        }
        // Rectangle-Rectangle collision
        else {
            this.resolveRectangleCollision(bodyA, bodyB);
        }
    }
    
    resolveCircleCollision(circleA, circleB) {
        const dx = circleB.position.x - circleA.position.x;
        const dy = circleB.position.y - circleA.position.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        // Check if circles are colliding
        if (distance < circleA.radius + circleB.radius) {
            // Calculate collision normal
            const nx = dx / distance;
            const ny = dy / distance;
            
            // Calculate relative velocity
            const vx = circleB.velocity.x - circleA.velocity.x;
            const vy = circleB.velocity.y - circleA.velocity.y;
            
            // Calculate relative velocity in terms of collision normal
            const velAlongNormal = vx * nx + vy * ny;
            
            // Do not resolve if velocities are separating
            if (velAlongNormal > 0) return;
            
            // Calculate restitution (bounce)
            const restitution = Math.min(circleA.restitution, circleB.restitution);
            
            // Calculate impulse scalar
            let j = -(1 + restitution) * velAlongNormal;
            j /= 1/circleA.mass + 1/circleB.mass;
            
            // Apply impulse
            const impulseX = j * nx;
            const impulseY = j * ny;
            
            circleA.velocity.x -= impulseX / circleA.mass;
            circleA.velocity.y -= impulseY / circleA.mass;
            circleB.velocity.x += impulseX / circleB.mass;
            circleB.velocity.y += impulseY / circleB.mass;
            
            // Correct position to prevent sinking
            const percent = 0.2; // penetration percentage to correct
            const correction = (circleA.radius + circleB.radius - distance) * percent;
            
            const correctionX = correction * nx;
            const correctionY = correction * ny;
            
            circleA.position.x -= correctionX * (1/circleA.mass) / (1/circleA.mass + 1/circleB.mass);
            circleA.position.y -= correctionY * (1/circleA.mass) / (1/circleA.mass + 1/circleB.mass);
            circleB.position.x += correctionX * (1/circleB.mass) / (1/circleA.mass + 1/circleB.mass);
            circleB.position.y += correctionY * (1/circleB.mass) / (1/circleA.mass + 1/circleB.mass);
        }
    }
    
    resolveCircleRectangleCollision(circle, rectangle) {
        // Implementation for circle-rectangle collision
    }
    
    resolveRectangleCollision(rectA, rectB) {
        // Implementation for rectangle-rectangle collision
    }
}


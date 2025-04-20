import { PHYSICS } from '../../config/constants.js';

export class PhysicsWorld {
    constructor(width, height) {
        this.bodies = [];
        this.gravity = PHYSICS.GRAVITY;
        this.friction = PHYSICS.FRICTION;
        this.restitution = PHYSICS.RESTITUTION;
        this.width = width;
        this.height = height;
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
        this.checkCollisions(deltaTime);
    }

    checkCollisions(deltaTime) {
        for (let i = 0; i < this.bodies.length; i++) {
            const bodyA = this.bodies[i];
            if (bodyA.isStatic) continue;

            // Check boundary collisions
            this.checkBoundaryCollision(bodyA, deltaTime);

            // Check collisions with other bodies
            for (let j = i + 1; j < this.bodies.length; j++) {
                const bodyB = this.bodies[j];
                this.checkBodyCollision(bodyA, bodyB);
            }
        }
    }

    checkBoundaryCollision(body, deltaTime) {
        const restitution = body.restitution; // Use body's restitution
        let corrected = false;

        if (body.isCircle) {
            // Left boundary
            if (body.position.x - body.radius < 0) {
                body.position.x = body.radius;
                body.velocity.x *= -restitution;
                corrected = true;
            }
            // Right boundary
            else if (body.position.x + body.radius > this.width) {
                body.position.x = this.width - body.radius;
                body.velocity.x *= -restitution;
                corrected = true;
            }

            // Top boundary
            if (body.position.y - body.radius < 0) {
                body.position.y = body.radius;
                body.velocity.y *= -restitution;
                corrected = true;
            }
            // Bottom boundary
            else if (body.position.y + body.radius > this.height) {
                body.position.y = this.height - body.radius;
                // Check if velocity is significant enough to bounce, otherwise just stop
                if (Math.abs(body.velocity.y) > PHYSICS.GRAVITY * 0.1) { // Threshold to prevent jittering
                    body.velocity.y *= -restitution;
                } else {
                    body.velocity.y = 0;
                }
                body.isOnGround = true; // Mark as on ground
                corrected = true;
            } else {
                if (!corrected) body.isOnGround = false; // Only set to false if no boundary collision occurred this frame
            }

        } else { // Rectangular bodies (Ferret)
            const halfWidth = body.width / 2;
            const halfHeight = body.height / 2;

            // Left boundary
            if (body.position.x - halfWidth < 0) {
                body.position.x = halfWidth;
                body.velocity.x *= -restitution;
                corrected = true;
            }
            // Right boundary
            else if (body.position.x + halfWidth > this.width) {
                body.position.x = this.width - halfWidth;
                body.velocity.x *= -restitution;
                corrected = true;
            }

            // Top boundary
            if (body.position.y - halfHeight < 0) {
                body.position.y = halfHeight;
                body.velocity.y *= -restitution;
                corrected = true;
            }
            // Bottom boundary
            else if (body.position.y + halfHeight > this.height) {
                body.position.y = this.height - halfHeight;
                // Check if velocity is significant enough to bounce, otherwise just stop
                if (Math.abs(body.velocity.y) > PHYSICS.GRAVITY * 0.1) { // Threshold to prevent jittering
                    body.velocity.y *= -restitution;
                } else {
                    body.velocity.y = 0;
                }
                body.isOnGround = true; // Mark as on ground
                corrected = true;
            } else {
                if (!corrected) body.isOnGround = false; // Only set to false if no boundary collision occurred this frame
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
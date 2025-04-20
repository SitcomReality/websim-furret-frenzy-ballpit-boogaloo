import { BALL, PHYSICS } from '../../config/constants.js';
import { PhysicsBody } from '../physics/body.js';

export class Ball extends PhysicsBody {
    constructor(x, y) {
        // Random radius within min/max range
        const radius = Math.random() * (BALL.MAX_RADIUS - BALL.MIN_RADIUS) + BALL.MIN_RADIUS;
        // Calculate mass based on density and area (πr^2 * density)
        const mass = Math.PI * radius * radius * BALL.DENSITY;

        super({
            x: x,
            y: y,
            radius: radius,
            mass: mass > 0 ? mass : 0.1, // Ensure mass is positive
            restitution: PHYSICS.RESTITUTION * 1.1, // Balls slightly more bouncy
            friction: PHYSICS.FRICTION * 0.8,      // Balls slightly less friction
            isStatic: false,
            isCircle: true
        });

        // Random color from the color array
        const colorIndex = Math.floor(Math.random() * BALL.COLORS.length);
        this.color = BALL.COLORS[colorIndex];
    }

    render(ctx) {
        ctx.save();
        ctx.translate(this.position.x, this.position.y);
        ctx.rotate(this.rotation); // Render rotation if needed (though circles don't show it)

        ctx.beginPath();
        ctx.arc(0, 0, this.radius, 0, Math.PI * 2); // Draw centered at origin
        ctx.fillStyle = this.color;
        ctx.fill();

        // Draw highlight for 3D effect (relative to center)
        const highlightOffsetX = -this.radius * 0.3;
        const highlightOffsetY = -this.radius * 0.3;
        const highlightRadius = this.radius * 0.4;
        ctx.beginPath();
        ctx.arc(
            highlightOffsetX,
            highlightOffsetY,
            highlightRadius,
            0, Math.PI * 2
        );
        ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.fill();

        ctx.restore();
    }
}
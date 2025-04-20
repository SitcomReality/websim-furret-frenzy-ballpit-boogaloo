import { BALL } from '../../config/constants.js';
import { PhysicsBody } from '../physics/body.js';

export class Ball extends PhysicsBody {
    constructor(x, y) {
        // Random radius within min/max range
        const radius = Math.random() * (BALL.MAX_RADIUS - BALL.MIN_RADIUS) + BALL.MIN_RADIUS;
        
        super({
            x: x,
            y: y,
            radius: radius,
            mass: radius * BALL.DENSITY,
            isStatic: false,
            isCircle: true
        });
        
        // Random color from the color array
        const colorIndex = Math.floor(Math.random() * BALL.COLORS.length);
        this.color = BALL.COLORS[colorIndex];
    }
    
    render(ctx) {
        ctx.beginPath();
        ctx.arc(this.position.x, this.position.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
        
        // Draw highlight for 3D effect
        ctx.beginPath();
        ctx.arc(
            this.position.x - this.radius * 0.3, 
            this.position.y - this.radius * 0.3, 
            this.radius * 0.4, 
            0, Math.PI * 2
        );
        ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.fill();
    }
}


export class Sprite {
    constructor(options = {}) {
        this.image = options.image || null;
        this.x = options.x || 0;
        this.y = options.y || 0;
        this.width = options.width || 0;
        this.height = options.height || 0;
        this.rotation = options.rotation || 0;
        this.scale = options.scale || { x: 1, y: 1 };
        this.anchor = options.anchor || { x: 0.5, y: 0.5 };
        this.visible = options.visible !== undefined ? options.visible : true;
        this.alpha = options.alpha !== undefined ? options.alpha : 1;
        
        // Frame information for sprite sheets
        this.frameX = options.frameX || 0;
        this.frameY = options.frameY || 0;
        this.frameWidth = options.frameWidth || this.width;
        this.frameHeight = options.frameHeight || this.height;
    }
    
    render(ctx) {
        if (!this.visible || this.alpha <= 0) return;
        
        ctx.save();
        
        // Set global alpha for transparency
        ctx.globalAlpha = this.alpha;
        
        // Move to sprite position
        ctx.translate(this.x, this.y);
        
        // Rotate around anchor point
        ctx.rotate(this.rotation);
        
        // Scale sprite
        ctx.scale(this.scale.x, this.scale.y);
        
        // Draw image if available
        if (this.image) {
            ctx.drawImage(
                this.image,
                this.frameX, this.frameY,
                this.frameWidth, this.frameHeight,
                -this.anchor.x * this.width, -this.anchor.y * this.height,
                this.width, this.height
            );
        } else {
            // Fallback rectangle if no image
            ctx.fillStyle = '#999';
            ctx.fillRect(
                -this.anchor.x * this.width,
                -this.anchor.y * this.height,
                this.width,
                this.height
            );
        }
        
        ctx.restore();
    }
}


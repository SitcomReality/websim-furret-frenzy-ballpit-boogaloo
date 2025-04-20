import { UI } from '../../config/constants.js';

export class Text {
    constructor(options = {}) {
        this.text = options.text || '';
        this.x = options.x || 0;
        this.y = options.y || 0;
        this.font = options.font || `16px ${UI.FONT_FAMILY}`;
        this.color = options.color || '#fff';
        this.textAlign = options.textAlign || 'left';
        this.textBaseline = options.textBaseline || 'top';
        
        // Canvas text rendering
        this.canvasRender = options.canvasRender || false;
        
        // DOM element for UI layer
        if (!this.canvasRender) {
            this.element = document.createElement('div');
            this.element.className = 'text ui-element';
            this.element.style.position = 'absolute';
            this.element.style.left = `${this.x}px`;
            this.element.style.top = `${this.y}px`;
            this.element.style.font = this.font;
            this.element.style.color = this.color;
            this.element.style.textAlign = this.textAlign;
            this.element.textContent = this.text;
            
            // Apply additional styles
            if (options.width) {
                this.element.style.width = `${options.width}px`;
            }
            if (options.shadow) {
                this.element.style.textShadow = options.shadow;
            }
        }
    }
    
    setText(text) {
        this.text = text;
        if (!this.canvasRender) {
            this.element.textContent = text;
        }
    }
    
    setPosition(x, y) {
        this.x = x;
        this.y = y;
        if (!this.canvasRender) {
            this.element.style.left = `${x}px`;
            this.element.style.top = `${y}px`;
        }
    }
    
    setFont(font) {
        this.font = font;
        if (!this.canvasRender) {
            this.element.style.font = font;
        }
    }
    
    setColor(color) {
        this.color = color;
        if (!this.canvasRender) {
            this.element.style.color = color;
        }
    }
    
    render(ctx) {
        if (this.canvasRender && ctx) {
            ctx.save();
            ctx.font = this.font;
            ctx.fillStyle = this.color;
            ctx.textAlign = this.textAlign;
            ctx.textBaseline = this.textBaseline;
            ctx.fillText(this.text, this.x, this.y);
            ctx.restore();
        }
    }
    
    destroy() {
        if (!this.canvasRender && this.element.parentNode) {
            this.element.parentNode.removeChild(this.element);
        }
    }
}


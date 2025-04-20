import { UI } from '../../config/constants.js';

export class Button {
    constructor({ text, width = UI.BUTTON_WIDTH, height = UI.BUTTON_HEIGHT, onClick }) {
        this.text = text;
        this.width = width;
        this.height = height;
        this.onClick = onClick;
        
        // Create button element
        this.element = document.createElement('button');
        this.element.className = 'button ui-element';
        this.element.textContent = text;
        this.element.style.width = `${width}px`;
        this.element.style.height = `${height}px`;
        
        // Add event listener
        this.element.addEventListener('click', this.onClick);
    }
    
    setPosition(x, y) {
        this.element.style.position = 'absolute';
        this.element.style.left = `${x}px`;
        this.element.style.top = `${y}px`;
    }
    
    setText(text) {
        this.text = text;
        this.element.textContent = text;
    }
    
    disable() {
        this.element.disabled = true;
    }
    
    enable() {
        this.element.disabled = false;
    }
    
    destroy() {
        this.element.removeEventListener('click', this.onClick);
        if (this.element.parentNode) {
            this.element.parentNode.removeChild(this.element);
        }
    }
}


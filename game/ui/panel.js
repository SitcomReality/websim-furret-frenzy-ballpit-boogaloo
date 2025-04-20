export class Panel {
    constructor(options = {}) {
        this.width = options.width || 200;
        this.height = options.height || 100;
        this.x = options.x || 0;
        this.y = options.y || 0;
        this.backgroundColor = options.backgroundColor || 'rgba(0, 0, 0, 0.7)';
        this.borderColor = options.borderColor || '#fff';
        this.borderWidth = options.borderWidth || 2;
        this.borderRadius = options.borderRadius || 5;
        this.padding = options.padding || 10;
        
        // Create panel element
        this.element = document.createElement('div');
        this.element.className = 'panel ui-element';
        this.element.style.position = 'absolute';
        this.element.style.left = `${this.x}px`;
        this.element.style.top = `${this.y}px`;
        this.element.style.width = `${this.width}px`;
        this.element.style.height = `${this.height}px`;
        this.element.style.backgroundColor = this.backgroundColor;
        this.element.style.border = `${this.borderWidth}px solid ${this.borderColor}`;
        this.element.style.borderRadius = `${this.borderRadius}px`;
        this.element.style.padding = `${this.padding}px`;
        this.element.style.boxSizing = 'border-box';
        
        // Content container
        this.content = document.createElement('div');
        this.element.appendChild(this.content);
    }
    
    setPosition(x, y) {
        this.x = x;
        this.y = y;
        this.element.style.left = `${x}px`;
        this.element.style.top = `${y}px`;
    }
    
    setSize(width, height) {
        this.width = width;
        this.height = height;
        this.element.style.width = `${width}px`;
        this.element.style.height = `${height}px`;
    }
    
    setContent(htmlContent) {
        this.content.innerHTML = htmlContent;
    }
    
    addElement(element) {
        this.content.appendChild(element);
    }
    
    clear() {
        this.content.innerHTML = '';
    }
    
    show() {
        this.element.style.display = 'block';
    }
    
    hide() {
        this.element.style.display = 'none';
    }
    
    destroy() {
        if (this.element.parentNode) {
            this.element.parentNode.removeChild(this.element);
        }
    }
}


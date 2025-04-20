export class InputManager {
    constructor() {
        this.keyDownHandlers = {};
        this.keyUpHandlers = {};
        this.keyPressHandlers = {};
        
        // Bind event listeners
        this.keydownListener = this.handleKeyDown.bind(this);
        this.keyupListener = this.handleKeyUp.bind(this);
        
        // Add event listeners
        window.addEventListener('keydown', this.keydownListener);
        window.addEventListener('keyup', this.keyupListener);
    }
    
    registerKeyDown(key, handler) {
        if (!this.keyDownHandlers[key]) {
            this.keyDownHandlers[key] = [];
        }
        this.keyDownHandlers[key].push(handler);
    }
    
    registerKeyUp(key, handler) {
        if (!this.keyUpHandlers[key]) {
            this.keyUpHandlers[key] = [];
        }
        this.keyUpHandlers[key].push(handler);
    }
    
    registerKeyPress(key, handler) {
        if (!this.keyPressHandlers[key]) {
            this.keyPressHandlers[key] = [];
        }
        this.keyPressHandlers[key].push(handler);
    }
    
    unregisterAll() {
        this.keyDownHandlers = {};
        this.keyUpHandlers = {};
        this.keyPressHandlers = {};
    }
    
    handleKeyDown(event) {
        const handlers = this.keyDownHandlers[event.key];
        if (handlers) {
            handlers.forEach(handler => handler());
            // Prevent default behavior for registered keys
            event.preventDefault();
        }
    }
    
    handleKeyUp(event) {
        const handlers = this.keyUpHandlers[event.key];
        if (handlers) {
            handlers.forEach(handler => handler());
            // Prevent default behavior for registered keys
            event.preventDefault();
        }
    }
    
    destroy() {
        // Remove event listeners
        window.removeEventListener('keydown', this.keydownListener);
        window.removeEventListener('keyup', this.keyupListener);
    }
}


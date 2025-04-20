export class StateManager {
    constructor() {
        this.states = {};
        this.currentState = null;
    }
    
    registerState(name, state) {
        this.states[name] = state;
    }
    
    changeState(name) {
        if (!this.states[name]) {
            console.error(`State '${name}' not registered`);
            return;
        }
        
        // Exit current state if exists
        if (this.currentState && this.currentState.exit) {
            this.currentState.exit();
        }
        
        // Set new state
        this.currentState = this.states[name];
        
        // Enter new state
        if (this.currentState.enter) {
            this.currentState.enter();
        }
    }
    
    update(deltaTime) {
        if (this.currentState && this.currentState.update) {
            this.currentState.update(deltaTime);
        }
    }
    
    render(ctx) {
        if (this.currentState && this.currentState.render) {
            this.currentState.render(ctx);
        }
    }
}


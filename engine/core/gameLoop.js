export class GameLoop {
    constructor(updateCallback, renderCallback) {
        this.updateCallback = updateCallback;
        this.renderCallback = renderCallback;
        this.lastTime = 0;
        this.accumulator = 0;
        this.timeStep = 1000 / 60; // 60 FPS
        this.running = false;
        this.frameId = null;
    }
    
    start() {
        if (!this.running) {
            this.running = true;
            this.lastTime = performance.now();
            this.frameId = requestAnimationFrame(this.loop.bind(this));
        }
    }
    
    stop() {
        if (this.running) {
            this.running = false;
            if (this.frameId) {
                cancelAnimationFrame(this.frameId);
                this.frameId = null;
            }
        }
    }
    
    loop(currentTime) {
        if (!this.running) return;
        
        let deltaTime = currentTime - this.lastTime;
        this.lastTime = currentTime;
        
        // Guard against extremely large deltas (e.g., after tab becomes active again)
        if (deltaTime > 200) deltaTime = this.timeStep;
        
        this.accumulator += deltaTime;
        
        // Update game logic in fixed time steps
        while (this.accumulator >= this.timeStep) {
            this.updateCallback(this.timeStep);
            this.accumulator -= this.timeStep;
        }
        
        // Render at current frame rate
        this.renderCallback();
        
        // Schedule next frame
        this.frameId = requestAnimationFrame(this.loop.bind(this));
    }
}


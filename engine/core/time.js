export class Time {
    constructor() {
        this.deltaTime = 0;
        this.lastTime = 0;
        this.totalTime = 0;
        this.frameCount = 0;
        this.fps = 0;
        this.fpsUpdateInterval = 500; // ms
        this.lastFpsUpdate = 0;
    }
    
    update(currentTime) {
        this.deltaTime = (currentTime - this.lastTime) / 1000; // convert to seconds
        this.lastTime = currentTime;
        this.totalTime += this.deltaTime;
        this.frameCount++;
        
        // Update FPS counter every fpsUpdateInterval
        if (currentTime - this.lastFpsUpdate > this.fpsUpdateInterval) {
            this.fps = Math.round((this.frameCount / (currentTime - this.lastFpsUpdate)) * 1000);
            this.lastFpsUpdate = currentTime;
            this.frameCount = 0;
        }
    }
    
    reset() {
        this.deltaTime = 0;
        this.lastTime = performance.now();
        this.totalTime = 0;
        this.frameCount = 0;
        this.fps = 0;
        this.lastFpsUpdate = this.lastTime;
    }
}


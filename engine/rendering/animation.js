export class Animation {
    constructor(options = {}) {
        this.frames = options.frames || [];
        this.frameRate = options.frameRate || 60;
        this.loop = options.loop !== undefined ? options.loop : true;
        this.autoPlay = options.autoPlay !== undefined ? options.autoPlay : true;
        
        this.frameIndex = 0;
        this.frameDuration = 1000 / this.frameRate;
        this.frameTimer = 0;
        this.playing = this.autoPlay;
        this.finished = false;
        
        // Frame dimensions and coordinates
        this.frameWidth = options.frameWidth || 0;
        this.frameHeight = options.frameHeight || 0;
        this.spriteSheet = options.spriteSheet || null;
        
        // Event callbacks
        this.onComplete = options.onComplete || null;
        this.onFrame = options.onFrame || null;
    }
    
    update(deltaTime) {
        if (!this.playing || this.frames.length === 0) return;
        
        this.frameTimer += deltaTime;
        
        if (this.frameTimer >= this.frameDuration) {
            // Time to advance the frame
            this.frameTimer = 0;
            this.frameIndex++;
            
            // Check if animation is complete
            if (this.frameIndex >= this.frames.length) {
                if (this.loop) {
                    // Loop back to start
                    this.frameIndex = 0;
                } else {
                    // Stop at last frame
                    this.frameIndex = this.frames.length - 1;
                    this.playing = false;
                    this.finished = true;
                    
                    // Call completion callback if provided
                    if (this.onComplete) {
                        this.onComplete();
                    }
                }
            }
            
            // Call frame callback if provided
            if (this.onFrame) {
                this.onFrame(this.frameIndex);
            }
        }
    }
    
    play() {
        this.playing = true;
        this.finished = false;
    }
    
    pause() {
        this.playing = false;
    }
    
    stop() {
        this.playing = false;
        this.frameIndex = 0;
        this.frameTimer = 0;
        this.finished = false;
    }
    
    getCurrentFrame() {
        return this.frames[this.frameIndex];
    }
    
    reset() {
        this.frameIndex = 0;
        this.frameTimer = 0;
        this.finished = false;
    }
}


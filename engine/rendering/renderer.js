export class Renderer {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.entities = [];
        this.layers = {
            background: [],
            main: [],
            foreground: [],
            ui: []
        };
    }
    
    addEntity(entity, layer = 'main') {
        if (!this.layers[layer]) {
            this.layers[layer] = [];
        }
        this.layers[layer].push(entity);
    }
    
    removeEntity(entity, layer = 'main') {
        if (!this.layers[layer]) return;
        
        const index = this.layers[layer].indexOf(entity);
        if (index !== -1) {
            this.layers[layer].splice(index, 1);
        }
    }
    
    clear() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
    
    render() {
        this.clear();
        
        // Render each layer in order
        for (const layer of ['background', 'main', 'foreground', 'ui']) {
            for (const entity of this.layers[layer]) {
                entity.render(this.ctx);
            }
        }
    }
}


export class Entity {
    constructor(x, y) {
        this.position = { x, y };
        this.components = {};
        this.tags = new Set();
        this.id = Entity.nextId++;
    }
    
    addComponent(componentName, component) {
        this.components[componentName] = component;
        component.entity = this;
        return this;
    }
    
    removeComponent(componentName) {
        if (this.components[componentName]) {
            delete this.components[componentName];
        }
        return this;
    }
    
    getComponent(componentName) {
        return this.components[componentName];
    }
    
    hasComponent(componentName) {
        return !!this.components[componentName];
    }
    
    addTag(tag) {
        this.tags.add(tag);
        return this;
    }
    
    removeTag(tag) {
        this.tags.delete(tag);
        return this;
    }
    
    hasTag(tag) {
        return this.tags.has(tag);
    }
    
    update(deltaTime) {
        for (const componentName in this.components) {
            if (this.components[componentName].update) {
                this.components[componentName].update(deltaTime);
            }
        }
    }
    
    render(ctx) {
        for (const componentName in this.components) {
            if (this.components[componentName].render) {
                this.components[componentName].render(ctx);
            }
        }
    }
}

Entity.nextId = 0;


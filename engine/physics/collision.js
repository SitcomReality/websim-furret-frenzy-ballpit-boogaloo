import { Vector } from './vector.js';

export class CollisionDetector {
    constructor() {
        // Collision detection methods
    }
    
    static circleVsCircle(circleA, circleB) {
        const distance = Vector.distance(circleA.position, circleB.position);
        return distance < circleA.radius + circleB.radius;
    }
    
    static circleVsRectangle(circle, rect) {
        // Find the closest point on the rectangle to the circle
        const closestX = Math.max(rect.position.x - rect.width/2, 
                          Math.min(circle.position.x, rect.position.x + rect.width/2));
        const closestY = Math.max(rect.position.y - rect.height/2, 
                          Math.min(circle.position.y, rect.position.y + rect.height/2));
        
        // Calculate the distance between the circle's center and this closest point
        const distanceX = circle.position.x - closestX;
        const distanceY = circle.position.y - closestY;
        const distanceSquared = distanceX * distanceX + distanceY * distanceY;
        
        // If the distance is less than the circle's radius, an intersection occurs
        return distanceSquared < (circle.radius * circle.radius);
    }
    
    static rectangleVsRectangle(rectA, rectB) {
        return (rectA.position.x - rectA.width/2 < rectB.position.x + rectB.width/2 &&
                rectA.position.x + rectA.width/2 > rectB.position.x - rectB.width/2 &&
                rectA.position.y - rectA.height/2 < rectB.position.y + rectB.height/2 &&
                rectA.position.y + rectA.height/2 > rectB.position.y - rectB.height/2);
    }
}


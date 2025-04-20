// Main game constants
export const GAME = {
    TITLE: "Furret Frenzy: Ballpit Boogaloo",
    VERSION: "1.0.0",
    CANVAS_WIDTH: 800,
    CANVAS_HEIGHT: 600,
    FPS: 60,
    DEBUG: false
};

// Physics constants
export const PHYSICS = {
    GRAVITY: 0.5,
    FRICTION: 0.05,
    RESTITUTION: 0.6, 
    TIME_STEP: 1/60,
    VELOCITY_ITERATIONS: 8,
    POSITION_ITERATIONS: 3
};

// Ferret constants
export const FERRET = {
    WIDTH: 70,
    HEIGHT: 20,
    SPEED: 5,
    JUMP_FORCE: 10,
    ROTATION_SPEED: 0.1,
    MAX_ROTATION: Math.PI / 4
};

// Ball constants
export const BALL = {
    MIN_RADIUS: 10,
    MAX_RADIUS: 30,
    DENSITY: 0.5,
    COLORS: [
        "#ff5252", 
        "#ffeb3b", 
        "#4caf50", 
        "#2196f3", 
        "#9c27b0",  
        "#ff9800", 
        "#00bcd4"  
    ],
    INITIAL_COUNT: 50,
    MAX_COUNT: 200
};

// UI constants
export const UI = {
    FONT_FAMILY: "Arial, sans-serif",
    PRIMARY_COLOR: "#FFD700", 
    SECONDARY_COLOR: "#ff5252",
    BUTTON_WIDTH: 180, 
    BUTTON_HEIGHT: 45, 
    PAUSE_BUTTON_COLOR: "#666",
    CONTROLS_BACKGROUND: "rgba(0, 0, 0, 0.7)"
};
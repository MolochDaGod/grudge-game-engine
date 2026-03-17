export class InputManager {
    constructor(scene, canvas) {
        this.scene = scene;
        this.canvas = canvas;
        this.keys = {};
        this.mousePosition = { x: 0, y: 0 };
        this.mouseButtons = {};
        this.touchPositions = [];
        
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Keyboard events
        window.addEventListener('keydown', (e) => {
            this.keys[e.code] = true;
        });

        window.addEventListener('keyup', (e) => {
            this.keys[e.code] = false;
        });

        // Mouse events
        this.canvas.addEventListener('mousemove', (e) => {
            this.mousePosition.x = e.clientX;
            this.mousePosition.y = e.clientY;
        });

        this.canvas.addEventListener('mousedown', (e) => {
            this.mouseButtons[e.button] = true;
        });

        this.canvas.addEventListener('mouseup', (e) => {
            this.mouseButtons[e.button] = false;
        });

        // Touch events
        this.canvas.addEventListener('touchstart', (e) => {
            this.touchPositions = Array.from(e.touches).map(touch => ({
                x: touch.clientX,
                y: touch.clientY,
                id: touch.identifier
            }));
        });

        this.canvas.addEventListener('touchmove', (e) => {
            this.touchPositions = Array.from(e.touches).map(touch => ({
                x: touch.clientX,
                y: touch.clientY,
                id: touch.identifier
            }));
        });

        this.canvas.addEventListener('touchend', (e) => {
            this.touchPositions = Array.from(e.touches).map(touch => ({
                x: touch.clientX,
                y: touch.clientY,
                id: touch.identifier
            }));
        });
    }

    isKeyPressed(keyCode) {
        return this.keys[keyCode] === true;
    }

    isMouseButtonPressed(button = 0) {
        return this.mouseButtons[button] === true;
    }

    getMousePosition() {
        return this.mousePosition;
    }

    getTouchPositions() {
        return this.touchPositions;
    }

    reset() {
        this.keys = {};
        this.mouseButtons = {};
        this.touchPositions = [];
    }
}


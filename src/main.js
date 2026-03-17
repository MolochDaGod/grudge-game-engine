import { GrudgeEngine } from './engine/GrudgeEngine.js';
import { GrudgeNFTIsland } from './game/GrudgeNFTIsland.js';

// Initialize the game when DOM is ready
window.addEventListener('DOMContentLoaded', async () => {
    try {
        // Create engine instance
        const canvas = document.getElementById('renderCanvas');
        const engine = new GrudgeEngine(canvas);
        
        // Initialize engine
        await engine.initialize();
        
        // Create and start the game
        const game = new GrudgeNFTIsland(engine);
        await game.initialize();
        
        // Hide loading screen
        const loadingScreen = document.getElementById('loading-screen');
        loadingScreen.classList.add('hidden');
        
        // Start game loop
        game.start();
        
        console.log('Grudge NFT Island loaded successfully!');
    } catch (error) {
        console.error('Failed to initialize game:', error);
        alert('Failed to load game. Check console for details.');
    }
});


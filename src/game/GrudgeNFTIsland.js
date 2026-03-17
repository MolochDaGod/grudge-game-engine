import * as BABYLON from '@babylonjs/core';
import { Island } from './entities/Island.js';
import { Player } from './entities/Player.js';
import { NFTManager } from './nft/NFTManager.js';
import { GameUI } from './ui/GameUI.js';

export class GrudgeNFTIsland {
    constructor(engine) {
        this.engine = engine;
        this.scene = engine.getScene();
        this.camera = engine.getCamera();
        this.island = null;
        this.player = null;
        this.nftManager = null;
        this.gameUI = null;
        this.gameState = {
            score: 0,
            resources: {
                wood: 100,
                stone: 50,
                gold: 10
            },
            nfts: []
        };
    }

    async initialize() {
        console.log('Initializing Grudge NFT Island...');
        
        // Create the island
        this.island = new Island(this.scene, this.engine.physicsSystem);
        await this.island.create();
        
        // Create the player
        this.player = new Player(this.scene, this.engine.physicsSystem, this.engine.inputManager);
        await this.player.create();
        
        // Initialize NFT manager
        this.nftManager = new NFTManager(this.engine.puterIntegration);
        await this.nftManager.initialize();
        
        // Create UI
        this.gameUI = new GameUI(this.scene);
        this.gameUI.create();
        this.updateUI();
        
        // Setup game loop
        this.setupGameLoop();
        
        // Load saved game data
        await this.loadGameData();
        
        console.log('Grudge NFT Island initialized!');
    }

    setupGameLoop() {
        this.scene.onBeforeRenderObservable.add(() => {
            this.update();
        });
    }

    update() {
        // Update player
        if (this.player) {
            this.player.update();
        }
        
        // Update island
        if (this.island) {
            this.island.update();
        }
        
        // Check for resource collection
        this.checkResourceCollection();
    }

    checkResourceCollection() {
        // Simple resource collection logic
        if (this.engine.inputManager.isKeyPressed('KeyE')) {
            this.collectResource('wood', 1);
        }
    }

    collectResource(type, amount) {
        if (this.gameState.resources[type] !== undefined) {
            this.gameState.resources[type] += amount;
            this.gameState.score += amount * 10;
            this.updateUI();
            this.saveGameData();
        }
    }

    updateUI() {
        if (this.gameUI) {
            this.gameUI.updateScore(this.gameState.score);
            this.gameUI.updateResources(this.gameState.resources);
        }
    }

    async saveGameData() {
        if (this.engine.puterIntegration) {
            await this.engine.puterIntegration.saveGameData('grudge_island_save', this.gameState);
        }
    }

    async loadGameData() {
        if (this.engine.puterIntegration) {
            const savedData = await this.engine.puterIntegration.loadGameData('grudge_island_save');
            if (savedData) {
                this.gameState = savedData;
                this.updateUI();
                console.log('Game data loaded');
            }
        }
    }

    start() {
        this.engine.start();
    }

    stop() {
        this.engine.stop();
    }
}


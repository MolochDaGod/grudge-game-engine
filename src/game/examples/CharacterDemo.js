/**
 * Character Demo - Example of creating and using characters with GLB models
 * 
 * This demonstrates how to:
 * 1. Create characters from different races
 * 2. Position them in the scene
 * 3. Play animations
 * 4. Handle character interactions
 */

import * as BABYLON from '@babylonjs/core';
import { Character } from '../entities/Character.js';
import { RACES } from '../races/RaceDefinitions.js';

export class CharacterDemo {
    constructor(engine) {
        this.engine = engine;
        this.scene = engine.scene;
        this.characters = [];
    }

    async initialize() {
        console.log('Initializing Character Demo...');
        
        // Create all 6 playable races in a line
        await this.createRaceShowcase();
        
        // Setup camera to view all characters
        this.setupDemoCamera();
        
        console.log('Character Demo initialized!');
    }

    async createRaceShowcase() {
        const raceIds = ['human', 'barbarian', 'elf', 'dwarf', 'orc', 'undead'];
        const spacing = 3; // Space between characters
        const startX = -(raceIds.length - 1) * spacing / 2;

        for (let i = 0; i < raceIds.length; i++) {
            const raceId = raceIds[i];
            const position = new BABYLON.Vector3(startX + (i * spacing), 0, 0);
            
            // Create character
            const character = new Character(
                this.scene,
                this.engine.physicsSystem,
                this.engine.assetManager,
                raceId,
                1 // Level 1
            );
            
            await character.create(position);
            this.characters.push(character);
            
            console.log(`Created ${character.race.name} at position ${i}`);
        }
    }

    setupDemoCamera() {
        // Position camera to view all characters
        if (this.engine.camera) {
            this.engine.camera.position = new BABYLON.Vector3(0, 3, -12);
            this.engine.camera.setTarget(new BABYLON.Vector3(0, 1, 0));
        }
    }

    /**
     * Example: Play animation on a specific character
     */
    playCharacterAnimation(characterIndex, animationName) {
        if (this.characters[characterIndex]) {
            this.characters[characterIndex].playAnimation(animationName);
        }
    }

    /**
     * Example: Play attack animation on all characters
     */
    playAllAttack() {
        this.characters.forEach(char => {
            char.playAnimation('attack');
        });
        
        // Return to idle after 2 seconds
        setTimeout(() => {
            this.characters.forEach(char => {
                char.playAnimation('idle');
            });
        }, 2000);
    }

    /**
     * Example: Create a single character at a specific position
     */
    async createSingleCharacter(raceId, position, level = 1) {
        const character = new Character(
            this.scene,
            this.engine.physicsSystem,
            this.engine.assetManager,
            raceId,
            level
        );
        
        await character.create(position);
        this.characters.push(character);
        
        return character;
    }

    /**
     * Example: Create a boss (Dragon)
     */
    async createBoss() {
        const dragon = new Character(
            this.scene,
            this.engine.physicsSystem,
            this.engine.assetManager,
            'dragon',
            10 // Level 10 boss
        );
        
        await dragon.create(new BABYLON.Vector3(0, 2, 10));
        this.characters.push(dragon);
        
        return dragon;
    }

    /**
     * Update loop (called every frame)
     */
    update() {
        // Update all characters
        this.characters.forEach(char => {
            if (char.update) {
                char.update();
            }
        });
    }

    /**
     * Clean up
     */
    dispose() {
        this.characters.forEach(char => {
            if (char.dispose) {
                char.dispose();
            }
        });
        this.characters = [];
    }
}

// Example usage in main.js:
/*
import { CharacterDemo } from './game/examples/CharacterDemo.js';

// After engine initialization:
const demo = new CharacterDemo(engine);
await demo.initialize();

// In game loop:
demo.update();

// Play animations:
demo.playAllAttack();
demo.playCharacterAnimation(0, 'walk'); // Make human walk
*/


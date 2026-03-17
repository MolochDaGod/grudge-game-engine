/**
 * GLB Export Demo
 * Demonstrates the complete GLB/GLTF pipeline:
 * - Terrain creation and export
 * - Scene export
 * - Character loading
 * - Physics integration
 */

import * as BABYLON from '@babylonjs/core';
import { TerrainSystem } from '../../engine/TerrainSystem.js';
import { SceneExporter } from '../../engine/SceneExporter.js';
import { PhysicsSystem } from '../../engine/PhysicsSystem.js';
import { Character } from '../entities/Character.js';

export class GLBExportDemo {
    constructor(engine) {
        this.engine = engine;
        this.scene = null;
        this.camera = null;
        this.physicsSystem = null;
        this.terrainSystem = null;
        this.sceneExporter = null;
    }

    async initialize() {
        console.log('🎮 Initializing GLB Export Demo...');

        // Create scene
        this.scene = new BABYLON.Scene(this.engine);
        this.scene.clearColor = new BABYLON.Color4(0.5, 0.7, 1.0, 1.0);

        // Create camera
        this.camera = new BABYLON.ArcRotateCamera(
            'camera',
            Math.PI / 4,
            Math.PI / 3,
            50,
            BABYLON.Vector3.Zero(),
            this.scene
        );
        this.camera.attachControl(this.engine.getRenderingCanvas(), true);
        this.camera.lowerRadiusLimit = 10;
        this.camera.upperRadiusLimit = 100;

        // Create light
        const light = new BABYLON.HemisphericLight(
            'light',
            new BABYLON.Vector3(0, 1, 0),
            this.scene
        );
        light.intensity = 0.7;

        // Initialize physics
        this.physicsSystem = new PhysicsSystem(this.scene);
        await this.physicsSystem.initialize();

        // Initialize systems
        this.terrainSystem = new TerrainSystem(this.scene, this.physicsSystem);
        this.sceneExporter = new SceneExporter(this.scene);

        // Create demo content
        await this.createDemoContent();

        // Setup UI
        this.setupUI();

        // Start render loop
        this.engine.runRenderLoop(() => {
            this.scene.render();
        });

        console.log('✓ GLB Export Demo ready!');
    }

    async createDemoContent() {
        console.log('Creating demo content...');

        // 1. Create terrain with heightfield physics
        console.log('1. Creating terrain...');
        const terrain = this.terrainSystem.createProcedural({
            width: 100,
            height: 100,
            subdivisions: 100,
            heightScale: 5,
            noiseScale: 0.1
        });

        // 2. Add some props (trees, rocks)
        console.log('2. Adding props...');
        this.createTrees();
        this.createRocks();

        // 3. Add a character (if GLB available, otherwise fallback)
        console.log('3. Adding character...');
        await this.createCharacter();

        console.log('✓ Demo content created!');
    }

    createTrees() {
        // Create simple tree models
        for (let i = 0; i < 10; i++) {
            const trunk = BABYLON.MeshBuilder.CreateCylinder(
                `tree_trunk_${i}`,
                { height: 4, diameter: 0.5 },
                this.scene
            );

            const leaves = BABYLON.MeshBuilder.CreateSphere(
                `tree_leaves_${i}`,
                { diameter: 3 },
                this.scene
            );
            leaves.position.y = 3;
            leaves.parent = trunk;

            // Position randomly
            const angle = Math.random() * Math.PI * 2;
            const distance = 20 + Math.random() * 30;
            trunk.position.x = Math.cos(angle) * distance;
            trunk.position.z = Math.sin(angle) * distance;

            // Get terrain height
            const height = this.terrainSystem.getHeightAtPosition(
                trunk.position.x,
                trunk.position.z
            );
            trunk.position.y = height + 2;

            // Materials
            const trunkMat = new BABYLON.StandardMaterial(`trunkMat_${i}`, this.scene);
            trunkMat.diffuseColor = new BABYLON.Color3(0.4, 0.2, 0.1);
            trunk.material = trunkMat;

            const leavesMat = new BABYLON.StandardMaterial(`leavesMat_${i}`, this.scene);
            leavesMat.diffuseColor = new BABYLON.Color3(0.1, 0.6, 0.1);
            leaves.material = leavesMat;
        }
    }

    createRocks() {
        // Create simple rock models
        for (let i = 0; i < 15; i++) {
            const rock = BABYLON.MeshBuilder.CreateSphere(
                `rock_${i}`,
                { diameter: 1 + Math.random() * 2, segments: 8 },
                this.scene
            );



    async createCharacter() {
        // Try to load GLB character, fallback to capsule
        try {
            const result = await this.sceneExporter.loadGLB('/models/characters/human_knight.glb', {
                position: new BABYLON.Vector3(0, 10, 0),
                scaling: new BABYLON.Vector3(1, 1, 1)
            });

            if (result && result.meshes.length > 0) {
                console.log('✓ Loaded character from GLB');

                // Add physics to character
                const characterMesh = result.meshes[0];
                this.physicsSystem.createPhysicsImpostor(characterMesh, 'capsule', {
                    mass: 1,
                    restitution: 0.1,
                    friction: 0.5
                });

                // Play animation if available
                if (result.animationGroups.length > 0) {
                    result.animationGroups[0].play(true);
                }
            }
        } catch (error) {
            console.log('Character GLB not found, using fallback capsule');

            // Create fallback capsule
            const capsule = BABYLON.MeshBuilder.CreateCapsule(
                'character',
                { height: 2, radius: 0.4 },
                this.scene
            );
            capsule.position = new BABYLON.Vector3(0, 10, 0);

            const mat = new BABYLON.StandardMaterial('characterMat', this.scene);
            mat.diffuseColor = new BABYLON.Color3(1, 0.84, 0); // Gold
            capsule.material = mat;

            // Add physics
            this.physicsSystem.createPhysicsImpostor(capsule, 'capsule', {
                mass: 1,
                restitution: 0.1,
                friction: 0.5
            });
        }
    }

    setupUI() {
        // Create UI for export buttons
        const advancedTexture = BABYLON.GUI.AdvancedDynamicTexture.CreateFullscreenUI('UI');

        // Export Terrain Button
        const exportTerrainBtn = BABYLON.GUI.Button.CreateSimpleButton(
            'exportTerrain',
            'Export Terrain to GLB'
        );
        exportTerrainBtn.width = '200px';
        exportTerrainBtn.height = '40px';
        exportTerrainBtn.color = 'white';
        exportTerrainBtn.background = 'green';
        exportTerrainBtn.top = '-200px';
        exportTerrainBtn.left = '-10px';
        exportTerrainBtn.horizontalAlignment = BABYLON.GUI.Control.HORIZONTAL_ALIGNMENT_RIGHT;
        exportTerrainBtn.verticalAlignment = BABYLON.GUI.Control.VERTICAL_ALIGNMENT_BOTTOM;
        exportTerrainBtn.onPointerClickObservable.add(() => {
            this.exportTerrain();
        });
        advancedTexture.addControl(exportTerrainBtn);

        // Export Scene Button
        const exportSceneBtn = BABYLON.GUI.Button.CreateSimpleButton(
            'exportScene',
            'Export Entire Scene to GLB'
        );
        exportSceneBtn.width = '200px';
        exportSceneBtn.height = '40px';
        exportSceneBtn.color = 'white';
        exportSceneBtn.background = 'blue';
        exportSceneBtn.top = '-150px';
        exportSceneBtn.left = '-10px';
        exportSceneBtn.horizontalAlignment = BABYLON.GUI.Control.HORIZONTAL_ALIGNMENT_RIGHT;
        exportSceneBtn.verticalAlignment = BABYLON.GUI.Control.VERTICAL_ALIGNMENT_BOTTOM;
        exportSceneBtn.onPointerClickObservable.add(() => {
            this.exportScene();
        });
        advancedTexture.addControl(exportSceneBtn);

        // Export Scene (GLTF) Button
        const exportGLTFBtn = BABYLON.GUI.Button.CreateSimpleButton(
            'exportGLTF',
            'Export Scene to GLTF (JSON)'
        );
        exportGLTFBtn.width = '200px';
        exportGLTFBtn.height = '40px';
        exportGLTFBtn.color = 'white';
        exportGLTFBtn.background = 'purple';
        exportGLTFBtn.top = '-100px';
        exportGLTFBtn.left = '-10px';
        exportGLTFBtn.horizontalAlignment = BABYLON.GUI.Control.HORIZONTAL_ALIGNMENT_RIGHT;
        exportGLTFBtn.verticalAlignment = BABYLON.GUI.Control.VERTICAL_ALIGNMENT_BOTTOM;
        exportGLTFBtn.onPointerClickObservable.add(() => {
            this.exportSceneGLTF();
        });
        advancedTexture.addControl(exportGLTFBtn);

        // Show Stats Button
        const statsBtn = BABYLON.GUI.Button.CreateSimpleButton(
            'stats',
            'Show Export Stats'
        );
        statsBtn.width = '200px';
        statsBtn.height = '40px';
        statsBtn.color = 'white';
        statsBtn.background = 'orange';
        statsBtn.top = '-50px';
        statsBtn.left = '-10px';
        statsBtn.horizontalAlignment = BABYLON.GUI.Control.HORIZONTAL_ALIGNMENT_RIGHT;
        statsBtn.verticalAlignment = BABYLON.GUI.Control.VERTICAL_ALIGNMENT_BOTTOM;
        statsBtn.onPointerClickObservable.add(() => {
            this.showStats();
        });
        advancedTexture.addControl(statsBtn);

        // Info text
        const infoText = new BABYLON.GUI.TextBlock();
        infoText.text = '🎮 GLB/GLTF Export Demo\nClick buttons to export scene';
        infoText.color = 'white';
        infoText.fontSize = 20;
        infoText.top = '10px';
        infoText.left = '10px';
        infoText.textHorizontalAlignment = BABYLON.GUI.Control.HORIZONTAL_ALIGNMENT_LEFT;
        infoText.textVerticalAlignment = BABYLON.GUI.Control.VERTICAL_ALIGNMENT_TOP;
        advancedTexture.addControl(infoText);
    }

    async exportTerrain() {
        console.log('📦 Exporting terrain to GLB...');
        await this.terrainSystem.exportToGLB('grudge_island_terrain.glb');
        alert('✓ Terrain exported to grudge_island_terrain.glb!\nCheck your downloads folder.');
    }

    async exportScene() {
        console.log('📦 Exporting entire scene to GLB...');
        await this.sceneExporter.exportSceneToGLB('grudge_island_scene.glb');
        alert('✓ Scene exported to grudge_island_scene.glb!\nCheck your downloads folder.');
    }

    async exportSceneGLTF() {
        console.log('📦 Exporting scene to GLTF (JSON)...');
        await this.sceneExporter.exportSceneToGLTF('grudge_island_scene');
        alert('✓ Scene exported to grudge_island_scene.gltf!\nCheck your downloads folder.');
    }

    showStats() {
        const stats = this.sceneExporter.getExportStats();
        const message = `
📊 Scene Export Statistics:

Meshes: ${stats.meshes}
Materials: ${stats.materials}
Textures: ${stats.textures}
Lights: ${stats.lights}
Cameras: ${stats.cameras}
Animations: ${stats.animationGroups}
        `;
        alert(message);
    }
}

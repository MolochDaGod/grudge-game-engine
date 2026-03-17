import * as BABYLON from "@babylonjs/core";
import { TerrainSystem } from "../../engine/TerrainSystem.js";

export class Island {
  constructor(scene, physicsSystem) {
    this.scene = scene;
    this.physicsSystem = physicsSystem;
    this.terrainSystem = new TerrainSystem(scene, physicsSystem);
    this.terrain = null;
    this.water = null;
    this.trees = [];
    this.rocks = [];
  }

  async create() {
    console.log("Creating island with GLB-ready terrain...");

    // Create terrain using TerrainSystem
    this.createTerrain();

    // Create water
    this.createWater();

    // Add vegetation
    this.addTrees();

    // Add rocks
    this.addRocks();

    // Add decorations
    this.addDecorations();
  }

  createTerrain() {
    // Use TerrainSystem for proper heightfield physics
    this.terrain = this.terrainSystem.createProcedural({
      width: 100,
      height: 100,
      subdivisions: 50,
      heightScale: 5,
      noiseScale: 0.1,
    });

    console.log("✓ Terrain created with Cannon.js heightfield physics");
  }

  /**
   * Export island terrain to GLB
   */
  async exportTerrain(filename = "island_terrain.glb") {
    return await this.terrainSystem.exportToGLB(filename);
  }

  /**
   * Load island terrain from GLB
   */
  async loadTerrain(glbUrl) {
    this.terrain = await this.terrainSystem.loadFromGLB(glbUrl);
    return this.terrain;
  }

  createWater() {
    const waterMaterial = new BABYLON.StandardMaterial("waterMat", this.scene);
    waterMaterial.diffuseColor = new BABYLON.Color3(0.1, 0.4, 0.8);
    waterMaterial.specularColor = new BABYLON.Color3(0.8, 0.8, 1);
    waterMaterial.alpha = 0.7;

    const water = BABYLON.MeshBuilder.CreateGround(
      "water",
      {
        width: 120,
        height: 120,
      },
      this.scene
    );

    water.position.y = -0.5;
    water.material = waterMaterial;

    this.water = water;

    // Animate water
    this.scene.registerBeforeRender(() => {
      if (this.water) {
        waterMaterial.alpha = 0.7 + Math.sin(Date.now() * 0.001) * 0.1;
      }
    });
  }

  addTrees() {
    for (let i = 0; i < 20; i++) {
      const tree = this.createTree();
      const angle = Math.random() * Math.PI * 2;
      const distance = 20 + Math.random() * 30;
      tree.position.x = Math.cos(angle) * distance;
      tree.position.z = Math.sin(angle) * distance;
      tree.position.y = 2;
      this.trees.push(tree);
    }
  }

  createTree() {
    const trunk = BABYLON.MeshBuilder.CreateCylinder(
      "trunk",
      {
        height: 4,
        diameter: 0.5,
      },
      this.scene
    );

    const trunkMat = new BABYLON.StandardMaterial("trunkMat", this.scene);
    trunkMat.diffuseColor = new BABYLON.Color3(0.4, 0.2, 0.1);
    trunk.material = trunkMat;

    const leaves = BABYLON.MeshBuilder.CreateSphere(
      "leaves",
      {
        diameter: 3,
      },
      this.scene
    );
    leaves.position.y = 3;
    leaves.parent = trunk;

    const leavesMat = new BABYLON.StandardMaterial("leavesMat", this.scene);
    leavesMat.diffuseColor = new BABYLON.Color3(0.1, 0.6, 0.1);
    leaves.material = leavesMat;

    return trunk;
  }

  addRocks() {
    for (let i = 0; i < 15; i++) {
      const rock = this.createRock();
      const angle = Math.random() * Math.PI * 2;
      const distance = 15 + Math.random() * 35;
      rock.position.x = Math.cos(angle) * distance;
      rock.position.z = Math.sin(angle) * distance;
      rock.position.y = 0.5;
      this.rocks.push(rock);
    }
  }

  createRock() {
    const rock = BABYLON.MeshBuilder.CreateSphere(
      "rock",
      {
        diameter: 1 + Math.random() * 2,
        segments: 8,
      },
      this.scene
    );

    const rockMat = new BABYLON.StandardMaterial("rockMat", this.scene);
    rockMat.diffuseColor = new BABYLON.Color3(0.5, 0.5, 0.5);
    rock.material = rockMat;

    return rock;
  }

  addDecorations() {
    // Add some palm trees or other island decorations
    console.log("Island decorations added");
  }

  update() {
    // Update island animations if any
  }
}

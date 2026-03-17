/**
 * Create and Export Demo - Option 1
 *
 * This demo shows how to:
 * 1. Create terrain procedurally in the engine
 * 2. Create props (trees, rocks, buildings)
 * 3. Export everything to GLB for reuse
 * 4. Load the exported GLB back
 */

import * as BABYLON from "@babylonjs/core";
import "@babylonjs/gui";
import { TerrainSystem } from "../../engine/TerrainSystem.js";
import { SceneExporter } from "../../engine/SceneExporter.js";
import { PhysicsSystem } from "../../engine/PhysicsSystem.js";

export class CreateAndExportDemo {
  constructor(engine) {
    this.engine = engine;
    this.scene = null;
    this.camera = null;
    this.physicsSystem = null;
    this.terrainSystem = null;
    this.sceneExporter = null;
    this.props = [];
  }

  async initialize() {
    console.log("🎮 Create and Export Demo - Starting...");

    // Create scene
    this.scene = new BABYLON.Scene(this.engine);
    this.scene.clearColor = new BABYLON.Color4(0.5, 0.7, 1.0, 1.0);

    // Setup camera
    this.camera = new BABYLON.ArcRotateCamera(
      "camera",
      -Math.PI / 2,
      Math.PI / 3,
      80,
      new BABYLON.Vector3(0, 0, 0),
      this.scene
    );
    this.camera.attachControl(this.engine.getRenderingCanvas(), true);
    this.camera.lowerRadiusLimit = 20;
    this.camera.upperRadiusLimit = 200;
    this.camera.wheelPrecision = 50;

    // Setup lighting
    const light = new BABYLON.HemisphericLight(
      "light",
      new BABYLON.Vector3(0, 1, 0),
      this.scene
    );
    light.intensity = 0.8;

    const dirLight = new BABYLON.DirectionalLight(
      "dirLight",
      new BABYLON.Vector3(-1, -2, -1),
      this.scene
    );
    dirLight.intensity = 0.5;

    // Initialize physics
    this.physicsSystem = new PhysicsSystem(this.scene);
    await this.physicsSystem.initialize();

    // Initialize systems
    this.terrainSystem = new TerrainSystem(this.scene, this.physicsSystem);
    this.sceneExporter = new SceneExporter(this.scene);

    // Create content
    await this.createContent();

    // Setup UI
    this.setupUI();

    // Start render loop
    this.engine.runRenderLoop(() => {
      this.scene.render();
    });

    console.log("✓ Demo ready! Create your scene and export to GLB.");
  }

  async createContent() {
    console.log("📦 Creating procedural content...");

    // Step 1: Create terrain
    console.log("1️⃣ Creating terrain...");
    this.createTerrain();

    // Step 2: Create trees
    console.log("2️⃣ Creating trees...");
    this.createTrees(15);

    // Step 3: Create rocks
    console.log("3️⃣ Creating rocks...");
    this.createRocks(20);

    // Step 4: Create a simple building
    console.log("4️⃣ Creating building...");
    this.createBuilding();

    console.log("✓ Content created! Ready to export.");
  }

  createTerrain() {
    // Create procedural terrain with heightfield physics
    const terrain = this.terrainSystem.createProcedural({
      width: 100,
      height: 100,
      subdivisions: 100,
      heightScale: 5,
      noiseScale: 0.1,
    });

    console.log("✓ Terrain created with Cannon.js heightfield physics");
    return terrain;
  }

  createTrees(count) {
    for (let i = 0; i < count; i++) {
      // Create trunk
      const trunk = BABYLON.MeshBuilder.CreateCylinder(
        `tree_trunk_${i}`,
        { height: 5, diameterTop: 0.3, diameterBottom: 0.6 },
        this.scene
      );

      const trunkMat = new BABYLON.StandardMaterial(
        `trunkMat_${i}`,
        this.scene
      );
      trunkMat.diffuseColor = new BABYLON.Color3(0.4, 0.25, 0.1);
      trunk.material = trunkMat;

      // Create leaves
      const leaves = BABYLON.MeshBuilder.CreateSphere(
        `tree_leaves_${i}`,
        { diameter: 4, segments: 8 },
        this.scene
      );
      leaves.position.y = 3.5;
      leaves.parent = trunk;

      const leavesMat = new BABYLON.StandardMaterial(
        `leavesMat_${i}`,
        this.scene
      );
      leavesMat.diffuseColor = new BABYLON.Color3(0.1, 0.6, 0.1);
      leaves.material = leavesMat;

      // Position randomly on terrain
      const angle = Math.random() * Math.PI * 2;
      const distance = 20 + Math.random() * 30;
      trunk.position.x = Math.cos(angle) * distance;
      trunk.position.z = Math.sin(angle) * distance;

      // Get terrain height
      const height = this.terrainSystem.getHeightAtPosition(
        trunk.position.x,
        trunk.position.z
      );
      trunk.position.y = height + 2.5;

      this.props.push(trunk);
    }
  }

  createRocks(count) {
    for (let i = 0; i < count; i++) {
      // Create rock with irregular shape
      const rock = BABYLON.MeshBuilder.CreateSphere(
        `rock_${i}`,
        {
          diameter: 1 + Math.random() * 2.5,
          segments: 6 + Math.floor(Math.random() * 4),
        },
        this.scene
      );

      // Deform slightly for irregular look
      const positions = rock.getVerticesData(BABYLON.VertexBuffer.PositionKind);
      for (let j = 0; j < positions.length; j += 3) {
        positions[j] *= 0.8 + Math.random() * 0.4;
        positions[j + 1] *= 0.8 + Math.random() * 0.4;
        positions[j + 2] *= 0.8 + Math.random() * 0.4;
      }
      rock.updateVerticesData(BABYLON.VertexBuffer.PositionKind, positions);

      const rockMat = new BABYLON.StandardMaterial(`rockMat_${i}`, this.scene);
      rockMat.diffuseColor = new BABYLON.Color3(0.5, 0.5, 0.5);
      rockMat.specularColor = new BABYLON.Color3(0.1, 0.1, 0.1);
      rock.material = rockMat;

      // Position randomly
      const angle = Math.random() * Math.PI * 2;
      const distance = 10 + Math.random() * 40;
      rock.position.x = Math.cos(angle) * distance;
      rock.position.z = Math.sin(angle) * distance;

      // Get terrain height
      const height = this.terrainSystem.getHeightAtPosition(
        rock.position.x,
        rock.position.z
      );
      rock.position.y = height + rock.scaling.y * 0.5;

      // Random rotation
      rock.rotation.x = Math.random() * 0.3;
      rock.rotation.z = Math.random() * 0.3;

      this.props.push(rock);
    }
  }

  createBuilding() {
    // Create a simple castle/tower
    const base = BABYLON.MeshBuilder.CreateBox(
      "building_base",
      { width: 8, height: 10, depth: 8 },
      this.scene
    );

    const baseMat = new BABYLON.StandardMaterial("baseMat", this.scene);
    baseMat.diffuseColor = new BABYLON.Color3(0.6, 0.6, 0.6);
    base.material = baseMat;

    // Position at center
    base.position.x = 0;
    base.position.z = 0;
    const height = this.terrainSystem.getHeightAtPosition(0, 0);
    base.position.y = height + 5;

    // Add roof
    const roof = BABYLON.MeshBuilder.CreateCylinder(
      "building_roof",
      { height: 3, diameterTop: 0, diameterBottom: 10, tessellation: 4 },
      this.scene
    );
    roof.position.y = 6.5;
    roof.parent = base;

    const roofMat = new BABYLON.StandardMaterial("roofMat", this.scene);
    roofMat.diffuseColor = new BABYLON.Color3(0.6, 0.2, 0.1);
    roof.material = roofMat;

    // Add door
    const door = BABYLON.MeshBuilder.CreateBox(
      "building_door",
      { width: 2, height: 3, depth: 0.2 },
      this.scene
    );
    door.position.y = -3.5;
    door.position.z = 4.1;
    door.parent = base;

    const doorMat = new BABYLON.StandardMaterial("doorMat", this.scene);
    doorMat.diffuseColor = new BABYLON.Color3(0.3, 0.2, 0.1);
    door.material = doorMat;

    this.props.push(base);
  }

  setupUI() {
    const advancedTexture =
      BABYLON.GUI.AdvancedDynamicTexture.CreateFullscreenUI("UI");

    // Title
    const title = new BABYLON.GUI.TextBlock();
    title.text = "🎮 Create & Export Demo - Option 1";
    title.color = "white";
    title.fontSize = 24;
    title.fontWeight = "bold";
    title.top = "20px";
    title.textHorizontalAlignment =
      BABYLON.GUI.Control.HORIZONTAL_ALIGNMENT_CENTER;
    title.textVerticalAlignment = BABYLON.GUI.Control.VERTICAL_ALIGNMENT_TOP;
    advancedTexture.addControl(title);

    // Instructions
    const instructions = new BABYLON.GUI.TextBlock();
    instructions.text =
      "Scene created procedurally in engine\nClick buttons to export to GLB";
    instructions.color = "white";
    instructions.fontSize = 16;
    instructions.top = "60px";
    instructions.textHorizontalAlignment =
      BABYLON.GUI.Control.HORIZONTAL_ALIGNMENT_CENTER;
    instructions.textVerticalAlignment =
      BABYLON.GUI.Control.VERTICAL_ALIGNMENT_TOP;
    advancedTexture.addControl(instructions);

    // Button panel
    const panel = new BABYLON.GUI.StackPanel();
    panel.width = "220px";
    panel.horizontalAlignment = BABYLON.GUI.Control.HORIZONTAL_ALIGNMENT_RIGHT;
    panel.verticalAlignment = BABYLON.GUI.Control.VERTICAL_ALIGNMENT_BOTTOM;
    panel.top = "-20px";
    panel.left = "-20px";
    advancedTexture.addControl(panel);

    // Export Terrain Only button
    const exportTerrainBtn = BABYLON.GUI.Button.CreateSimpleButton(
      "exportTerrain",
      "📦 Export Terrain Only"
    );
    exportTerrainBtn.width = "200px";
    exportTerrainBtn.height = "40px";
    exportTerrainBtn.color = "white";
    exportTerrainBtn.background = "green";
    exportTerrainBtn.paddingBottom = "10px";
    exportTerrainBtn.onPointerClickObservable.add(() => {
      this.exportTerrainOnly();
    });
    panel.addControl(exportTerrainBtn);

    // Export Scene (GLB) button
    const exportSceneBtn = BABYLON.GUI.Button.CreateSimpleButton(
      "exportScene",
      "📦 Export Full Scene (GLB)"
    );
    exportSceneBtn.width = "200px";
    exportSceneBtn.height = "40px";
    exportSceneBtn.color = "white";
    exportSceneBtn.background = "blue";
    exportSceneBtn.paddingBottom = "10px";
    exportSceneBtn.onPointerClickObservable.add(() => {
      this.exportFullScene();
    });
    panel.addControl(exportSceneBtn);

    // Export Scene (GLTF) button
    const exportGLTFBtn = BABYLON.GUI.Button.CreateSimpleButton(
      "exportGLTF",
      "📦 Export Scene (GLTF)"
    );
    exportGLTFBtn.width = "200px";
    exportGLTFBtn.height = "40px";
    exportGLTFBtn.color = "white";
    exportGLTFBtn.background = "purple";
    exportGLTFBtn.paddingBottom = "10px";
    exportGLTFBtn.onPointerClickObservable.add(() => {
      this.exportSceneGLTF();
    });
    panel.addControl(exportGLTFBtn);

    // Export Optimized button
    const exportOptimizedBtn = BABYLON.GUI.Button.CreateSimpleButton(
      "exportOptimized",
      "⚡ Export Optimized"
    );
    exportOptimizedBtn.width = "200px";
    exportOptimizedBtn.height = "40px";
    exportOptimizedBtn.color = "white";
    exportOptimizedBtn.background = "orange";
    exportOptimizedBtn.paddingBottom = "10px";
    exportOptimizedBtn.onPointerClickObservable.add(() => {
      this.exportOptimized();
    });
    panel.addControl(exportOptimizedBtn);

    // Show Stats button
    const statsBtn = BABYLON.GUI.Button.CreateSimpleButton(
      "stats",
      "📊 Show Stats"
    );
    statsBtn.width = "200px";
    statsBtn.height = "40px";
    statsBtn.color = "white";
    statsBtn.background = "gray";
    statsBtn.onPointerClickObservable.add(() => {
      this.showStats();
    });
    panel.addControl(statsBtn);
  }

  async exportTerrainOnly() {
    console.log("📦 Exporting terrain only...");
    await this.terrainSystem.exportToGLB("grudge_terrain.glb");
    alert(
      "✓ Terrain exported to grudge_terrain.glb!\n\nCheck your downloads folder.\n\nYou can now:\n1. Use this terrain in other projects\n2. Edit it in Blender\n3. Load it back with loadFromGLB()"
    );
  }

  async exportFullScene() {
    console.log("📦 Exporting full scene to GLB...");
    await this.sceneExporter.exportSceneToGLB("grudge_island_full.glb");
    alert(
      "✓ Full scene exported to grudge_island_full.glb!\n\nIncludes:\n- Terrain with physics\n- Trees (15)\n- Rocks (20)\n- Building\n\nCheck your downloads folder!"
    );
  }

  async exportSceneGLTF() {
    console.log("📦 Exporting scene to GLTF (JSON)...");
    await this.sceneExporter.exportSceneToGLTF("grudge_island_full");
    alert(
      "✓ Scene exported to grudge_island_full.gltf!\n\nGLTF format:\n- Human-readable JSON\n- Easier to debug\n- Separate texture files\n\nCheck your downloads folder!"
    );
  }

  async exportOptimized() {
    console.log("⚡ Optimizing and exporting...");

    // Optimize scene
    this.sceneExporter.optimizeForExport();

    // Bake textures
    await this.sceneExporter.bakeTextures();

    // Export with optimization
    await this.sceneExporter.exportSceneToGLB("grudge_island_optimized.glb");

    alert(
      "✓ Optimized scene exported!\n\nOptimizations applied:\n- Meshes merged\n- Textures baked\n- Smaller file size\n\nFile: grudge_island_optimized.glb"
    );
  }

  showStats() {
    const stats = this.sceneExporter.getExportStats();
    const message = `
📊 Scene Statistics:

Meshes: ${stats.meshes}
Materials: ${stats.materials}
Textures: ${stats.textures}
Lights: ${stats.lights}
Cameras: ${stats.cameras}

Props Created:
- Trees: 15
- Rocks: 20
- Buildings: 1
- Terrain: 1 (with heightfield physics)

Ready to export!
        `;
    alert(message);
  }
}

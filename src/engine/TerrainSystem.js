/**
 * Terrain System with GLB/GLTF Export Support
 * Handles terrain generation, heightmaps, and Cannon.js physics
 */

import * as BABYLON from "@babylonjs/core";

export class TerrainSystem {
  constructor(scene, physicsSystem) {
    this.scene = scene;
    this.physicsSystem = physicsSystem;
    this.terrain = null;
    this.heightData = null;
    this.terrainMaterial = null;
  }

  /**
   * Create terrain from heightmap image
   */
  async createFromHeightmap(heightmapUrl, options = {}) {
    const {
      width = 100,
      height = 100,
      subdivisions = 100,
      minHeight = 0,
      maxHeight = 10,
      textureUrl = null,
    } = options;

    console.log("Creating terrain from heightmap...");

    // Create ground from heightmap
    this.terrain = BABYLON.MeshBuilder.CreateGroundFromHeightMap(
      "terrain",
      heightmapUrl,
      {
        width,
        height,
        subdivisions,
        minHeight,
        maxHeight,
        onReady: (mesh) => {
          this.onTerrainReady(mesh, options);
        },
      },
      this.scene
    );

    return this.terrain;
  }

  /**
   * Create procedural terrain
   */
  createProcedural(options = {}) {
    const {
      width = 100,
      height = 100,
      subdivisions = 100,
      heightScale = 5,
      noiseScale = 0.1,
    } = options;

    console.log("Creating procedural terrain...");

    // Create base ground
    this.terrain = BABYLON.MeshBuilder.CreateGround(
      "terrain",
      { width, height, subdivisions },
      this.scene
    );

    // Apply procedural height
    const positions = this.terrain.getVerticesData(
      BABYLON.VertexBuffer.PositionKind
    );
    this.heightData = [];

    for (let i = 0; i < positions.length; i += 3) {
      const x = positions[i];
      const z = positions[i + 2];

      // Simple Perlin-like noise
      const height =
        this.generateHeight(x * noiseScale, z * noiseScale) * heightScale;
      positions[i + 1] = height;
      this.heightData.push(height);
    }

    this.terrain.updateVerticesData(
      BABYLON.VertexBuffer.PositionKind,
      positions
    );
    this.terrain.createNormals(true);

    this.onTerrainReady(this.terrain, options);

    return this.terrain;
  }

  /**
   * Simple noise function for procedural generation
   */
  generateHeight(x, z) {
    const noise1 = Math.sin(x) * Math.cos(z);
    const noise2 = Math.sin(x * 2.5) * Math.cos(z * 2.5) * 0.5;
    const noise3 = Math.sin(x * 5) * Math.cos(z * 5) * 0.25;
    return (noise1 + noise2 + noise3) / 1.75;
  }

  /**
   * Called when terrain is ready
   */
  onTerrainReady(mesh, options) {
    console.log("Terrain ready, applying material and physics...");

    // Apply material
    this.applyMaterial(mesh, options);

    // Add physics
    if (this.physicsSystem) {
      this.physicsSystem.createHeightfieldTerrain(mesh, this.heightData, {
        mass: 0,
        restitution: 0.2,
        friction: 0.8,
      });
    }

    // Enable shadows
    mesh.receiveShadows = true;
  }

  /**
   * Apply material to terrain
   */
  applyMaterial(mesh, options = {}) {
    const { textureUrl } = options;

    this.terrainMaterial = new BABYLON.StandardMaterial(
      "terrainMat",
      this.scene
    );

    if (textureUrl) {
      // Load texture from URL
      const texture = new BABYLON.Texture(textureUrl, this.scene);
      texture.uScale = 10;
      texture.vScale = 10;
      this.terrainMaterial.diffuseTexture = texture;
    } else {
      // Create procedural texture
      this.createProceduralTexture();
    }

    this.terrainMaterial.specularColor = new BABYLON.Color3(0.1, 0.1, 0.1);
    mesh.material = this.terrainMaterial;
  }

  /**
   * Create procedural terrain texture
   */
  createProceduralTexture() {
    const texture = new BABYLON.DynamicTexture(
      "terrainTexture",
      512,
      this.scene
    );
    const ctx = texture.getContext();

    // Create gradient from sand to grass to rock
    const gradient = ctx.createLinearGradient(0, 0, 512, 512);
    gradient.addColorStop(0, "#C2B280"); // Sand
    gradient.addColorStop(0.3, "#8B7355"); // Dirt
    gradient.addColorStop(0.6, "#6B8E23"); // Grass
    gradient.addColorStop(1, "#556B2F"); // Dark grass

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 512, 512);
    texture.update();

    this.terrainMaterial.diffuseTexture = texture;
  }

  /**
   * Export terrain to GLB format
   * This allows saving the terrain for reuse
   */
  async exportToGLB(filename = "terrain.glb") {
    if (!this.terrain) {
      console.error("No terrain to export");
      return null;
    }

    try {
      // Use GLTF exporter
      const GLTF2Export = await import("@babylonjs/serializers");

      // Export as GLB (binary)
      const glb = await GLTF2Export.GLTF2Export.GLBAsync(this.scene, filename, {
        shouldExportNode: (node) => {
          // Only export terrain and related meshes
          return node === this.terrain || node.parent === this.terrain;
        },
        exportWithoutWaitingForScene: true,
      });

      // Download the file
      glb.downloadFiles();

      console.log(`Terrain exported to ${filename}`);
      return glb;
    } catch (error) {
      console.error("Failed to export terrain:", error);
      return null;
    }
  }

  /**
   * Export terrain to GLTF format (JSON + bin)
   * Better for debugging and editing
   */
  async exportToGLTF(filename = "terrain") {
    if (!this.terrain) {
      console.error("No terrain to export");
      return null;
    }

    try {
      const GLTF2Export = await import("@babylonjs/serializers");

      // Export as GLTF (JSON + separate bin file)
      const gltf = await GLTF2Export.GLTF2Export.GLTFAsync(
        this.scene,
        filename,
        {
          shouldExportNode: (node) => {
            return node === this.terrain || node.parent === this.terrain;
          },
          exportWithoutWaitingForScene: true,
        }
      );

      gltf.downloadFiles();

      console.log(`Terrain exported to ${filename}.gltf`);
      return gltf;
    } catch (error) {
      console.error("Failed to export terrain:", error);
      return null;
    }
  }

  /**
   * Load terrain from GLB file
   */
  async loadFromGLB(glbUrl) {
    try {
      const result = await BABYLON.SceneLoader.ImportMeshAsync(
        "",
        glbUrl,
        "",
        this.scene
      );

      this.terrain = result.meshes[0];

      // Add physics
      if (this.physicsSystem) {
        this.physicsSystem.createPhysicsImpostor(this.terrain, "mesh", {
          mass: 0,
          restitution: 0.2,
          friction: 0.8,
        });
      }

      console.log("Terrain loaded from GLB");
      return this.terrain;
    } catch (error) {
      console.error("Failed to load terrain from GLB:", error);
      return null;
    }
  }

  /**
   * Get height at specific world position
   */
  getHeightAtPosition(x, z) {
    if (!this.terrain) return 0;

    const ray = new BABYLON.Ray(
      new BABYLON.Vector3(x, 100, z),
      new BABYLON.Vector3(0, -1, 0)
    );

    const hit = this.scene.pickWithRay(ray, (mesh) => mesh === this.terrain);

    return hit.hit ? hit.pickedPoint.y : 0;
  }

  /**
   * Dispose terrain
   */
  dispose() {
    if (this.terrain) {
      this.terrain.dispose();
      this.terrain = null;
    }
    if (this.terrainMaterial) {
      this.terrainMaterial.dispose();
      this.terrainMaterial = null;
    }
    this.heightData = null;
  }
}

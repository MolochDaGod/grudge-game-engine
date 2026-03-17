import * as BABYLON from "@babylonjs/core";
import * as CANNON from "cannon";

export class PhysicsSystem {
  constructor(scene) {
    this.scene = scene;
    this.physicsPlugin = null;
    this.world = null;
  }

  async initialize() {
    try {
      // Create Cannon.js plugin with iterations for better stability
      this.physicsPlugin = new BABYLON.CannonJSPlugin(true, 10, CANNON);

      // Enable physics in scene
      this.scene.enablePhysics(
        new BABYLON.Vector3(0, -9.81, 0),
        this.physicsPlugin
      );

      // Get direct access to Cannon.js world for advanced features
      this.world = this.physicsPlugin.world;

      // Configure Cannon.js world for better performance
      this.world.broadphase = new CANNON.NaiveBroadphase();
      this.world.solver.iterations = 10;
      this.world.defaultContactMaterial.friction = 0.5;
      this.world.defaultContactMaterial.restitution = 0.3;

      console.log("Physics system initialized with Cannon.js");
    } catch (error) {
      console.error("Failed to initialize physics:", error);
    }
  }

  createPhysicsImpostor(mesh, type, options = {}) {
    const defaultOptions = {
      mass: 1,
      restitution: 0.3,
      friction: 0.5,
      ...options,
    };

    let impostorType;
    switch (type) {
      case "box":
        impostorType = BABYLON.PhysicsImpostor.BoxImpostor;
        break;
      case "sphere":
        impostorType = BABYLON.PhysicsImpostor.SphereImpostor;
        break;
      case "capsule":
        impostorType = BABYLON.PhysicsImpostor.CapsuleImpostor;
        break;
      case "cylinder":
        impostorType = BABYLON.PhysicsImpostor.CylinderImpostor;
        break;
      case "plane":
        impostorType = BABYLON.PhysicsImpostor.PlaneImpostor;
        break;
      case "mesh":
        impostorType = BABYLON.PhysicsImpostor.MeshImpostor;
        break;
      case "heightmap":
        impostorType = BABYLON.PhysicsImpostor.HeightmapImpostor;
        break;
      default:
        impostorType = BABYLON.PhysicsImpostor.BoxImpostor;
    }

    mesh.physicsImpostor = new BABYLON.PhysicsImpostor(
      mesh,
      impostorType,
      defaultOptions,
      this.scene
    );

    return mesh.physicsImpostor;
  }

  /**
   * Create heightfield terrain physics for Cannon.js
   * This provides accurate collision for terrain meshes
   */
  createHeightfieldTerrain(mesh, heightData, options = {}) {
    const defaultOptions = {
      mass: 0, // Terrain is static
      restitution: 0.2,
      friction: 0.8,
      ...options,
    };

    // Use heightmap impostor for terrain
    mesh.physicsImpostor = new BABYLON.PhysicsImpostor(
      mesh,
      BABYLON.PhysicsImpostor.HeightmapImpostor,
      defaultOptions,
      this.scene
    );

    return mesh.physicsImpostor;
  }

  applyForce(mesh, force, contactPoint) {
    if (mesh.physicsImpostor) {
      mesh.physicsImpostor.applyForce(force, contactPoint);
    }
  }

  applyImpulse(mesh, impulse, contactPoint) {
    if (mesh.physicsImpostor) {
      mesh.physicsImpostor.applyImpulse(impulse, contactPoint);
    }
  }
}

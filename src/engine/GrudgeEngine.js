import * as BABYLON from "@babylonjs/core";
import "@babylonjs/loaders";
import { PuterIntegration } from "./PuterIntegration.js";
import { PhysicsSystem } from "./PhysicsSystem.js";
import { InputManager } from "./InputManager.js";
import { AssetManager } from "./AssetManager.js";
import { SpriteManager } from "./SpriteManager.js";

export class GrudgeEngine {
  constructor(canvas) {
    this.canvas = canvas;
    this.engine = null;
    this.scene = null;
    this.camera = null;
    this.puterIntegration = null;
    this.physicsSystem = null;
    this.inputManager = null;
    this.assetManager = null;
    this.isRunning = false;
  }

  async initialize() {
    console.log("Initializing Grudge Engine...");

    // Create Babylon.js engine
    this.engine = new BABYLON.Engine(this.canvas, true, {
      preserveDrawingBuffer: true,
      stencil: true,
      disableWebGL2Support: false,
    });

    // Create scene
    this.scene = new BABYLON.Scene(this.engine);
    this.scene.clearColor = new BABYLON.Color4(0.5, 0.7, 1.0, 1.0);

    // Enable physics
    this.physicsSystem = new PhysicsSystem(this.scene);
    await this.physicsSystem.initialize();

    // Setup camera
    this.setupCamera();

    // Setup lighting
    this.setupLighting();

    // Initialize subsystems
    this.inputManager = new InputManager(this.scene, this.canvas);
    this.assetManager = new AssetManager(this.scene);
    this.puterIntegration = new PuterIntegration();

    // Initialize Puter.js
    await this.puterIntegration.initialize();

    // Handle window resize
    window.addEventListener("resize", () => {
      this.engine.resize();
    });

    console.log("Grudge Engine initialized successfully!");
  }

  setupCamera() {
    // Create arc rotate camera
    this.camera = new BABYLON.ArcRotateCamera(
      "mainCamera",
      Math.PI / 2,
      Math.PI / 3,
      50,
      new BABYLON.Vector3(0, 0, 0),
      this.scene
    );

    this.camera.attachControl(this.canvas, true);
    this.camera.lowerRadiusLimit = 10;
    this.camera.upperRadiusLimit = 200;
    this.camera.wheelPrecision = 50;
    this.camera.panningSensibility = 50;
  }

  setupLighting() {
    // Hemispheric light for ambient lighting
    const hemisphericLight = new BABYLON.HemisphericLight(
      "hemisphericLight",
      new BABYLON.Vector3(0, 1, 0),
      this.scene
    );
    hemisphericLight.intensity = 0.7;

    // Directional light for sun
    const directionalLight = new BABYLON.DirectionalLight(
      "sunLight",
      new BABYLON.Vector3(-1, -2, -1),
      this.scene
    );
    directionalLight.position = new BABYLON.Vector3(20, 40, 20);
    directionalLight.intensity = 0.8;

    // Enable shadows
    const shadowGenerator = new BABYLON.ShadowGenerator(1024, directionalLight);
    shadowGenerator.useBlurExponentialShadowMap = true;
    shadowGenerator.blurKernel = 32;

    this.shadowGenerator = shadowGenerator;
  }

  start() {
    this.isRunning = true;
    this.engine.runRenderLoop(() => {
      if (this.scene && this.isRunning) {
        this.scene.render();
      }
    });
  }

  stop() {
    this.isRunning = false;
  }

  dispose() {
    this.stop();
    if (this.scene) {
      this.scene.dispose();
    }
    if (this.engine) {
      this.engine.dispose();
    }
  }

  getScene() {
    return this.scene;
  }

  getCamera() {
    return this.camera;
  }

  getEngine() {
    return this.engine;
  }

  getShadowGenerator() {
    return this.shadowGenerator;
  }
}

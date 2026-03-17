import * as BABYLON from "@babylonjs/core";
import "@babylonjs/loaders";
import { RACES, calculateStats } from "../races/RaceDefinitions.js";
import { getCharacterPrefab } from "../races/CharacterPrefabs.js";

export class Character {
  constructor(scene, physicsSystem, assetManager, raceId, level = 1) {
    this.scene = scene;
    this.physicsSystem = physicsSystem;
    this.assetManager = assetManager;

    // Race and stats
    this.race = RACES[raceId.toUpperCase()];
    if (!this.race) {
      console.error(`Invalid race: ${raceId}`);
      this.race = RACES.HUMAN; // Default to human
    }

    this.level = level;
    this.stats = calculateStats(this.race, level);
    this.currentHealth = this.stats.health;

    // Game state
    this.isAlive = true;
    this.isAttacking = false;
    this.currentAnimation = "idle";

    // 3D Model components
    this.rootMesh = null;
    this.modelMeshes = [];
    this.skeleton = null;
    this.animationGroups = [];
    this.currentAnimationGroup = null;
    this.nameplate = null;

    // Get prefab configuration
    this.prefab = getCharacterPrefab(this.race.id);
  }

  async create(position = new BABYLON.Vector3(0, 1, 0)) {
    console.log(`Creating ${this.race.name} (Level ${this.level})`);

    // Try to load GLB model first
    const modelLoaded = await this.loadModel(position);

    // If model loading failed, create fallback mesh
    if (!modelLoaded) {
      console.warn(
        `GLB model not found for ${this.race.name}, using fallback mesh`
      );
      this.createFallbackMesh(position);
    }

    // Create nameplate
    this.createNameplate();

    return this.rootMesh;
  }

  async loadModel(position) {
    if (!this.prefab || !this.prefab.modelPath) {
      return false;
    }

    try {
      // Load the GLB model
      const result = await BABYLON.SceneLoader.ImportMeshAsync(
        "",
        this.prefab.modelPath,
        "",
        this.scene
      );

      // Store meshes and skeleton
      this.modelMeshes = result.meshes;
      this.skeleton = result.skeletons[0];
      this.animationGroups = result.animationGroups;

      // Create root mesh as parent
      this.rootMesh = new BABYLON.TransformNode(
        `${this.race.id}_root_${Date.now()}`,
        this.scene
      );
      this.rootMesh.position = position;

      // Parent all loaded meshes to root
      result.meshes.forEach((mesh) => {
        if (mesh.parent === null) {
          mesh.parent = this.rootMesh;
        }
      });

      // Apply scale from prefab
      this.rootMesh.scaling = new BABYLON.Vector3(
        this.prefab.scale,
        this.prefab.scale,
        this.prefab.scale
      );

      // Apply Y offset
      if (this.prefab.yOffset) {
        this.rootMesh.position.y += this.prefab.yOffset;
      }

      // Setup animations
      this.setupAnimations();

      // Add physics collider
      this.addPhysicsCollider();

      console.log(`✓ Loaded GLB model for ${this.race.name}`);
      return true;
    } catch (error) {
      console.error(`Failed to load model for ${this.race.name}:`, error);
      return false;
    }
  }

  createFallbackMesh(position) {
    // Create simple colored capsule as fallback
    this.rootMesh = BABYLON.MeshBuilder.CreateCapsule(
      `${this.race.id}_${Date.now()}`,
      { height: 2, radius: 0.4 },
      this.scene
    );

    this.rootMesh.position = position;

    // Create material with race colors
    const material = new BABYLON.StandardMaterial(
      `${this.race.id}_mat`,
      this.scene
    );
    material.diffuseColor = BABYLON.Color3.FromHexString(
      this.race.theme.primary
    );
    material.emissiveColor = BABYLON.Color3.FromHexString(
      this.race.theme.accent
    ).scale(0.2);

    this.rootMesh.material = material;

    // Add physics
    this.addPhysicsCollider();
  }

  addPhysicsCollider() {
    if (!this.physicsSystem || !this.rootMesh) return;

    const collider = this.prefab?.collider || {
      type: "capsule",
      height: 2,
      radius: 0.4,
    };

    this.physicsSystem.createPhysicsImpostor(this.rootMesh, collider.type, {
      mass: 1,
      restitution: 0.1,
      friction: 0.8,
    });
  }

  setupAnimations() {
    if (!this.animationGroups || this.animationGroups.length === 0) {
      console.warn(`No animations found for ${this.race.name}`);
      return;
    }

    // Stop all animations initially
    this.animationGroups.forEach((ag) => ag.stop());

    // Play default animation
    if (this.prefab.defaultAnimation) {
      this.playAnimation(this.prefab.defaultAnimation.toLowerCase());
    }
  }

  playAnimation(animationName) {
    if (!this.animationGroups || this.animationGroups.length === 0) return;

    // Stop current animation
    if (this.currentAnimationGroup) {
      this.currentAnimationGroup.stop();
    }

    // Find and play new animation
    const animConfig = this.prefab.animations[animationName];
    if (animConfig) {
      const animGroup = this.animationGroups.find((ag) =>
        ag.name.toLowerCase().includes(animConfig.toLowerCase())
      );

      if (animGroup) {
        animGroup.start(true, 1.0, animGroup.from, animGroup.to, false);
        this.currentAnimationGroup = animGroup;
        this.currentAnimation = animationName;
      }
    }
  }

  createNameplate() {
    // Create a simple text nameplate above character
    const nameplateHeight = 2.5;
    const nameText = `${this.race.name} Lv.${this.level}`;

    // This would use Babylon GUI in a real implementation
    console.log(`Nameplate: ${nameText}`);
  }

  /**
   * Load and apply sprite texture
   */
  async loadSprite(spriteUrl) {
    if (!this.spriteManager) {
      console.warn("No sprite manager available");
      return;
    }

    try {
      const texture = await this.spriteManager.loadSprite(
        `${this.race.id}_sprite`,
        spriteUrl,
        { hasAlpha: true, removeWhiteBackground: true }
      );

      if (texture && this.mesh) {
        this.spriteManager.applySpriteToMesh(
          this.mesh,
          `${this.race.id}_sprite`,
          true
        );
      }
    } catch (error) {
      console.error("Failed to load sprite:", error);
    }
  }

  /**
   * Update character (called every frame)
   */
  update(deltaTime) {
    if (!this.isAlive) return;

    // Update animations, AI, etc.
    this.updateAnimation();
  }

  updateAnimation() {
    // Animation logic would go here
    // For now, just cycle through states
  }

  /**
   * Take damage
   */
  takeDamage(amount) {
    if (!this.isAlive) return;

    this.currentHealth -= amount;
    console.log(
      `${this.race.name} took ${amount} damage! HP: ${this.currentHealth}/${this.stats.health}`
    );

    if (this.currentHealth <= 0) {
      this.die();
    }
  }

  /**
   * Heal
   */
  heal(amount) {
    if (!this.isAlive) return;

    this.currentHealth = Math.min(
      this.currentHealth + amount,
      this.stats.health
    );
    console.log(
      `${this.race.name} healed ${amount}! HP: ${this.currentHealth}/${this.stats.health}`
    );
  }

  /**
   * Attack another character
   */
  attack(target) {
    if (!this.isAlive || this.isAttacking) return;

    this.isAttacking = true;
    this.currentAnimation = "attack";

    const damage = this.calculateDamage(target);
    target.takeDamage(damage);

    console.log(
      `${this.race.name} attacks ${target.race.name} for ${damage} damage!`
    );

    // Reset attack state after animation
    setTimeout(() => {
      this.isAttacking = false;
      this.currentAnimation = "idle";
    }, 500);
  }

  calculateDamage(target) {
    const baseDamage = this.stats.attack;
    const defense = target.stats.defense;
    const damage = Math.max(1, baseDamage - defense * 0.5);
    return Math.floor(damage);
  }

  /**
   * Character death
   */
  die() {
    this.isAlive = false;
    this.currentHealth = 0;
    this.currentAnimation = "death";

    console.log(`${this.race.name} has been defeated!`);

    // Fade out and remove
    if (this.mesh) {
      // Animate death
      setTimeout(() => {
        this.dispose();
      }, 2000);
    }
  }

  /**
   * Get character info
   */
  getInfo() {
    return {
      race: this.race.name,
      level: this.level,
      faction: this.race.faction,
      health: `${this.currentHealth}/${this.stats.health}`,
      stats: this.stats,
      abilities: this.race.abilities,
    };
  }

  /**
   * Clean up
   */
  dispose() {
    if (this.mesh) {
      this.mesh.dispose();
    }
    if (this.sprite) {
      this.sprite.dispose();
    }
  }
}

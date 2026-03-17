import * as BABYLON from '@babylonjs/core';

export class SpriteManager {
    constructor(scene) {
        this.scene = scene;
        this.sprites = new Map();
        this.spriteSystems = new Map();
    }

    /**
     * Load a single sprite with optional transparency
     */
    async loadSprite(name, url, options = {}) {
        const {
            hasAlpha = true,
            removeWhiteBackground = true,
            width = 64,
            height = 64
        } = options;

        try {
            const texture = new BABYLON.Texture(url, this.scene, {
                invertY: false
            });
            
            texture.hasAlpha = hasAlpha;
            
            // Store sprite data
            this.sprites.set(name, {
                texture,
                width,
                height,
                url
            });
            
            console.log(`Sprite loaded: ${name}`);
            return texture;
        } catch (error) {
            console.error(`Failed to load sprite ${name}:`, error);
            return null;
        }
    }

    /**
     * Load a sprite sheet with multiple frames
     */
    async loadSpriteSheet(name, url, options = {}) {
        const {
            frameWidth = 64,
            frameHeight = 64,
            frameCount = 4,
            framesPerRow = 4,
            hasAlpha = true
        } = options;

        try {
            const spriteManager = new BABYLON.SpriteManager(
                name,
                url,
                frameCount,
                { width: frameWidth, height: frameHeight },
                this.scene
            );

            this.spriteSystems.set(name, {
                manager: spriteManager,
                frameWidth,
                frameHeight,
                frameCount,
                framesPerRow
            });

            console.log(`Sprite sheet loaded: ${name} (${frameCount} frames)`);
            return spriteManager;
        } catch (error) {
            console.error(`Failed to load sprite sheet ${name}:`, error);
            return null;
        }
    }

    /**
     * Create a sprite instance from a loaded sprite sheet
     */
    createSprite(spriteSheetName, spriteName) {
        const spriteSystem = this.spriteSystems.get(spriteSheetName);
        if (!spriteSystem) {
            console.error(`Sprite sheet not found: ${spriteSheetName}`);
            return null;
        }

        const sprite = new BABYLON.Sprite(spriteName, spriteSystem.manager);
        return sprite;
    }

    /**
     * Create a billboard sprite (always faces camera)
     */
    createBillboardSprite(name, position = BABYLON.Vector3.Zero()) {
        const plane = BABYLON.MeshBuilder.CreatePlane(name, {
            size: 2,
            sideOrientation: BABYLON.Mesh.DOUBLESIDE
        }, this.scene);

        plane.position = position;
        plane.billboardMode = BABYLON.Mesh.BILLBOARDMODE_ALL;

        return plane;
    }

    /**
     * Apply sprite texture to a mesh with transparency
     */
    applySpriteToMesh(mesh, spriteName, removeWhiteBackground = true) {
        const sprite = this.sprites.get(spriteName);
        if (!sprite) {
            console.error(`Sprite not found: ${spriteName}`);
            return;
        }

        const material = new BABYLON.StandardMaterial(`${spriteName}_mat`, this.scene);
        material.diffuseTexture = sprite.texture;
        material.diffuseTexture.hasAlpha = true;
        material.useAlphaFromDiffuseTexture = true;
        material.backFaceCulling = false;

        if (removeWhiteBackground) {
            // Use opacity texture to remove white background
            material.opacityTexture = sprite.texture;
        }

        mesh.material = material;
    }

    /**
     * Animate a sprite (for sprite sheets)
     */
    animateSprite(sprite, startFrame, endFrame, loop = true, delay = 100) {
        if (!sprite) return;

        sprite.playAnimation(startFrame, endFrame, loop, delay);
    }

    /**
     * Get sprite data
     */
    getSprite(name) {
        return this.sprites.get(name);
    }

    /**
     * Remove sprite
     */
    removeSprite(name) {
        const sprite = this.sprites.get(name);
        if (sprite && sprite.texture) {
            sprite.texture.dispose();
        }
        this.sprites.delete(name);
    }

    /**
     * Clear all sprites
     */
    clear() {
        this.sprites.forEach((sprite) => {
            if (sprite.texture) {
                sprite.texture.dispose();
            }
        });
        this.sprites.clear();

        this.spriteSystems.forEach((system) => {
            if (system.manager) {
                system.manager.dispose();
            }
        });
        this.spriteSystems.clear();
    }
}


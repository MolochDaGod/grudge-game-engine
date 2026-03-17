import * as BABYLON from '@babylonjs/core';

export class AssetManager {
    constructor(scene) {
        this.scene = scene;
        this.assets = new Map();
        this.loadingProgress = 0;
    }

    async loadModel(name, url) {
        try {
            const result = await BABYLON.SceneLoader.ImportMeshAsync(
                '',
                url,
                '',
                this.scene
            );
            
            this.assets.set(name, result.meshes);
            console.log(`Model loaded: ${name}`);
            return result.meshes;
        } catch (error) {
            console.error(`Failed to load model ${name}:`, error);
            return null;
        }
    }

    async loadTexture(name, url) {
        try {
            const texture = new BABYLON.Texture(url, this.scene);
            this.assets.set(name, texture);
            console.log(`Texture loaded: ${name}`);
            return texture;
        } catch (error) {
            console.error(`Failed to load texture ${name}:`, error);
            return null;
        }
    }

    async loadSound(name, url) {
        try {
            const sound = new BABYLON.Sound(name, url, this.scene, null, {
                loop: false,
                autoplay: false
            });
            
            this.assets.set(name, sound);
            console.log(`Sound loaded: ${name}`);
            return sound;
        } catch (error) {
            console.error(`Failed to load sound ${name}:`, error);
            return null;
        }
    }

    getAsset(name) {
        return this.assets.get(name);
    }

    hasAsset(name) {
        return this.assets.has(name);
    }

    removeAsset(name) {
        const asset = this.assets.get(name);
        if (asset) {
            if (asset.dispose) {
                asset.dispose();
            }
            this.assets.delete(name);
        }
    }

    clear() {
        this.assets.forEach((asset) => {
            if (asset.dispose) {
                asset.dispose();
            }
        });
        this.assets.clear();
    }
}


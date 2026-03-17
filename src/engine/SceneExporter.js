/**
 * Scene Exporter - Convert entire scenes to GLB/GLTF
 * Handles textures, materials, meshes, and animations
 * Best Practices: GLB for production, GLTF for development
 */

import * as BABYLON from '@babylonjs/core';
import '@babylonjs/serializers';

export class SceneExporter {
    constructor(scene) {
        this.scene = scene;
    }

    /**
     * Export entire scene to GLB (Binary GLTF)
     * Best for production - smaller file size, embedded textures
     */
    async exportSceneToGLB(filename = 'scene.glb', options = {}) {
        const {
            includeAnimations = true,
            embedTextures = true,
            exportMaterials = true,
            meshFilter = null // Function to filter which meshes to export
        } = options;

        console.log('Exporting scene to GLB...');

        try {
            const exportOptions = {
                shouldExportNode: (node) => {
                    // Skip camera and lights if specified
                    if (node instanceof BABYLON.Camera || node instanceof BABYLON.Light) {
                        return false;
                    }

                    // Apply custom filter
                    if (meshFilter && node instanceof BABYLON.Mesh) {
                        return meshFilter(node);
                    }

                    return true;
                },
                exportWithoutWaitingForScene: true,
                includeCoordinateSystemConversionNodes: true
            };

            // Export as GLB
            const glb = await BABYLON.GLTF2Export.GLBAsync(
                this.scene,
                filename,
                exportOptions
            );

            // Download the file
            glb.downloadFiles();

            console.log(`✓ Scene exported to ${filename}`);
            return glb;
        } catch (error) {
            console.error('Failed to export scene to GLB:', error);
            return null;
        }
    }

    /**
     * Export scene to GLTF (JSON + bin)
     * Best for development - human-readable, easier to debug
     */
    async exportSceneToGLTF(filename = 'scene', options = {}) {
        const {
            meshFilter = null
        } = options;

        console.log('Exporting scene to GLTF...');

        try {
            const exportOptions = {
                shouldExportNode: (node) => {
                    if (node instanceof BABYLON.Camera || node instanceof BABYLON.Light) {
                        return false;
                    }

                    if (meshFilter && node instanceof BABYLON.Mesh) {
                        return meshFilter(node);
                    }

                    return true;
                },
                exportWithoutWaitingForScene: true,
                includeCoordinateSystemConversionNodes: true
            };

            // Export as GLTF
            const gltf = await BABYLON.GLTF2Export.GLTFAsync(
                this.scene,
                filename,
                exportOptions
            );

            gltf.downloadFiles();

            console.log(`✓ Scene exported to ${filename}.gltf`);
            return gltf;
        } catch (error) {
            console.error('Failed to export scene to GLTF:', error);
            return null;
        }
    }

    /**
     * Export specific meshes to GLB
     */
    async exportMeshesToGLB(meshes, filename = 'meshes.glb') {
        console.log(`Exporting ${meshes.length} meshes to GLB...`);

        return this.exportSceneToGLB(filename, {
            meshFilter: (mesh) => meshes.includes(mesh)
        });
    }

    /**
     * Export with Draco compression (smaller file size)
     * Requires @babylonjs/serializers with Draco support
     */
    async exportWithDraco(filename = 'scene_compressed.glb') {
        console.log('Exporting with Draco compression...');

        try {
            const exportOptions = {
                shouldExportNode: (node) => {
                    return !(node instanceof BABYLON.Camera || node instanceof BABYLON.Light);
                },
                exportWithoutWaitingForScene: true,
                useDracoCompression: true // Enable Draco compression
            };

            const glb = await BABYLON.GLTF2Export.GLBAsync(
                this.scene,
                filename,
                exportOptions
            );

            glb.downloadFiles();

            console.log(`✓ Scene exported with Draco compression to ${filename}`);
            return glb;
        } catch (error) {
            console.error('Failed to export with Draco:', error);
            console.log('Note: Draco compression requires additional setup');


    /**
     * Load GLB file into scene
     */
    async loadGLB(url, options = {}) {
        const {
            position = BABYLON.Vector3.Zero(),
            scaling = new BABYLON.Vector3(1, 1, 1),
            rotation = BABYLON.Vector3.Zero()
        } = options;

        console.log(`Loading GLB from ${url}...`);

        try {
            const result = await BABYLON.SceneLoader.ImportMeshAsync(
                '',
                '',
                url,
                this.scene
            );

            // Apply transformations
            if (result.meshes.length > 0) {
                const rootMesh = result.meshes[0];
                rootMesh.position = position;
                rootMesh.scaling = scaling;
                rootMesh.rotation = rotation;
            }

            console.log(`✓ Loaded ${result.meshes.length} meshes from GLB`);

            return {
                meshes: result.meshes,
                particleSystems: result.particleSystems,
                skeletons: result.skeletons,
                animationGroups: result.animationGroups
            };
        } catch (error) {
            console.error('Failed to load GLB:', error);
            return null;
        }
    }

    /**
     * Load GLTF file into scene
     */
    async loadGLTF(url, options = {}) {
        return this.loadGLB(url, options); // Same loader works for both
    }

    /**
     * Bake textures into materials for GLB export
     * This ensures textures are embedded in the GLB file
     */
    async bakeTextures() {
        console.log('Baking textures into materials...');

        const materials = this.scene.materials;
        let bakedCount = 0;

        for (const material of materials) {
            if (material instanceof BABYLON.StandardMaterial) {
                // Ensure textures are ready
                if (material.diffuseTexture) {
                    await material.diffuseTexture.readPixels();
                    bakedCount++;
                }
                if (material.normalTexture) {
                    await material.normalTexture.readPixels();
                    bakedCount++;
                }
                if (material.specularTexture) {
                    await material.specularTexture.readPixels();
                    bakedCount++;
                }
            }
        }

        console.log(`✓ Baked ${bakedCount} textures`);
    }

    /**
     * Get export statistics
     */
    getExportStats() {
        const stats = {
            meshes: this.scene.meshes.length,
            materials: this.scene.materials.length,
            textures: this.scene.textures.length,
            lights: this.scene.lights.length,
            cameras: this.scene.cameras.length,
            animationGroups: this.scene.animationGroups.length
        };

        console.log('Scene Export Statistics:', stats);
        return stats;
    }

    /**
     * Optimize scene before export
     * Merges meshes, reduces draw calls
     */
    optimizeForExport() {
        console.log('Optimizing scene for export...');

        // Merge static meshes with same material
        const meshesToMerge = {};

        for (const mesh of this.scene.meshes) {
            if (mesh instanceof BABYLON.Mesh && mesh.material && !mesh.skeleton) {
                const materialId = mesh.material.id;
                if (!meshesToMerge[materialId]) {
                    meshesToMerge[materialId] = [];
                }
                meshesToMerge[materialId].push(mesh);
            }
        }

        let mergedCount = 0;
        for (const materialId in meshesToMerge) {
            const meshes = meshesToMerge[materialId];
            if (meshes.length > 1) {
                const merged = BABYLON.Mesh.MergeMeshes(
                    meshes,
                    true, // dispose source meshes
                    true, // allow 32-bit indices
                    undefined,
                    false,
                    true // make meshes active
                );
                if (merged) {
                    merged.name = `merged_${materialId}`;
                    mergedCount++;
                }
            }
        }

        console.log(`✓ Merged ${mergedCount} mesh groups`);
    }
}

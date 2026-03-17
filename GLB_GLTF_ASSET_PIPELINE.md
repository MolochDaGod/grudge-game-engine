# 🎮 GLB/GLTF Asset Pipeline - Complete Guide

## 🌟 Overview

Your Grudge Game Engine now uses **GLB/GLTF as the primary format** for all 3D assets:

- ✅ Terrain with heightmap physics
- ✅ Character models with animations
- ✅ Props, trees, rocks, decorations
- ✅ Entire scene export/import
- ✅ Cannon.js physics integration

## 📦 What's GLB vs GLTF?

### GLB (Binary GLTF) - **Use for Production**

- **Single binary file** (.glb)
- **Smaller file size** - textures embedded
- **Faster loading** - optimized for web
- **Best for:** Final game builds, deployment

### GLTF (JSON GLTF) - **Use for Development**

- **Multiple files** (.gltf + .bin + textures)
- **Human-readable JSON** - easier to debug
- **Easier to edit** - can modify JSON directly
- **Best for:** Development, testing, debugging

## 🏗️ Architecture

### New Systems Created

1. **TerrainSystem.js** - Terrain with GLB export
2. **SceneExporter.js** - Full scene export/import
3. **PhysicsSystem.js** - Enhanced with heightfield support
4. **Character.js** - GLB model loading (already done)

## 🎯 Workflow: From Creation to GLB

### Option 1: Create in Engine → Export to GLB

```javascript
// 1. Create terrain procedurally
const terrainSystem = new TerrainSystem(scene, physicsSystem);
terrainSystem.createProcedural({
    width: 100,
    height: 100,
    subdivisions: 100,
    heightScale: 5
});

// 2. Export to GLB
await terrainSystem.exportToGLB('my_terrain.glb');

// 3. Later, load it back
await terrainSystem.loadFromGLB('/models/my_terrain.glb');
```

### Option 2: Create in Blender → Export to GLB

1. **Create in Blender**
   - Model your terrain, characters, props
   - Apply materials and textures
   - Set up animations

2. **Export from Blender**
   - File > Export > glTF 2.0
   - Format: **GLB** (for production) or **GLTF** (for dev)
   - Include: Textures, Materials, Animations
   - Transform: +Y Up (Babylon.js uses Y-up)

3. **Place in Project**

   ```
   public/models/
   ├── terrain/
   │   └── island_terrain.glb
   ├── characters/
   │   ├── human_knight.glb
   │   └── orc_warrior.glb
   └── props/
       ├── tree.glb
       └── rock.glb
   ```

4. **Load in Engine**

   ```javascript
   const exporter = new SceneExporter(scene);
   const result = await exporter.loadGLB('/models/terrain/island_terrain.glb');
   ```

### Option 3: FBX → GLB Conversion

Many assets come as FBX. Convert them:

**Using Blender (Free):**

1. File > Import > FBX (.fbx)
2. File > Export > glTF 2.0 (.glb)
3. Done!

**Using Online Tools:**

- <https://products.aspose.app/3d/conversion/fbx-to-glb>
- <https://anyconv.com/fbx-to-glb-converter/>

## 🎮 Complete Usage Examples

### Example 1: Terrain System

```javascript
import { TerrainSystem } from './engine/TerrainSystem.js';

// Create terrain system
const terrainSystem = new TerrainSystem(scene, physicsSystem);

// Option A: From heightmap image
await terrainSystem.createFromHeightmap('/textures/heightmap.png', {
    width: 100,
    height: 100,
    subdivisions: 100,
    minHeight: 0,
    maxHeight: 10,
    textureUrl: '/textures/grass.jpg'
});

// Option B: Procedural
terrainSystem.createProcedural({
    width: 100,
    height: 100,
    subdivisions: 100,
    heightScale: 5,
    noiseScale: 0.1
});

// Export for reuse
await terrainSystem.exportToGLB('island_terrain.glb');

// Get height at position (for character placement)
const height = terrainSystem.getHeightAtPosition(10, 20);
```

### Example 2: Scene Export

```javascript
import { SceneExporter } from './engine/SceneExporter.js';

const exporter = new SceneExporter(scene);

// Export entire scene to GLB
await exporter.exportSceneToGLB('my_scene.glb');

// Export with Draco compression (smaller files)
await exporter.exportWithDraco('my_scene_compressed.glb');

// Export only specific meshes


## 🔧 Physics Integration

### Cannon.js Heightfield Terrain

The engine now supports **proper heightfield physics** for terrain:

```javascript
// Terrain automatically gets heightfield physics
const terrainSystem = new TerrainSystem(scene, physicsSystem);
terrainSystem.createProcedural({ /* options */ });

// Characters can walk on terrain with accurate collision
const character = new Character(scene, physicsSystem, assetManager, 'human', 1);
await character.create(new BABYLON.Vector3(0, 10, 0));
// Character will fall and land on terrain!
```

### Physics Features

- ✅ **Heightfield terrain** - Accurate collision for complex terrain
- ✅ **Capsule colliders** - For characters
- ✅ **Mesh colliders** - For complex props
- ✅ **Box/Sphere colliders** - For simple objects
- ✅ **Friction & Restitution** - Realistic physics

## 📊 Best Practices

### 1. File Size Optimization

**Use GLB for Production:**

```javascript
// Development: GLTF (easier to debug)
await exporter.exportSceneToGLTF('scene_dev');

// Production: GLB (smaller, faster)
await exporter.exportSceneToGLB('scene_prod.glb');
```

**Enable Draco Compression:**

```javascript
// Can reduce file size by 50-90%!
await exporter.exportWithDraco('scene_compressed.glb');
```

**Optimize Before Export:**

```javascript
// Merge meshes, reduce draw calls
exporter.optimizeForExport();
await exporter.exportSceneToGLB('scene_optimized.glb');
```

### 2. Texture Management

**Embed Textures in GLB:**

```javascript
// Bake textures before export
await exporter.bakeTextures();
await exporter.exportSceneToGLB('scene_with_textures.glb');
```

**Use Power-of-2 Textures:**

- 512x512, 1024x1024, 2048x2048
- Better GPU performance
- Smaller file sizes

**Compress Textures:**

- Use JPG for diffuse (smaller)
- Use PNG for alpha/transparency
- Use WebP for best compression (modern browsers)

### 3. Mesh Optimization

**Keep Poly Count Reasonable:**

- Terrain: 10,000 - 50,000 triangles
- Characters: 5,000 - 20,000 triangles
- Props: 500 - 5,000 triangles

**Use LOD (Level of Detail):**

```javascript
// Create multiple versions of same model
// High detail: character_high.glb (20k tris)
// Medium detail: character_med.glb (10k tris)
// Low detail: character_low.glb (5k tris)

// Load based on distance
const distance = BABYLON.Vector3.Distance(camera.position, character.position);
if (distance > 50) {
    loadModel('character_low.glb');
} else if (distance > 20) {
    loadModel('character_med.glb');
} else {
    loadModel('character_high.glb');
}
```

### 4. Animation Best Practices

**Bake Animations:**

- Bake all animations in Blender before export
- Use consistent frame rates (30 or 60 FPS)
- Name animations clearly: "idle", "walk", "attack"

**Optimize Animation Data:**

- Remove unnecessary keyframes
- Use linear interpolation when possible
- Limit bone count (< 50 bones for web)

## 🎨 Blender Export Settings

### Recommended Settings for GLB Export

```
Format: glTF Binary (.glb)

Include:
☑ Selected Objects (or all)
☑ Custom Properties
☑ Cameras (optional)
☑ Punctual Lights (optional)

Transform:
☑ +Y Up (Babylon.js uses Y-up)

Geometry:
☑ Apply Modifiers
☑ UVs
☑ Normals
☑ Tangents
☑ Vertex Colors (if used)

Materials:
☑ Materials
☑ Images
☑ Compression: JPEG/PNG

Animation:
☑ Use Current Frame (for static)
☑ Animation (for animated)
☑ Limit to Playback Range
☑ Sampling Rate: 1
☑ Always Sample Animations
☑ Group by NLA Track
☑ Export Deformation Bones Only
```

## 🚀 Performance Tips

### 1. Lazy Loading

Don't load everything at once:

```javascript
// Load terrain first
const terrain = await exporter.loadGLB('/models/terrain.glb');

// Load characters as needed
async function spawnCharacter(race, position) {
    const character = await exporter.loadGLB(`/models/characters/${race}.glb`, {
        position
    });
    return character;
}

// Spawn when player gets close
if (playerNearSpawnPoint) {
    await spawnCharacter('orc', spawnPosition);
}
```

### 2. Asset Preloading

Preload critical assets:

```javascript
// Preload during loading screen
const assetsToPreload = [
    '/models/terrain/island.glb',
    '/models/characters/player.glb',
    '/models/props/tree.glb'
];

for (const asset of assetsToPreload) {
    await exporter.loadGLB(asset);
}

// Now game can start instantly
```

### 3. Instancing

Reuse meshes for better performance:

```javascript
// Load tree once
const treeResult = await exporter.loadGLB('/models/props/tree.glb');
const treeMesh = treeResult.meshes[0];

// Create 100 instances (very fast!)
for (let i = 0; i < 100; i++) {
    const instance = treeMesh.createInstance(`tree_${i}`);
    instance.position = new BABYLON.Vector3(
        Math.random() * 100,
        0,
        Math.random() * 100
    );
}
```

## 🔍 Debugging

### Check Export Stats

```javascript
const exporter = new SceneExporter(scene);
const stats = exporter.getExportStats();
// Shows: meshes, materials, textures, lights, cameras, animations
```

### Validate GLB Files

**Online Validators:**

- <https://gltf-viewer.donmccurdy.com/>
- <https://sandbox.babylonjs.com/>
- <https://gltf.report/>

**Browser Console:**

```javascript
// Check if model loaded correctly
const result = await exporter.loadGLB('/models/test.glb');
console.log('Meshes:', result.meshes.length);
console.log('Animations:', result.animationGroups.length);
console.log('Skeletons:', result.skeletons.length);
```

## 📁 Recommended Folder Structure

```
public/models/
├── terrain/
│   ├── island_main.glb
│   ├── island_beach.glb
│   └── heightmaps/
│       └── island_height.png
├── characters/
│   ├── human_knight.glb
│   ├── barbarian_warrior.glb
│   ├── elf_archer.glb
│   ├── dwarf_forgemaster.glb
│   ├── orc_marauder.glb
│   └── undead_knight.glb
├── props/
│   ├── trees/
│   │   ├── oak_tree.glb
│   │   └── palm_tree.glb
│   ├── rocks/
│   │   └── boulder.glb
│   └── buildings/
│       └── castle.glb
└── scenes/
    ├── level_1.glb
    └── level_2.glb
```

## 🎯 Quick Reference

### Export Commands

```javascript
// Terrain
await terrainSystem.exportToGLB('terrain.glb');
await terrainSystem.exportToGLTF('terrain');

// Scene
await exporter.exportSceneToGLB('scene.glb');
await exporter.exportSceneToGLTF('scene');
await exporter.exportWithDraco('scene_compressed.glb');

// Specific meshes
await exporter.exportMeshesToGLB([mesh1, mesh2], 'meshes.glb');
```

### Load Commands

```javascript
// Load GLB
const result = await exporter.loadGLB('/models/asset.glb', {
    position: new BABYLON.Vector3(0, 0, 0),
    scaling: new BABYLON.Vector3(1, 1, 1),
    rotation: new BABYLON.Vector3(0, 0, 0)
});

// Access loaded data
result.meshes        // Array of meshes
result.animationGroups  // Array of animations
result.skeletons     // Array of skeletons
```

---

## ✅ Summary

Your engine now has a **complete GLB/GLTF pipeline**:

1. ✅ Create terrain procedurally or from heightmaps
2. ✅ Export terrain/scenes to GLB/GLTF
3. ✅ Load GLB/GLTF assets with physics
4. ✅ Cannon.js heightfield terrain physics
5. ✅ Character models with animations
6. ✅ Scene optimization and compression
7. ✅ Best practices for web performance

**Everything is GLB/GLTF based - ready for production! 🚀**

const terrain = scene.getMeshByName('terrain');
const trees = scene.meshes.filter(m => m.name.includes('tree'));
await exporter.exportMeshesToGLB([terrain, ...trees], 'environment.glb');

// Optimize before export (merge meshes)
exporter.optimizeForExport();
await exporter.exportSceneToGLB('optimized_scene.glb');

```

### Example 3: Load GLB Assets

```javascript
const exporter = new SceneExporter(scene);

// Load terrain
const terrain = await exporter.loadGLB('/models/terrain/island.glb', {
    position: new BABYLON.Vector3(0, 0, 0),
    scaling: new BABYLON.Vector3(1, 1, 1)
});

// Load character
const knight = await exporter.loadGLB('/models/characters/knight.glb', {
    position: new BABYLON.Vector3(5, 0, 5),
    scaling: new BABYLON.Vector3(0.5, 0.5, 0.5)
});

// Play animations
if (knight.animationGroups.length > 0) {
    knight.animationGroups[0].play(true); // Loop first animation
}
```

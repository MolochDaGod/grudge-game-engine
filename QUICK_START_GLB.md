# 🚀 Quick Start - GLB/GLTF System

## ⚡ 5-Minute Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Run the Demo

```bash
npm run dev
```

### 3. Test Export

Open browser → Click buttons:
- "Export Terrain to GLB"
- "Export Entire Scene to GLB"
- Check your downloads folder!

## 📦 Basic Usage

### Create Terrain

```javascript
import { TerrainSystem } from './engine/TerrainSystem.js';

const terrainSystem = new TerrainSystem(scene, physicsSystem);

// Procedural terrain
terrainSystem.createProcedural({
    width: 100,
    height: 100,
    subdivisions: 100,
    heightScale: 5
});

// Export it
await terrainSystem.exportToGLB('my_terrain.glb');
```

### Load GLB Model

```javascript
import { SceneExporter } from './engine/SceneExporter.js';

const exporter = new SceneExporter(scene);

// Load any GLB file
const result = await exporter.loadGLB('/models/character.glb', {
    position: new BABYLON.Vector3(0, 0, 0),
    scaling: new BABYLON.Vector3(1, 1, 1)
});

// Play animation
if (result.animationGroups.length > 0) {
    result.animationGroups[0].play(true);
}
```

### Export Scene

```javascript
const exporter = new SceneExporter(scene);

// Export to GLB (production)
await exporter.exportSceneToGLB('scene.glb');

// Export to GLTF (development)
await exporter.exportSceneToGLTF('scene');
```

## 🎯 Key Files

### Systems
- `src/engine/TerrainSystem.js` - Terrain with physics
- `src/engine/SceneExporter.js` - Export/import GLB
- `src/engine/PhysicsSystem.js` - Cannon.js physics

### Examples
- `src/game/examples/GLBExportDemo.js` - Complete demo

### Documentation
- `GLB_SYSTEM_COMPLETE.md` - Full overview
- `GLB_GLTF_ASSET_PIPELINE.md` - Detailed guide

## 🔧 Common Tasks

### Task 1: Create & Export Terrain

```javascript
const terrainSystem = new TerrainSystem(scene, physicsSystem);
terrainSystem.createProcedural({ width: 100, height: 100 });
await terrainSystem.exportToGLB('terrain.glb');
```

### Task 2: Load Character

```javascript
const exporter = new SceneExporter(scene);
const char = await exporter.loadGLB('/models/characters/knight.glb');
```

### Task 3: Add Physics

```javascript
// Terrain gets automatic heightfield physics
terrainSystem.createProcedural({ /* options */ });

// Characters need manual physics
physicsSystem.createPhysicsImpostor(mesh, 'capsule', {
    mass: 1,
    friction: 0.5
});
```

### Task 4: Export Everything

```javascript
const exporter = new SceneExporter(scene);
exporter.optimizeForExport(); // Merge meshes
await exporter.bakeTextures(); // Embed textures
await exporter.exportSceneToGLB('complete_scene.glb');
```

## 🎨 Blender → GLB

1. Create model in Blender
2. File > Export > glTF 2.0
3. Format: **GLB** (Binary)
4. Transform: **+Y Up**
5. Include: Materials, Textures, Animations
6. Export!

## 📊 Best Practices

### ✅ DO
- Use GLB for production (smaller, faster)
- Use GLTF for development (easier to debug)
- Embed textures in GLB
- Keep poly count reasonable
- Name animations clearly

### ❌ DON'T
- Don't use huge textures (> 2048x2048)
- Don't export cameras/lights (unless needed)
- Don't forget to bake textures
- Don't use too many draw calls

## 🔍 Debugging

### Check What's Loaded

```javascript
const result = await exporter.loadGLB('/models/test.glb');
console.log('Meshes:', result.meshes.length);
console.log('Animations:', result.animationGroups.map(a => a.name));
```

### Validate GLB Online

- https://gltf-viewer.donmccurdy.com/
- https://sandbox.babylonjs.com/

### Check Export Stats

```javascript
const stats = exporter.getExportStats();
console.log(stats);
```

## 🎮 Complete Example

```javascript
import { TerrainSystem } from './engine/TerrainSystem.js';
import { SceneExporter } from './engine/SceneExporter.js';
import { PhysicsSystem } from './engine/PhysicsSystem.js';

// Initialize
const physicsSystem = new PhysicsSystem(scene);
await physicsSystem.initialize();

// Create terrain
const terrainSystem = new TerrainSystem(scene, physicsSystem);
terrainSystem.createProcedural({
    width: 100,
    height: 100,
    subdivisions: 100
});

// Load character
const exporter = new SceneExporter(scene);
const character = await exporter.loadGLB('/models/characters/knight.glb', {
    position: new BABYLON.Vector3(0, 5, 0)
});

// Add physics to character
physicsSystem.createPhysicsImpostor(character.meshes[0], 'capsule', {
    mass: 1
});

// Export everything
await exporter.exportSceneToGLB('my_game.glb');
```

## ✅ You're Ready!

Your engine now supports:
- ✅ GLB/GLTF loading
- ✅ Terrain with physics
- ✅ Scene export/import
- ✅ Character animations
- ✅ Cannon.js physics

**Start building your game! 🎮**


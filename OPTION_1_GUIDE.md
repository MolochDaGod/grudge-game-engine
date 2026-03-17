# 🎮 Option 1: Create in Engine → Export to GLB

## Overview

This guide shows you how to **create 3D content procedurally in the engine** and **export it to GLB** for reuse.

### ✅ What You'll Learn

1. Create terrain procedurally with physics
2. Create props (trees, rocks, buildings)
3. Export to GLB/GLTF formats
4. Optimize exports for production
5. Load exported GLB files back

## 🚀 Quick Start

### 1. Run the Demo

```bash
npm install
npm run dev
```

Then open: `http://localhost:5173/demo-option1.html`

### 2. What You'll See

- **Procedural terrain** with Cannon.js heightfield physics
- **15 trees** placed randomly on terrain
- **20 rocks** with irregular shapes
- **1 castle/tower** building at center

### 3. Export Options

Click the buttons on the right:

1. **📦 Export Terrain Only** - Just the terrain (smallest file)
2. **📦 Export Full Scene (GLB)** - Everything as binary GLB
3. **📦 Export Scene (GLTF)** - Everything as JSON GLTF
4. **⚡ Export Optimized** - Merged meshes + baked textures
5. **📊 Show Stats** - Scene statistics

## 📦 What Gets Exported

### Terrain Only Export

```javascript
await terrainSystem.exportToGLB('grudge_terrain.glb');
```

**Includes:**

- Terrain mesh with height data
- Terrain material
- Procedural texture

**File size:** ~500KB - 2MB

**Use for:**

- Reusing terrain in other projects
- Editing terrain in Blender
- Creating terrain variations

### Full Scene Export (GLB)

```javascript
await sceneExporter.exportSceneToGLB('grudge_island_full.glb');
```

**Includes:**

- Terrain with physics data
- All trees (15)
- All rocks (20)
- Building with roof and door
- All materials and textures

**File size:** ~2MB - 5MB

**Use for:**

- Complete scene backup
- Production deployment
- Sharing with team

### Full Scene Export (GLTF)

```javascript
await sceneExporter.exportSceneToGLTF('grudge_island_full');
```

**Includes:**

- Same as GLB but in JSON format
- Separate .bin file for binary data
- Separate texture files

**File size:** ~2MB - 5MB (multiple files)

**Use for:**

- Development and debugging
- Manual editing of scene data
- Version control (easier to diff)

### Optimized Export

```javascript
sceneExporter.optimizeForExport();
await sceneExporter.bakeTextures();
await sceneExporter.exportSceneToGLB('grudge_island_optimized.glb');
```

**Optimizations:**

- Meshes with same material merged
- Textures baked into materials
- Reduced draw calls
- Smaller file size

**File size:** ~1MB - 3MB (30-50% smaller)

**Use for:**

- Production deployment
- Mobile/web optimization
- Faster loading times

## 🎯 Step-by-Step Tutorial

### Step 1: Create Terrain

```javascript
import { TerrainSystem } from './engine/TerrainSystem.js';

const terrainSystem = new TerrainSystem(scene, physicsSystem);

// Create procedural terrain
const terrain = terrainSystem.createProcedural({
    width: 100,           // Width in units
    height: 100,          // Height in units
    subdivisions: 100,    // Detail level (higher = more detail)
    heightScale: 5,       // Maximum height variation
    noiseScale: 0.1       // Noise frequency (lower = smoother)
});

// Terrain automatically has Cannon.js heightfield physics!
```

### Step 2: Create Props

**Trees:**

```javascript
function createTree(x, z) {
    // Trunk
    const trunk = BABYLON.MeshBuilder.CreateCylinder('trunk', {
        height: 5,


### Step 4: Load Exported GLB

```javascript
const exporter = new SceneExporter(scene);

// Load the exported GLB
const result = await exporter.loadGLB('/grudge_island_full.glb', {
    position: new BABYLON.Vector3(0, 0, 0),
    scaling: new BABYLON.Vector3(1, 1, 1)
});

console.log('Loaded meshes:', result.meshes.length);
console.log('Loaded materials:', result.materials.length);
```

## 🔧 Advanced Techniques

### Custom Terrain Generation

```javascript
// Use custom height function
const terrain = terrainSystem.createProcedural({
    width: 100,
    height: 100,
    subdivisions: 100,
    heightFunction: (x, z) => {
        // Create a crater
        const distance = Math.sqrt(x * x + z * z);
        return Math.max(0, 10 - distance * 0.2);
    }
});
```

### Add Physics to Props

```javascript
// Create tree with physics
const tree = createTree(10, 10);

// Add physics impostor
physicsSystem.createPhysicsImpostor(tree, 'cylinder', {
    mass: 0,        // Static object
    friction: 0.5,
    restitution: 0.2
});
```

### Batch Export Multiple Scenes

```javascript
async function exportAllScenes() {
    // Scene 1: Terrain only
    await terrainSystem.exportToGLB('terrain_v1.glb');

    // Scene 2: Terrain + trees
    await exporter.exportSceneToGLB('forest_scene.glb');

    // Scene 3: Full island
    await exporter.exportSceneToGLB('full_island.glb');

    console.log('✓ All scenes exported!');
}
```

### Export with Custom Settings

```javascript
const exporter = new SceneExporter(scene);

// Configure export
exporter.shouldExportNode = (node) => {
    // Don't export cameras or lights
    if (node instanceof BABYLON.Camera) return false;
    if (node instanceof BABYLON.Light) return false;
    return true;
};

// Export
await exporter.exportSceneToGLB('custom_export.glb');
```

## 📊 Export Comparison

| Format | File Size | Use Case | Pros | Cons |
|--------|-----------|----------|------|------|
| **GLB** | Smaller | Production | Single file, fast loading | Binary, hard to edit |
| **GLTF** | Larger | Development | Human-readable, easy to debug | Multiple files |
| **Optimized GLB** | Smallest | Production | Fastest loading, smallest size | Can't edit individual meshes |

## 🎨 Workflow Examples

### Workflow 1: Rapid Prototyping

1. Create terrain and props in engine
2. Export to GLTF (for debugging)
3. Test in Babylon Sandbox
4. Iterate and refine
5. Export to GLB (for production)

### Workflow 2: Asset Library

1. Create reusable assets (trees, rocks, buildings)
2. Export each as separate GLB
3. Store in `/public/models/library/`
4. Load and combine in different scenes

### Workflow 3: Level Design

1. Create base terrain in engine
2. Export terrain to GLB
3. Import in Blender
4. Add detailed props in Blender
5. Export final scene from Blender
6. Load in engine

## 🐛 Troubleshooting

### Export is too large

**Solution:**

```javascript
// Use optimized export
exporter.optimizeForExport();
await exporter.bakeTextures();
await exporter.exportSceneToGLB('optimized.glb');
```

### Terrain physics not working after import

**Solution:**

```javascript
// Recreate physics after loading
const result = await exporter.loadGLB('/terrain.glb');
const terrainMesh = result.meshes[0];

// Add heightfield physics
physicsSystem.createHeightfieldPhysics(terrainMesh, {
    width: 100,
    height: 100
});
```

### Materials look different after export

**Solution:**

```javascript
// Bake textures before export
await exporter.bakeTextures();
await exporter.exportSceneToGLB('scene.glb');
```

### Export fails with error

**Solution:**

```javascript
try {
    await exporter.exportSceneToGLB('scene.glb');
} catch (error) {
    console.error('Export failed:', error);

    // Try without optimization
    await exporter.exportSceneToGLB('scene_simple.glb', {
        shouldExportNode: (node) => {
            // Only export meshes
            return node instanceof BABYLON.Mesh;
        }
    });
}
```

## 📚 Complete Example

Here's a complete example that creates a scene and exports it:

```javascript
import * as BABYLON from '@babylonjs/core';
import { TerrainSystem } from './engine/TerrainSystem.js';
import { SceneExporter } from './engine/SceneExporter.js';
import { PhysicsSystem } from './engine/PhysicsSystem.js';

async function createAndExport() {
    // Setup
    const canvas = document.getElementById('renderCanvas');
    const engine = new BABYLON.Engine(canvas, true);
    const scene = new BABYLON.Scene(engine);

    // Initialize physics
    const physicsSystem = new PhysicsSystem(scene);
    await physicsSystem.initialize();

    // Create terrain
    const terrainSystem = new TerrainSystem(scene, physicsSystem);
    terrainSystem.createProcedural({
        width: 100,
        height: 100,
        subdivisions: 100,
        heightScale: 5
    });

    // Create trees
    for (let i = 0; i < 10; i++) {
        const angle = (i / 10) * Math.PI * 2;
        const distance = 30;
        const x = Math.cos(angle) * distance;
        const z = Math.sin(angle) * distance;

        const tree = createTree(x, z);
    }

    // Create building
    const building = createBuilding(0, 0);

    // Export terrain only
    await terrainSystem.exportToGLB('terrain.glb');
    console.log('✓ Terrain exported');

    // Export full scene
    const exporter = new SceneExporter(scene);
    await exporter.exportSceneToGLB('full_scene.glb');
    console.log('✓ Full scene exported');

    // Export optimized
    exporter.optimizeForExport();
    await exporter.bakeTextures();
    await exporter.exportSceneToGLB('optimized_scene.glb');
    console.log('✓ Optimized scene exported');

    console.log('✓ All exports complete!');
}

// Helper functions
function createTree(x, z) {
    // ... (see Step 2 above)
}

function createBuilding(x, z) {
    // ... (see Step 2 above)
}

// Run
createAndExport();
```

## ✅ Next Steps

1. **Run the demo:** `npm run dev` → open `demo-option1.html`
2. **Experiment:** Modify the demo to create your own content
3. **Export:** Click the export buttons and check your downloads
4. **Validate:** Open exported GLB in [Babylon Sandbox](https://sandbox.babylonjs.com/)
5. **Iterate:** Refine your content and re-export

## 🎯 Key Takeaways

✅ **Create content procedurally** in the engine
✅ **Export to GLB** for reuse and sharing
✅ **Optimize exports** for production
✅ **Load GLB files** back into engine
✅ **Terrain has automatic physics** (heightfield)
✅ **Multiple export formats** (GLB, GLTF)
✅ **Complete workflow** from creation to deployment

**You're now ready to create and export 3D content! 🎮**

---

## 📖 Related Guides

- `GLB_SYSTEM_COMPLETE.md` - Full system overview
- `GLB_GLTF_ASSET_PIPELINE.md` - Detailed asset pipeline
- `QUICK_START_GLB.md` - Quick reference
- `OPTION_2_GUIDE.md` - Blender → GLB workflow (coming soon)
- `OPTION_3_GUIDE.md` - FBX → GLB workflow (coming soon)

        diameterTop: 0.3,
        diameterBottom: 0.6
    }, scene);

    // Leaves
    const leaves = BABYLON.MeshBuilder.CreateSphere('leaves', {
        diameter: 4
    }, scene);
    leaves.position.y = 3.5;
    leaves.parent = trunk;

    // Position on terrain
    trunk.position.x = x;
    trunk.position.z = z;
    const height = terrainSystem.getHeightAtPosition(x, z);
    trunk.position.y = height + 2.5;

    return trunk;
}

```

**Rocks:**
```javascript
function createRock(x, z) {
    const rock = BABYLON.MeshBuilder.CreateSphere('rock', {
        diameter: 1 + Math.random() * 2.5,
        segments: 6
    }, scene);

    // Deform for irregular shape
    const positions = rock.getVerticesData(BABYLON.VertexBuffer.PositionKind);
    for (let i = 0; i < positions.length; i += 3) {
        positions[i] *= 0.8 + Math.random() * 0.4;
        positions[i + 1] *= 0.8 + Math.random() * 0.4;
        positions[i + 2] *= 0.8 + Math.random() * 0.4;
    }
    rock.updateVerticesData(BABYLON.VertexBuffer.PositionKind, positions);

    // Position on terrain
    rock.position.x = x;
    rock.position.z = z;
    const height = terrainSystem.getHeightAtPosition(x, z);
    rock.position.y = height + 0.5;

    return rock;
}
```

**Buildings:**

```javascript
function createBuilding(x, z) {
    // Base
    const base = BABYLON.MeshBuilder.CreateBox('building', {
        width: 8,
        height: 10,
        depth: 8
    }, scene);

    // Roof
    const roof = BABYLON.MeshBuilder.CreateCylinder('roof', {
        height: 3,
        diameterTop: 0,
        diameterBottom: 10,
        tessellation: 4
    }, scene);
    roof.position.y = 6.5;
    roof.parent = base;

    // Position on terrain
    base.position.x = x;
    base.position.z = z;
    const height = terrainSystem.getHeightAtPosition(x, z);
    base.position.y = height + 5;

    return base;
}
```

### Step 3: Export

**Export Terrain Only:**

```javascript
await terrainSystem.exportToGLB('my_terrain.glb');
```

**Export Full Scene:**

```javascript
const exporter = new SceneExporter(scene);
await exporter.exportSceneToGLB('my_scene.glb');
```

**Export Optimized:**

```javascript
const exporter = new SceneExporter(scene);
exporter.optimizeForExport();
await exporter.bakeTextures();
await exporter.exportSceneToGLB('my_scene_optimized.glb');
```

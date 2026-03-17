# GLB Character Model Setup Guide

## ✅ What's Been Set Up

Your game engine now has a complete GLB model loading system with prefabs for all 6 character races!

### Files Created/Modified:

1. **`src/game/races/CharacterPrefabs.js`** - Prefab configurations for each race
2. **`src/game/entities/Character.js`** - Updated to load GLB models with animations
3. **`public/models/README.md`** - Guide for adding model files

### Features Implemented:

✅ GLB model loading with Babylon.js SceneLoader  
✅ Automatic fallback to colored capsules if models not found  
✅ Animation system (idle, walk, attack, etc.)  
✅ Physics colliders configured per race  
✅ Scale and position adjustments per character  
✅ Skeleton and animation group management  

## 🎮 How It Works

When you create a character:
1. System tries to load the GLB model from `/public/models/characters/`
2. If found: Loads model, skeleton, animations, and plays default animation
3. If not found: Creates a colored capsule mesh as fallback
4. Either way, the character is playable!

## 📦 Next Steps: Adding Your Models

### Option 1: Use Free Models from Mixamo (Recommended)

1. Go to https://www.mixamo.com (free Adobe account required)
2. Browse characters and pick ones that match your races
3. Download with animations:
   - Format: FBX
   - Include: Idle, Walk, Run, Attack animations
4. Convert FBX to GLB using Blender (see below)
5. Place in `public/models/characters/` with correct names

### Option 2: Download from Sketchfab

1. Go to https://sketchfab.com
2. Search: "fantasy knight", "orc warrior", "elf archer", etc.
3. Filter: "Downloadable" + "Free"
4. Download and convert to GLB if needed

### Option 3: Commission or Create Custom Models

- Hire a 3D artist on Fiverr/Upwork
- Create your own in Blender
- Use AI tools like Meshy.ai or Luma AI

## 🔧 Converting FBX to GLB with Blender

1. **Install Blender** (free): https://www.blender.org/download/
2. **Import FBX:**
   - File > Import > FBX (.fbx)
   - Select your character file
3. **Export as GLB:**
   - File > Export > glTF 2.0 (.glb/.gltf)
   - Format: **GLB Binary**
   - Check: ✅ Include Animations
   - Check: ✅ Include Skins
   - Click "Export glTF 2.0"
4. **Save** with the correct name (e.g., `human_knight.glb`)

## 📁 File Structure

```
grudge-game-engine/
├── public/
│   └── models/
│       ├── characters/
│       │   ├── human_knight.glb       ← Place your models here
│       │   ├── barbarian_warrior.glb
│       │   ├── elf_archer.glb
│       │   ├── dwarf_forgemaster.glb
│       │   ├── orc_marauder.glb
│       │   ├── undead_knight.glb
│       │   └── dragon.glb
│       └── README.md
└── src/
    └── game/
        ├── races/
        │   ├── CharacterPrefabs.js    ← Model configurations
        │   └── RaceDefinitions.js
        └── entities/
            └── Character.js            ← Model loading logic
```

## 🎨 Customizing Model Settings

Edit `src/game/races/CharacterPrefabs.js` to adjust:

```javascript
HUMAN: {
    modelPath: '/models/characters/human_knight.glb',
    scale: 1.0,           // Make bigger (2.0) or smaller (0.5)
    yOffset: 0,           // Raise (+1) or lower (-1) the model
    animations: {
        idle: 'Idle',     // Match animation names in your GLB
        walk: 'Walk',
        attack: 'Attack',
        // ...
    },
    collider: {
        type: 'capsule',  // or 'box', 'sphere'
        height: 2,
        radius: 0.4
    }
}
```

## 🧪 Testing

1. **Start the dev server:**
   ```bash
   npm run dev
   ```

2. **Check the browser console:**
   - ✅ `✓ Loaded GLB model for Human Knight` = Success!
   - ⚠️ `GLB model not found, using fallback` = Model file missing

3. **Test animations:**
   - Characters should play idle animation by default
   - Walking/attacking will trigger respective animations

## 🐛 Troubleshooting

### Model doesn't appear:
- Check file path matches exactly (case-sensitive!)
- Verify GLB file is in `public/models/characters/`
- Check browser console for errors

### Model is too big/small:
- Adjust `scale` in CharacterPrefabs.js

### Model floats or sinks into ground:
- Adjust `yOffset` in CharacterPrefabs.js

### Animations don't play:
- Check animation names in your GLB match the prefab config
- Use Babylon.js Sandbox to inspect: https://sandbox.babylonjs.com/

### Physics issues:
- Adjust collider size in CharacterPrefabs.js

## 🎯 Quick Start (No Models Yet)

The system works perfectly without models! It will use colored capsules:
- 🟡 Human Knight (Gold)
- 🔴 Barbarian (Red)
- ⚪ Elf (Silver)
- 🔵 Dwarf (Blue)
- 🟢 Orc (Green)
- 🟣 Undead (Purple)

Add models one at a time and test as you go!

## 📚 Resources

- **Babylon.js Docs:** https://doc.babylonjs.com/
- **GLB Viewer:** https://gltf-viewer.donmccurdy.com/
- **Babylon Sandbox:** https://sandbox.babylonjs.com/
- **Mixamo:** https://www.mixamo.com
- **Sketchfab:** https://sketchfab.com

---

**You're all set!** The prefab system is ready. Just drop in your GLB files and they'll load automatically! 🚀


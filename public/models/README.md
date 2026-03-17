# Character Models Directory

This directory contains the 3D character models in GLB format for the 6 playable races.

## Required Models

Place your GLB model files in the `characters/` subdirectory with these exact names:

```
public/models/characters/
├── human_knight.glb
├── barbarian_warrior.glb
├── elf_archer.glb
├── dwarf_forgemaster.glb
├── orc_marauder.glb
├── undead_knight.glb
└── dragon.glb
```

## Model Requirements

Each GLB model should include:
- **Rigged mesh** with skeleton/armature
- **Animations** (named as specified below)
- **Textures** embedded in the GLB file
- **Optimized** for web (< 5MB per model recommended)

### Animation Names

Your GLB files should contain these animations:

**Human Knight:**
- Idle, Walk, Run, Attack, Defend, Death

**Barbarian Warrior:**
- Idle, Walk, Run, Attack, Rage, Death

**Elf Archer:**
- Idle, Walk, Run, Shoot, Cast, Death

**Dwarf Forge-Master:**
- Idle, Walk, Run, Hammer, Forge, Death

**Orc Marauder:**
- Idle, Walk, Run, Attack, Roar, Death

**Undead Dread-Knight:**
- Idle, Walk, Run, Attack, Cast, Death

**Dragon:**
- Idle, Fly, Breath, Roar, Death

## Where to Get Models

### Free Resources:
1. **Mixamo** (https://www.mixamo.com)
   - Free rigged characters with animations
   - Export as FBX, then convert to GLB

2. **Sketchfab** (https://sketchfab.com)
   - Search for "fantasy character" with "Downloadable" filter
   - Many free CC-licensed models

3. **Quaternius** (https://quaternius.com)
   - Free low-poly game assets
   - Perfect for web games

4. **Poly Pizza** (https://poly.pizza)
   - Free low-poly 3D models

### Paid Resources:
- **Synty Studios** - Low-poly fantasy packs
- **Unity Asset Store** - Many character packs
- **TurboSquid** - Professional models

## Converting to GLB

If you have FBX or other formats, convert to GLB using:

### Blender (Free):
1. Import your model (File > Import > FBX)
2. Export as GLB (File > Export > glTF 2.0)
3. Choose "GLB Binary" format
4. Enable "Include Animations"

### Online Converters:
- https://products.aspose.app/3d/conversion/fbx-to-glb
- https://anyconv.com/fbx-to-glb-converter/

## Testing Your Models

After adding models, the game will automatically:
1. Try to load the GLB file
2. Fall back to colored capsules if the model isn't found
3. Log success/failure in the browser console

Check the browser console for messages like:
- `✓ Loaded GLB model for Human Knight`
- `GLB model not found for Barbarian Warrior, using fallback mesh`

## Model Scale & Position

If your model appears too large/small or floats/sinks:

Edit `src/game/races/CharacterPrefabs.js`:
```javascript
HUMAN: {
    scale: 1.0,      // Adjust this (0.5 = half size, 2.0 = double size)
    yOffset: 0,      // Adjust vertical position
    // ...
}
```

## Need Help?

The system is designed to work without models (using fallback meshes).
You can add models one at a time and test as you go!


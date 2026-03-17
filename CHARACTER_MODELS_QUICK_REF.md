# Character Models - Quick Reference

## ✅ System Status: READY

Your GLB character model system is **fully implemented** and ready to use!

## 📁 File Locations

| File | Purpose |
|------|---------|
| `src/game/races/CharacterPrefabs.js` | Model paths & configurations |
| `src/game/entities/Character.js` | Model loading & animation logic |
| `public/models/characters/` | **Place your GLB files here** |
| `src/game/examples/CharacterDemo.js` | Example usage code |

## 🎮 The 6 Playable Races

| Race | File Name | Faction | Style |
|------|-----------|---------|-------|
| Human Knight | `human_knight.glb` | Crusade | Gold/White, Balanced |
| Barbarian Warrior | `barbarian_warrior.glb` | Crusade | Red/Brown, High HP/ATK |
| High Elf Archer | `elf_archer.glb` | Fabled | Silver/Green, Speed/Magic |
| Dwarf Forge-Master | `dwarf_forgemaster.glb` | Fabled | Gray/Blue, High Defense |
| Orc Marauder | `orc_marauder.glb` | Legion | Green/Purple, Brutal |
| Undead Dread-Knight | `undead_knight.glb` | Legion | Purple/Black, Necromancy |

**Bonus:** `dragon.glb` - Ancient Dragon (Boss/Divine)

## 🚀 Quick Start

### 1. Without Models (Works Now!)
```javascript
import { Character } from './game/entities/Character.js';

// Create a character - will use colored capsule fallback
const knight = new Character(scene, physicsSystem, assetManager, 'human', 1);
await knight.create(new BABYLON.Vector3(0, 0, 0));
```

### 2. With GLB Models
1. Download/create GLB models
2. Place in `public/models/characters/`
3. Same code as above - automatically loads GLB!

## 🎨 Creating a Character

```javascript
// Basic creation
const character = new Character(
    scene,              // Babylon.js scene
    physicsSystem,      // Physics system
    assetManager,       // Asset manager
    'orc',             // Race ID: human, barbarian, elf, dwarf, orc, undead, dragon
    5                  // Level (affects stats)
);

await character.create(position);
```

## 🎬 Playing Animations

```javascript
// Play specific animation
character.playAnimation('walk');
character.playAnimation('attack');
character.playAnimation('idle');

// Available animations per race:
// Human: idle, walk, run, attack, defend, death
// Barbarian: idle, walk, run, attack, rage, death
// Elf: idle, walk, run, shoot, cast, death
// Dwarf: idle, walk, run, hammer, forge, death
// Orc: idle, walk, run, attack, roar, death
// Undead: idle, walk, run, attack, cast, death
// Dragon: idle, fly, breath, roar, death
```

## ⚙️ Customizing Models

Edit `src/game/races/CharacterPrefabs.js`:

```javascript
HUMAN: {
    modelPath: '/models/characters/human_knight.glb',
    scale: 1.0,        // Change size (0.5 = half, 2.0 = double)
    yOffset: 0,        // Raise/lower model (+ up, - down)
    animations: {
        idle: 'Idle',  // Match your GLB animation names
        walk: 'Walk',
        // ...
    },
    collider: {
        type: 'capsule',  // or 'box', 'sphere'
        height: 2,
        radius: 0.4
    }
}
```

## 🔍 Debugging

### Check if model loaded:
Open browser console (F12) and look for:
- ✅ `✓ Loaded GLB model for Human Knight` = Success!
- ⚠️ `GLB model not found for Orc Marauder, using fallback mesh` = File missing

### Common Issues:

**Model doesn't appear:**
- Check file path is correct (case-sensitive!)
- Verify file is in `public/models/characters/`
- Check browser console for errors

**Model too big/small:**
- Adjust `scale` in CharacterPrefabs.js

**Model floats/sinks:**
- Adjust `yOffset` in CharacterPrefabs.js

**Animations don't work:**
- Check animation names in your GLB match the prefab config
- Test GLB at https://sandbox.babylonjs.com/

## 📦 Where to Get Models

### Free:
- **Mixamo** - https://www.mixamo.com (rigged + animated!)
- **Sketchfab** - https://sketchfab.com (filter: Downloadable)
- **Quaternius** - https://quaternius.com (low-poly)
- **Poly Pizza** - https://poly.pizza

### Convert FBX to GLB:
1. Download Blender (free)
2. Import FBX: File > Import > FBX
3. Export GLB: File > Export > glTF 2.0
4. Format: GLB Binary, Include Animations ✓

## 🎯 Example: Character Showcase

```javascript
import { CharacterDemo } from './game/examples/CharacterDemo.js';

// Create demo with all 6 races
const demo = new CharacterDemo(engine);
await demo.initialize();

// Play attack animation on all
demo.playAllAttack();

// Create a boss
const dragon = await demo.createBoss();
```

## 📊 Character Stats

Each race has unique base stats that scale with level:

```javascript
// Access character stats
console.log(character.stats);
// { health: 100, attack: 15, defense: 12, speed: 8, magic: 5 }

// Check current health
console.log(character.currentHealth);

// Character info
console.log(character.race.name);    // "Human Knight"
console.log(character.race.faction); // "crusade"
console.log(character.level);        // 1
```

## 🎨 Fallback Colors (No Models)

If GLB not found, characters appear as colored capsules:
- 🟡 Human (Gold)
- 🔴 Barbarian (Red)
- ⚪ Elf (Silver)
- 🔵 Dwarf (Blue)
- 🟢 Orc (Green)
- 🟣 Undead (Purple)
- 🟠 Dragon (Orange)

## 🚀 Next Steps

1. ✅ System is ready - works without models!
2. 📥 Download/create GLB models
3. 📁 Place in `public/models/characters/`
4. 🎮 Test in browser
5. ⚙️ Adjust scale/offset if needed
6. 🎬 Enjoy animated characters!

---

**Need help?** Check `GLB_MODEL_SETUP_GUIDE.md` for detailed instructions!


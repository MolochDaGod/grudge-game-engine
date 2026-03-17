# 🎨 Grudge Warlords - Sprite Generation Guide

## Base Prompt Formula

Use this at the start of **every** sprite prompt for consistency:

```
[Race Description], 2D game character sprite, full body, standing pose, front-facing, 
pixel art style, 32-bit, high resolution, clean edges, isolated on plain white background, 
game asset, vibrant colors --no background shadows
```

---

## 🏰 The Crusade (Humans & Barbarians)

### 1. Humans - The Noble Knights
**Theme:** Gold, Light, Noble, Odin's Runes

**Prompt:**
```
Human Knight of the Crusade, wearing polished white and gold plate armor, glowing golden 
runes etched into chestplate, holding a sun-etched longsword, flowing golden cape, noble 
expression, radiating faint light, 2D game sprite, pixel art style, white background
```

**Variations:**
- Level 1: `Basic iron armor, simple sword`
- Level 50: `Ornate gold armor, glowing runes`
- Level 100: `Legendary armor with wings, divine aura`

### 2. Barbarians - The Primal Warriors
**Theme:** Primal, Fur, Ritual Scars, Blood-red

**Prompt:**
```
Barbarian warrior, massive build, wearing thick wolf-pelts and leather straps, body covered 
in glowing red tribal tattoos, wielding two heavy iron axes, blood-red mohawk hair, fierce 
battle-ready stance, 2D game sprite, 32-bit pixel art, white background
```

**Variations:**
- Level 1: `Simple furs, stone axes`
- Level 50: `War paint, iron weapons`
- Level 100: `Legendary beast armor, flaming axes`

---

## 🌿 The Fabled (Elves & Dwarves)

### 3. Elves - The Ethereal Archers
**Theme:** Silver, Nature, Translucent, The Omni's Balance

**Prompt:**
```
High Elf Archer, ethereal glowing skin, wearing silver leaf-patterned armor, flowing 
emerald green hair, wielding a crystalline bow, eyes glowing with pure white light, 
elegant and slender, 2D game sprite, high-fidelity pixel art, white background
```

**Variations:**
- Level 1: `Simple leather, wooden bow`
- Level 50: `Silver armor, enchanted bow`
- Level 100: `Celestial armor, bow of starlight`

### 4. Dwarves - The Forge Masters
**Theme:** Iron, Stone, Runes, Mechanical

**Prompt:**
```
Dwarf Forge-Master, stout and heavily muscled, wearing heavy dark-iron armor with glowing 
blue runes, long braided beard with gold rings, wielding a massive glowing rune-hammer, 
mechanical gear details on belt, 2D game sprite, pixel art, white background
```

**Variations:**
- Level 1: `Leather apron, simple hammer`
- Level 50: `Iron armor, runic hammer`
- Level 100: `Legendary forge armor, thunder hammer`

---

## 💀 The Legion (Orcs & Undead)

### 5. Orcs - The Brutal Marauders
**Theme:** Brutal, Iron Tusks, Madra's Chaos

**Prompt:**
```
Orc Marauder, dark green skin, iron-capped tusks, wearing jagged bone and scrap metal 
armor, purple war paint, wielding a giant serrated cleaver, glowing red eyes, brutal 
and menacing stance, 2D game sprite, 32-bit pixel art, white background
```

**Variations:**
- Level 1: `Crude leather, rusty blade`
- Level 50: `Spiked armor, war cleaver`
- Level 100: `Chaos armor, demon blade`

### 6. Undead - The Dread Knights
**Theme:** Purple Fire, Skeletons, Void Shrouds

**Prompt:**
```
Undead Dread-Knight, skeletal frame visible beneath tattered purple funeral shrouds, 
wisps of purple necro-fire escaping armor joints, wielding a jagged soul-blade, empty 
eye sockets glowing with violet energy, 2D game sprite, pixel art style, white background
```

**Variations:**
- Level 1: `Tattered robes, bone sword`
- Level 50: `Dark armor, soul blade`
- Level 100: `Lich King armor, void scythe`

---

## 🐉 Dragons (Gods/Bosses)

### 7. Dragons - The Ancient Ones
**Theme:** Elemental, Colossal, Ancient

**Prompt:**
```
Dragon Hatchling (sprite version), scales made of obsidian and glowing magma, small wings 
with embers falling off, glowing orange eyes, fire-breath VFX, cute but fierce, 2D game 
sprite, 32-bit pixel art, high resolution, white background
```

**Boss Variations:**
- Fire Dragon: `Red scales, lava breath`
- Ice Dragon: `Blue scales, frost breath`
- Shadow Dragon: `Black scales, void breath`
- Light Dragon: `Gold scales, holy breath`

---

## 🎬 Animation Sprite Sheets

For animated sprites, add this to any prompt:

```
...arranged in a horizontal sprite sheet, 4 frames of animation, walk cycle
```

**Example:**
```
Human Knight walking animation, 4 frames, side view, pixel art sprite sheet, white background
```

---

## 🎨 Style Consistency Tips

### For Pixel Art Style:
- Add: `in the style of Octopath Traveler`
- Or: `classic 16-bit SNES style`
- Or: `32-bit high-definition pixel art`

### For Transparency:
- Use **white background** (easiest to remove programmatically)
- Or specify: `transparent background, PNG format`

### For Size Consistency:
- Add: `64x64 pixels` or `128x128 pixels`
- Or: `character takes up 80% of frame height`

---

## 🔧 Technical Implementation

### Chroma Key Removal (White Background)
```javascript
// In your AssetManager.js
async loadSpriteWithTransparency(name, url) {
    const texture = new BABYLON.Texture(url, this.scene);
    texture.hasAlpha = true;
    // Use shader to remove white background
    return texture;
}
```

### Sprite Sheet Parser
```javascript
class SpriteSheetManager {
    constructor(texture, frameWidth, frameHeight) {
        this.texture = texture;
        this.frameWidth = frameWidth;
        this.frameHeight = frameHeight;
    }
    
    getFrame(index) {
        // Return UV coordinates for frame
    }
}
```

---

## 📋 Quick Reference

| Race | Primary Color | Secondary | Theme |
|------|--------------|-----------|-------|
| Humans | Gold | White | Noble, Light |
| Barbarians | Red | Brown | Primal, Fury |
| Elves | Silver | Green | Nature, Balance |
| Dwarves | Iron | Blue | Forge, Runes |
| Orcs | Green | Purple | Chaos, Brutal |
| Undead | Purple | Black | Death, Void |
| Dragons | Varies | Fire/Ice | Elemental, Divine |

---

## 🚀 Next Steps

1. Generate base sprites for each race
2. Create level progression variants (1, 50, 100)
3. Generate animation sprite sheets
4. Implement sprite loading in AssetManager
5. Add sprite rendering to game entities

Would you like me to create a sprite loading system for the game engine?


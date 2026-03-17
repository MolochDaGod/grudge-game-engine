/**
 * Grudge Warlords - Race Definitions
 * Based on the lore: The Crusade, The Fabled, The Legion
 */

export const FACTIONS = {
    CRUSADE: 'crusade',
    FABLED: 'fabled',
    LEGION: 'legion',
    DIVINE: 'divine'
};

export const RACES = {
    // The Crusade
    HUMAN: {
        id: 'human',
        name: 'Human Knight',
        faction: FACTIONS.CRUSADE,
        theme: {
            primary: '#FFD700',    // Gold
            secondary: '#FFFFFF',  // White
            accent: '#FFA500'      // Orange (light)
        },
        lore: "Noble warriors blessed by Odin's runes, wielding light and honor",
        baseStats: {
            health: 100,
            attack: 15,
            defense: 12,
            speed: 8,
            magic: 5
        },
        abilities: ['Divine Strike', 'Holy Shield', 'Rune Blessing'],
        spriteConfig: {
            baseSprite: 'human_knight_base',
            animations: ['idle', 'walk', 'attack', 'defend']
        }
    },

    BARBARIAN: {
        id: 'barbarian',
        name: 'Barbarian Warrior',
        faction: FACTIONS.CRUSADE,
        theme: {
            primary: '#8B0000',    // Blood Red
            secondary: '#8B4513',  // Brown (fur)
            accent: '#FF4500'      // Orange Red
        },
        lore: "Primal warriors with ritual scars, channeling raw fury",
        baseStats: {
            health: 120,
            attack: 20,
            defense: 8,
            speed: 10,
            magic: 2
        },
        abilities: ['Berserker Rage', 'Primal Roar', 'Blood Fury'],
        spriteConfig: {
            baseSprite: 'barbarian_base',
            animations: ['idle', 'walk', 'attack', 'rage']
        }
    },

    // The Fabled
    ELF: {
        id: 'elf',
        name: 'High Elf Archer',
        faction: FACTIONS.FABLED,
        theme: {
            primary: '#C0C0C0',    // Silver
            secondary: '#228B22',  // Forest Green
            accent: '#FFFFFF'      // White (light)
        },
        lore: "Ethereal beings maintaining The Omni's balance through nature",
        baseStats: {
            health: 80,
            attack: 12,
            defense: 6,
            speed: 15,
            magic: 18
        },
        abilities: ['Arcane Arrow', 'Nature\'s Blessing', 'Ethereal Step'],
        spriteConfig: {
            baseSprite: 'elf_archer_base',
            animations: ['idle', 'walk', 'shoot', 'cast']
        }
    },

    DWARF: {
        id: 'dwarf',
        name: 'Dwarf Forge-Master',
        faction: FACTIONS.FABLED,
        theme: {
            primary: '#708090',    // Slate Gray (iron)
            secondary: '#4169E1',  // Royal Blue (runes)
            accent: '#FFD700'      // Gold
        },
        lore: "Master craftsmen wielding runic hammers and mechanical prowess",
        baseStats: {
            health: 110,
            attack: 18,
            defense: 15,
            speed: 5,
            magic: 8
        },
        abilities: ['Rune Strike', 'Stone Skin', 'Forge Hammer'],
        spriteConfig: {
            baseSprite: 'dwarf_forgemaster_base',
            animations: ['idle', 'walk', 'hammer', 'forge']
        }
    },

    // The Legion
    ORC: {
        id: 'orc',
        name: 'Orc Marauder',
        faction: FACTIONS.LEGION,
        theme: {
            primary: '#228B22',    // Dark Green
            secondary: '#800080',  // Purple (war paint)
            accent: '#FF0000'      // Red (eyes)
        },
        lore: "Brutal warriors serving Madra's chaos with iron and fury",
        baseStats: {
            health: 130,
            attack: 22,
            defense: 10,
            speed: 7,
            magic: 3
        },
        abilities: ['Savage Cleave', 'War Cry', 'Chaos Strike'],
        spriteConfig: {
            baseSprite: 'orc_marauder_base',
            animations: ['idle', 'walk', 'attack', 'roar']
        }
    },

    UNDEAD: {
        id: 'undead',
        name: 'Undead Dread-Knight',
        faction: FACTIONS.LEGION,
        theme: {
            primary: '#8B008B',    // Dark Purple
            secondary: '#000000',  // Black
            accent: '#9370DB'      // Medium Purple (necro-fire)
        },
        lore: "Skeletal warriors shrouded in void energy and purple flames",
        baseStats: {
            health: 90,
            attack: 16,
            defense: 14,
            speed: 6,
            magic: 20
        },
        abilities: ['Soul Drain', 'Necro Fire', 'Death\'s Embrace'],
        spriteConfig: {
            baseSprite: 'undead_knight_base',
            animations: ['idle', 'walk', 'attack', 'cast']
        }
    },

    // Divine (Bosses/Gods)
    DRAGON: {
        id: 'dragon',
        name: 'Ancient Dragon',
        faction: FACTIONS.DIVINE,
        theme: {
            primary: '#FF4500',    // Orange Red (fire)
            secondary: '#000000',  // Black (obsidian)
            accent: '#FFD700'      // Gold
        },
        lore: "Ancient elemental beings, gods among mortals",
        baseStats: {
            health: 500,
            attack: 50,
            defense: 30,
            speed: 12,
            magic: 40
        },
        abilities: ['Dragon Breath', 'Wing Buffet', 'Ancient Roar', 'Elemental Fury'],
        spriteConfig: {
            baseSprite: 'dragon_base',
            animations: ['idle', 'fly', 'breath', 'roar']
        }
    }
};

/**
 * Get race by ID
 */
export function getRace(raceId) {
    return Object.values(RACES).find(race => race.id === raceId);
}

/**
 * Get all races in a faction
 */
export function getRacesByFaction(factionId) {
    return Object.values(RACES).filter(race => race.faction === factionId);
}

/**
 * Calculate stats for a given level
 */
export function calculateStats(race, level) {
    const multiplier = 1 + (level - 1) * 0.1; // 10% increase per level
    return {
        health: Math.floor(race.baseStats.health * multiplier),
        attack: Math.floor(race.baseStats.attack * multiplier),
        defense: Math.floor(race.baseStats.defense * multiplier),
        speed: race.baseStats.speed, // Speed doesn't scale
        magic: Math.floor(race.baseStats.magic * multiplier)
    };
}


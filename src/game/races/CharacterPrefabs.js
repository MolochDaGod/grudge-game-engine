/**
 * Character Prefab Definitions for GLB Models
 * Defines model paths, animations, and configurations for each race
 */

export const CHARACTER_PREFABS = {
    HUMAN: {
        modelPath: '/models/characters/human_knight.glb',
        scale: 1.0,
        yOffset: 0,
        animations: {
            idle: 'Idle',
            walk: 'Walk',
            run: 'Run',
            attack: 'Attack',
            defend: 'Defend',
            death: 'Death'
        },
        defaultAnimation: 'Idle',
        collider: {
            type: 'capsule',
            height: 2,
            radius: 0.4
        }
    },

    BARBARIAN: {
        modelPath: '/models/characters/barbarian_warrior.glb',
        scale: 1.1,
        yOffset: 0,
        animations: {
            idle: 'Idle',
            walk: 'Walk',
            run: 'Run',
            attack: 'Attack',
            rage: 'Rage',
            death: 'Death'
        },
        defaultAnimation: 'Idle',
        collider: {
            type: 'capsule',
            height: 2.2,
            radius: 0.5
        }
    },

    ELF: {
        modelPath: '/models/characters/elf_archer.glb',
        scale: 0.95,
        yOffset: 0,
        animations: {
            idle: 'Idle',
            walk: 'Walk',
            run: 'Run',
            shoot: 'Shoot',
            cast: 'Cast',
            death: 'Death'
        },
        defaultAnimation: 'Idle',
        collider: {
            type: 'capsule',
            height: 1.9,
            radius: 0.35
        }
    },

    DWARF: {
        modelPath: '/models/characters/dwarf_forgemaster.glb',
        scale: 0.8,
        yOffset: 0,
        animations: {
            idle: 'Idle',
            walk: 'Walk',
            run: 'Run',
            hammer: 'Hammer',
            forge: 'Forge',
            death: 'Death'
        },
        defaultAnimation: 'Idle',
        collider: {
            type: 'capsule',
            height: 1.6,
            radius: 0.45
        }
    },

    ORC: {
        modelPath: '/models/characters/orc_marauder.glb',
        scale: 1.15,
        yOffset: 0,
        animations: {
            idle: 'Idle',
            walk: 'Walk',
            run: 'Run',
            attack: 'Attack',
            roar: 'Roar',
            death: 'Death'
        },
        defaultAnimation: 'Idle',
        collider: {
            type: 'capsule',
            height: 2.3,
            radius: 0.55
        }
    },

    UNDEAD: {
        modelPath: '/models/characters/undead_knight.glb',
        scale: 1.0,
        yOffset: 0,
        animations: {
            idle: 'Idle',
            walk: 'Walk',
            run: 'Run',
            attack: 'Attack',
            cast: 'Cast',
            death: 'Death'
        },
        defaultAnimation: 'Idle',
        collider: {
            type: 'capsule',
            height: 2,
            radius: 0.4
        }
    },

    DRAGON: {
        modelPath: '/models/characters/dragon.glb',
        scale: 3.0,
        yOffset: 1,
        animations: {
            idle: 'Idle',
            fly: 'Fly',
            breath: 'Breath',
            roar: 'Roar',
            death: 'Death'
        },
        defaultAnimation: 'Idle',
        collider: {
            type: 'box',
            width: 4,
            height: 3,
            depth: 6
        }
    }
};

/**
 * Get prefab configuration for a race
 */
export function getCharacterPrefab(raceId) {
    return CHARACTER_PREFABS[raceId.toUpperCase()];
}


/**
 * ObjectStore — Client for static game data from GitHub Pages
 *
 * Source: https://molochdagod.github.io/ObjectStore/api/v1/
 *
 * This is the source of truth for all item/weapon/armor/race/class definitions.
 * Binary assets (models, textures) are served from Cloudflare R2.
 */

const BASE_URL = import.meta.env.VITE_OBJECTSTORE_URL
  || 'https://molochdagod.github.io/ObjectStore/api/v1';

const ICON_BASE = import.meta.env.VITE_OBJECTSTORE_ICONS
  || 'https://molochdagod.github.io/ObjectStore/icons';

// In-memory cache to avoid refetching
const _cache = new Map();

async function fetchJSON(endpoint) {
  if (_cache.has(endpoint)) return _cache.get(endpoint);

  const res = await fetch(`${BASE_URL}/${endpoint}`);
  if (!res.ok) throw new Error(`ObjectStore: ${endpoint} → ${res.status}`);
  const data = await res.json();
  _cache.set(endpoint, data);
  return data;
}

export const ObjectStore = {
  // ── Weapons (17 categories, 816+ items, T0-T8) ───────────────────
  async getWeapons()       { return fetchJSON('weapons.json'); },
  async getWeaponsByType(type) {
    const { categories } = await this.getWeapons();
    return categories[type]?.items || [];
  },

  // ── Armor ─────────────────────────────────────────────────────────
  async getArmor()         { return fetchJSON('armor.json'); },

  // ── Materials (ore, wood, cloth, leather, gems, essence) ──────────
  async getMaterials()     { return fetchJSON('materials.json'); },

  // ── Consumables (potions, food, bandages, grenades) ───────────────
  async getConsumables()   { return fetchJSON('consumables.json'); },

  // ── Skills (weapon skill trees) ───────────────────────────────────
  async getSkills()        { return fetchJSON('skills.json'); },

  // ── Professions (Miner, Forester, Mystic, Chef, Engineer) ─────────
  async getProfessions()   { return fetchJSON('professions.json'); },

  // ── Races (Human, Orc, Elf, Undead, Barbarian, Dwarf) ────────────
  async getRaces()         { return fetchJSON('races.json'); },

  // ── Classes (Warrior, Mage, Ranger, Worge) ────────────────────────
  async getClasses()       { return fetchJSON('classes.json'); },

  // ── Factions (Crusade, Legion, Fabled) ────────────────────────────
  async getFactions()      { return fetchJSON('factions.json'); },

  // ── Attributes (STR, INT, VIT, DEX, END, WIS, AGI, TAC) ──────────
  async getAttributes()    { return fetchJSON('attributes.json'); },

  // ── Bosses ────────────────────────────────────────────────────────
  async getBosses()        { return fetchJSON('bosses.json'); },

  // ── Enemies / Mobs ────────────────────────────────────────────────
  async getEnemies()       { return fetchJSON('enemies.json'); },

  // ── Helpers ───────────────────────────────────────────────────────

  /** Get icon URL for a weapon/armor/item */
  getIconURL(category, filename) {
    return `${ICON_BASE}/${category}/${filename}`;
  },

  /** Tier color system */
  TIER_COLORS: {
    1: { name: 'Bronze',  hex: '#8b7355', label: 'Common' },
    2: { name: 'Silver',  hex: '#a8a8a8', label: 'Uncommon' },
    3: { name: 'Blue',    hex: '#4a9eff', label: 'Rare' },
    4: { name: 'Purple',  hex: '#9d4dff', label: 'Epic' },
    5: { name: 'Red',     hex: '#ff4d4d', label: 'Legendary' },
    6: { name: 'Orange',  hex: '#ffaa00', label: 'Mythic' },
    7: { name: 'Gold',    hex: '#d4a84b', label: 'Ancient' },
    8: { name: 'Shimmer', hex: '#f0d890', label: 'Legendary Artifact' },
  },

  /** Clear in-memory cache */
  clearCache() { _cache.clear(); },

  /** Preload commonly needed data */
  async preload() {
    await Promise.all([
      this.getRaces(),
      this.getClasses(),
      this.getFactions(),
      this.getAttributes(),
    ]);
  },
};

export default ObjectStore;

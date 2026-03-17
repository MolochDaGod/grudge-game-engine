/**
 * GrudgeAPI — Unified client for Grudge Studio backend services
 *
 * Auth:     id.grudge-studio.com
 * Game API: api.grudge-studio.com
 * Assets:   assets.grudge-studio.com
 */

const AUTH_URL = import.meta.env.VITE_AUTH_URL || 'https://id.grudge-studio.com';
const API_URL  = import.meta.env.VITE_API_URL  || 'https://api.grudge-studio.com';

class GrudgeAPI {
  constructor() {
    this.token = localStorage.getItem('grudge_token') || null;
    this.user  = null;
  }

  // ── Internal helpers ──────────────────────────────────────────────

  get headers() {
    const h = { 'Content-Type': 'application/json' };
    if (this.token) h['Authorization'] = `Bearer ${this.token}`;
    return h;
  }

  async _get(base, path) {
    const res = await fetch(`${base}${path}`, { headers: this.headers });
    if (!res.ok) throw new Error(`GET ${path} → ${res.status}`);
    return res.json();
  }

  async _post(base, path, body) {
    const res = await fetch(`${base}${path}`, {
      method: 'POST', headers: this.headers, body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error(`POST ${path} → ${res.status}`);
    return res.json();
  }

  async _patch(base, path, body) {
    const res = await fetch(`${base}${path}`, {
      method: 'PATCH', headers: this.headers, body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error(`PATCH ${path} → ${res.status}`);
    return res.json();
  }

  async _delete(base, path) {
    const res = await fetch(`${base}${path}`, {
      method: 'DELETE', headers: this.headers,
    });
    if (!res.ok) throw new Error(`DELETE ${path} → ${res.status}`);
    return res.status === 204 ? null : res.json();
  }

  // ── Auth ──────────────────────────────────────────────────────────

  setToken(token) {
    this.token = token;
    localStorage.setItem('grudge_token', token);
  }

  clearToken() {
    this.token = null;
    this.user = null;
    localStorage.removeItem('grudge_token');
  }

  isAuthenticated() {
    return !!this.token;
  }

  /** Discord OAuth — exchange code for JWT */
  async loginDiscord(code) {
    const data = await this._post(AUTH_URL, '/auth/discord', { code });
    this.setToken(data.token);
    this.user = data;
    return data;
  }

  /** Web3Auth — exchange idToken + wallet for JWT */
  async loginWeb3Auth(idToken, wallet) {
    const data = await this._post(AUTH_URL, '/auth/web3auth', { idToken, wallet });
    this.setToken(data.token);
    this.user = data;
    return data;
  }

  /** Puter bridge — exchange Puter session for JWT */
  async loginPuterBridge(puterToken) {
    const data = await this._post(AUTH_URL, '/auth/puter-bridge', { puter_token: puterToken });
    this.setToken(data.token);
    this.user = data;
    return data;
  }

  /** Verify existing token is still valid */
  async verify() {
    try {
      const data = await this._get(AUTH_URL, '/auth/verify');
      this.user = data;
      return data;
    } catch {
      this.clearToken();
      return null;
    }
  }

  // ── Characters ────────────────────────────────────────────────────

  async getCharacters()           { return this._get(API_URL, '/characters'); }
  async getCharacter(id)          { return this._get(API_URL, `/characters/${id}`); }
  async createCharacter(race, cls, name) {
    return this._post(API_URL, '/characters', { race, class: cls, name });
  }
  async updateCharacter(id, data) { return this._patch(API_URL, `/characters/${id}`, data); }

  // ── Economy ───────────────────────────────────────────────────────

  async getBalance(charId)    { return this._get(API_URL, `/economy/balance?char_id=${charId}`); }
  async spendGold(charId, amount, type, note) {
    return this._post(API_URL, '/economy/spend', { char_id: charId, amount, type, note });
  }
  async transferGold(fromCharId, toCharId, amount) {
    return this._post(API_URL, '/economy/transfer', { from_char_id: fromCharId, to_char_id: toCharId, amount });
  }

  // ── Missions ──────────────────────────────────────────────────────

  async getMissions()          { return this._get(API_URL, '/missions'); }
  async createMission(data)    { return this._post(API_URL, '/missions', data); }
  async completeMission(id)    { return this._patch(API_URL, `/missions/${id}/complete`, {}); }
  async abandonMission(id)     { return this._delete(API_URL, `/missions/${id}`); }

  // ── Crafting ──────────────────────────────────────────────────────

  async getRecipes(params = {}) {
    const qs = new URLSearchParams(params).toString();
    return this._get(API_URL, `/crafting/recipes${qs ? '?' + qs : ''}`);
  }
  async getCraftingQueue()        { return this._get(API_URL, '/crafting/queue'); }
  async startCrafting(recipeId, charId) {
    return this._post(API_URL, '/crafting/start', { recipe_id: recipeId, char_id: charId });
  }
  async cancelCrafting(id)        { return this._delete(API_URL, `/crafting/${id}`); }

  // ── Islands ───────────────────────────────────────────────────────

  async getIslands()           { return this._get(API_URL, '/islands'); }
  async getIsland(key)         { return this._get(API_URL, `/islands/${key}`); }

  // ── Crews ─────────────────────────────────────────────────────────

  async getCrew()              { return this._get(API_URL, '/crews'); }
  async createCrew(name)       { return this._post(API_URL, '/crews/create', { name }); }
  async joinCrew(id)           { return this._post(API_URL, `/crews/${id}/join`, {}); }
  async leaveCrew(id)          { return this._post(API_URL, `/crews/${id}/leave`, {}); }
  async claimBase(id)          { return this._post(API_URL, `/crews/${id}/claim-base`, {}); }

  // ── Combat ────────────────────────────────────────────────────────

  async getCombatHistory(charId) { return this._get(API_URL, `/combat/history?char_id=${charId}`); }
  async getLeaderboard()         { return this._get(API_URL, '/combat/leaderboard'); }

  // ── PvP ───────────────────────────────────────────────────────────

  async getPvPLobbies(params = {}) {
    const qs = new URLSearchParams(params).toString();
    return this._get(API_URL, `/pvp/lobbies${qs ? '?' + qs : ''}`);
  }
  async createPvPLobby(mode, island, isPrivate = false) {
    return this._post(API_URL, '/pvp/lobbies', { mode, island, is_private: isPrivate });
  }
  async joinPvPLobby(code)     { return this._post(API_URL, `/pvp/lobbies/${code}/join`, {}); }
  async readyPvPLobby(code)    { return this._post(API_URL, `/pvp/lobbies/${code}/ready`, {}); }
  async leavePvPLobby(code)    { return this._post(API_URL, `/pvp/lobbies/${code}/leave`, {}); }
  async getPvPLeaderboard(params = {}) {
    const qs = new URLSearchParams(params).toString();
    return this._get(API_URL, `/pvp/leaderboard${qs ? '?' + qs : ''}`);
  }
  async joinPvPQueue(mode)     { return this._post(API_URL, '/pvp/queue', { mode }); }
  async leavePvPQueue()        { return this._delete(API_URL, '/pvp/queue'); }

  // ── Inventory ─────────────────────────────────────────────────────

  async getInventory(charId)   { return this._get(API_URL, `/inventory?char_id=${charId}`); }

  // ── Professions ───────────────────────────────────────────────────

  async getProfessions(charId) { return this._get(API_URL, `/professions?char_id=${charId}`); }

  // ── Gouldstones ───────────────────────────────────────────────────

  async getGouldstones(charId) { return this._get(API_URL, `/gouldstones?char_id=${charId}`); }
  async deployGouldstone(charId, gouldstoneId) {
    return this._post(API_URL, '/gouldstones/deploy', { char_id: charId, gouldstone_id: gouldstoneId });
  }

  // ── Health ────────────────────────────────────────────────────────

  async healthCheck() { return this._get(API_URL, '/health'); }
}

// Singleton
export const grudgeAPI = new GrudgeAPI();
export default grudgeAPI;

/**
 * GrudgeSocket — Socket.IO client for real-time game events
 *
 * Namespaces:
 *   /game  — island rooms, player join/leave, Z-battle-cry
 *   /pvp   — lobby management, matchmaking, in-match relay
 *   /crew  — crew coordination events
 *   /global — server-wide broadcasts
 *
 * Requires: socket.io-client (add via CDN or npm)
 */

const WS_URL = import.meta.env.VITE_WS_URL || 'https://ws.grudge-studio.com';

class GrudgeSocket {
  constructor() {
    this.game   = null;
    this.pvp    = null;
    this.crew   = null;
    this.global = null;
    this._token = null;
    this._listeners = new Map();
  }

  /**
   * Connect all namespaces with the given JWT token.
   * Call this after the user authenticates.
   */
  connect(token) {
    this._token = token;

    // Dynamically import socket.io-client (loaded via CDN in index.html)
    const io = window.io;
    if (!io) {
      console.warn('Socket.IO client not loaded. Add socket.io-client to your page.');
      return;
    }

    const opts = {
      auth: { token },
      reconnection: true,
      reconnectionAttempts: 10,
      reconnectionDelay: 2000,
      reconnectionDelayMax: 10000,
    };

    this.game   = io(`${WS_URL}/game`,   opts);
    this.pvp    = io(`${WS_URL}/pvp`,    opts);
    this.crew   = io(`${WS_URL}/crew`,   opts);
    this.global = io(`${WS_URL}/global`, opts);

    // Default event logging
    for (const [name, socket] of Object.entries({ game: this.game, pvp: this.pvp, crew: this.crew, global: this.global })) {
      socket.on('connect', ()    => console.log(`[ws/${name}] connected`));
      socket.on('disconnect', () => console.log(`[ws/${name}] disconnected`));
      socket.on('connect_error', (err) => console.warn(`[ws/${name}] error:`, err.message));
    }
  }

  /** Disconnect all namespaces */
  disconnect() {
    [this.game, this.pvp, this.crew, this.global].forEach(s => s?.disconnect());
    this.game = this.pvp = this.crew = this.global = null;
  }

  // ── Game namespace (/game) ────────────────────────────────────────

  /** Join an island room */
  joinIsland(islandKey) {
    this.game?.emit('join-island', { island_key: islandKey });
  }

  /** Leave current island room */
  leaveIsland(islandKey) {
    this.game?.emit('leave-island', { island_key: islandKey });
  }

  /** Send Z-key battle cry */
  sendBattleCry(data = {}) {
    this.game?.emit('z-battle-cry', data);
  }

  /** Listen for island events */
  onIslandUpdate(cb)    { this.game?.on('island-update', cb); }
  onPlayerJoined(cb)    { this.game?.on('player-joined', cb); }
  onPlayerLeft(cb)      { this.game?.on('player-left', cb); }
  onBattleCry(cb)       { this.game?.on('z-battle-cry', cb); }

  // ── PvP namespace (/pvp) ──────────────────────────────────────────

  /** Join a PvP lobby by code */
  joinLobby(lobbyCode)  { this.pvp?.emit('join_lobby', { lobby_code: lobbyCode }); }
  leaveLobby(lobbyCode) { this.pvp?.emit('leave_lobby', { lobby_code: lobbyCode }); }
  readyUp(lobbyCode)    { this.pvp?.emit('ready', { lobby_code: lobbyCode }); }

  /** Join matchmaking queue */
  joinQueue(mode)       { this.pvp?.emit('join_queue', { mode }); }

  /** Send in-match action */
  sendAction(matchId, type, payload) {
    this.pvp?.emit('action', { match_id: matchId, type, payload });
  }

  /** Listen for PvP events */
  onLobbyUpdate(cb)     { this.pvp?.on('lobby_update', cb); }
  onCountdown(cb)       { this.pvp?.on('countdown', cb); }
  onMatchStart(cb)      { this.pvp?.on('match_start', cb); }
  onMatchEnd(cb)        { this.pvp?.on('match_end', cb); }
  onQueueMatched(cb)    { this.pvp?.on('queue_matched', cb); }
  onOpponentAction(cb)  { this.pvp?.on('opponent_action', cb); }

  // ── Global namespace (/global) ────────────────────────────────────

  onMissionComplete(cb) { this.global?.on('mission-complete', cb); }
  onIslandClaimed(cb)   { this.global?.on('island-claimed', cb); }
  onCombatResult(cb)    { this.global?.on('combat-result', cb); }

  // ── Crew namespace (/crew) ────────────────────────────────────────

  onCrewEvent(cb)       { this.crew?.on('crew-event', cb); }
}

// Singleton
export const grudgeSocket = new GrudgeSocket();
export default grudgeSocket;

# Grudge Game Engine

Web-based game runtime for **Grudge Warlords** — built on [Babylon.js](https://www.babylonjs.com/) and connected to the [Grudge Studio backend](https://github.com/MolochDaGod/grudge-studio-backend).

## Features

- **Babylon.js 3D** — Full rendering, physics (Cannon.js), shadows, PBR materials
- **Backend Integration** — JWT auth (Discord, Web3Auth, Puter), REST API client, WebSocket (Socket.IO)
- **ObjectStore** — Static game data (weapons, armor, races, classes, factions) from GitHub Pages
- **NFT Support** — Built-in NFT management for web3 gaming
- **Login Screen** — Discord OAuth, Solana wallet, or guest mode
- **Modular Architecture** — Engine core, game logic, and API layers separated

## Quick Start

```bash
npm install
npm run dev           # → http://localhost:3000
npm run build         # → dist/
npm run preview       # → http://localhost:4173
```

## Environment Variables

Create a `.env` file (or set in Vercel dashboard):

```bash
VITE_API_URL=https://api.grudge-studio.com
VITE_AUTH_URL=https://id.grudge-studio.com
VITE_WS_URL=https://ws.grudge-studio.com
VITE_OBJECTSTORE_URL=https://molochdagod.github.io/ObjectStore/api/v1
VITE_DISCORD_CLIENT_ID=your_discord_client_id
```

All default to production URLs if not set.

## Project Structure

```
grudge-game-engine/
├── src/
│   ├── api/
│   │   ├── GrudgeAPI.js          # REST client (auth, characters, economy, missions, crafting, PvP)
│   │   ├── GrudgeSocket.js       # Socket.IO client (/game, /pvp, /crew, /global namespaces)
│   │   └── ObjectStore.js        # Static game data (weapons, armor, races, classes)
│   ├── engine/
│   │   ├── GrudgeEngine.js       # Main engine class (Babylon.js)
│   │   ├── PhysicsSystem.js      # Cannon.js physics
│   │   ├── InputManager.js       # Keyboard/mouse/touch input
│   │   ├── AssetManager.js       # 3D model & texture loading
│   │   ├── PuterIntegration.js   # Puter.js cloud save
│   │   ├── SpriteManager.js      # 2D sprite system
│   │   ├── TerrainSystem.js      # Terrain generation
│   │   └── SceneExporter.js      # GLB/GLTF export
│   ├── game/
│   │   ├── GrudgeNFTIsland.js    # Main game class
│   │   ├── entities/             # Character, Island, Player
│   │   ├── nft/                  # NFT management
│   │   ├── races/                # Race definitions & prefabs
│   │   └── ui/                   # In-game HUD
│   └── main.js                   # Entry point (auth flow + game init)
├── index.html                    # Login screen + game canvas
├── vercel.json                   # Vercel deployment config
├── vite.config.js
└── package.json
```

## Backend Services

The game connects to these [Grudge Studio](https://grudge-studio.com) services:

- **Identity** (`id.grudge-studio.com`) — Discord OAuth, Web3Auth, JWT tokens
- **Game API** (`api.grudge-studio.com`) — Characters, economy, crafting, combat, PvP, missions, islands
- **WebSocket** (`ws.grudge-studio.com`) — Real-time island rooms, PvP lobbies, crew chat
- **Assets CDN** (`assets.grudge-studio.com`) — 3D models, textures, audio (Cloudflare R2)
- **ObjectStore** (`molochdagod.github.io/ObjectStore`) — Static game data JSON

## API Usage

```javascript
import { grudgeAPI } from './api/GrudgeAPI.js';
import { grudgeSocket } from './api/GrudgeSocket.js';
import { ObjectStore } from './api/ObjectStore.js';

await grudgeAPI.loginDiscord(code);
const chars = await grudgeAPI.getCharacters();

grudgeSocket.connect(grudgeAPI.token);
grudgeSocket.joinIsland('island_1');

const weapons = await ObjectStore.getWeapons();
```

## Deployment (Vercel)

```bash
npm i -g vercel
vercel --prod
```

Set env vars in Vercel dashboard. `vercel.json` handles SPA routing + security headers.

## Game Controls

- **WASD** — Move
- **Space** — Jump
- **E** — Collect resources
- **Mouse** — Camera
- **Z** — Battle cry (broadcasts to all players)

## Related

- [grudge-studio-backend](https://github.com/MolochDaGod/grudge-studio-backend) — Microservices backend
- [Grudge-Engine-Web](https://github.com/MolochDaGod/Grudge-Engine-Web) — Game editor/IDE
- [ObjectStore](https://github.com/MolochDaGod/ObjectStore) — Static game data

## License

MIT — [MolochDaDev](https://grudgestudio.com)

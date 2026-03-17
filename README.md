# 🎮 Grudge Game Engine

A modern web-based game engine built with **Babylon.js** for creating immersive 3D games that can be deployed anywhere.

## ✅ BUILD STATUS: SUCCESSFUL

The game has been built and is **ready to deploy**! See `DEPLOYMENT_SUCCESS.md` for details.

## 🚀 Quick Start

### Option 1: Run Production Build (Recommended)

```bash
# Windows
start.bat

# Or manually
npm run preview
```

Then open: <http://localhost:4173>

### Option 2: Development Mode

```bash
# Windows
start-dev.bat

# Or manually
npm run dev
```

Then open: <http://localhost:3000>

## 🎯 Features

- ✅ **Babylon.js 7.35**: Full 3D rendering with advanced graphics
- ✅ **Physics System**: Cannon.js physics engine for realistic interactions
- ✅ **NFT Support**: Built-in NFT management system for web3 gaming
- ✅ **Input Management**: Keyboard, mouse, and touch input support
- ✅ **Asset Management**: Easy loading of 3D models, textures, and sounds
- ✅ **Modular Architecture**: Clean, extensible codebase
- ✅ **Save/Load System**: Persistent game state with localStorage
- ✅ **Responsive UI**: Works on desktop and mobile

## 📦 Installation

### Prerequisites

- Node.js 18+ and npm
- Modern web browser with WebGL support

### Install Dependencies

```bash
cd grudge-game-engine
npm install
```

## 🛠️ Development

### Start Development Server

```bash
npm run dev
```

Opens at `http://localhost:3000` with hot reload

### Build for Production

```bash
npm run build
```

Output: `dist/` folder (ready to deploy!)

### Preview Production Build

```bash
npm run preview
```

Opens at `http://localhost:4173`

## Project Structure

```
grudge-game-engine/
├── src/
│   ├── engine/
│   │   ├── GrudgeEngine.js       # Main engine class
│   │   ├── PuterIntegration.js   # Puter.js integration
│   │   ├── PhysicsSystem.js      # Physics management
│   │   ├── InputManager.js       # Input handling
│   │   └── AssetManager.js       # Asset loading
│   ├── game/
│   │   ├── GrudgeNFTIsland.js    # Main game class
│   │   ├── entities/
│   │   │   ├── Island.js         # Island terrain
│   │   │   └── Player.js         # Player controller
│   │   ├── nft/
│   │   │   └── NFTManager.js     # NFT management
│   │   └── ui/
│   │       └── GameUI.js         # Game UI
│   └── main.js                   # Entry point
├── index.html
├── package.json
└── vite.config.js
```

## Game Controls

- **WASD** - Move player
- **Space** - Jump
- **E** - Collect resources
- **Mouse** - Look around / Camera control

## Technologies Used

- **Babylon.js** - 3D rendering engine
- **Cannon.js** - Physics engine
- **Puter.js** - Cloud platform integration
- **Vite** - Build tool and dev server

## Grudge NFT Island

The included game "Grudge NFT Island" is a demo showcasing the engine's capabilities:

- Procedurally generated island terrain
- Resource collection system
- NFT integration for land ownership and items
- Player movement and physics
- Save/load game state via Puter.js

## Extending the Engine

### Creating New Entities

```javascript
import * as BABYLON from '@babylonjs/core';

export class MyEntity {
    constructor(scene, physicsSystem) {
        this.scene = scene;
        this.physicsSystem = physicsSystem;
    }

    async create() {
        // Create your entity
    }

    update() {
        // Update logic
    }
}
```

### Adding New Game Mechanics

Extend the `GrudgeNFTIsland` class or create your own game class following the same pattern.

## License

MIT

## Author

MolochDaDev

import { GrudgeEngine } from './engine/GrudgeEngine.js';
import { GrudgeNFTIsland } from './game/GrudgeNFTIsland.js';
import { grudgeAPI } from './api/GrudgeAPI.js';
import { grudgeSocket } from './api/GrudgeSocket.js';
import { ObjectStore } from './api/ObjectStore.js';

// ── DOM references ──────────────────────────────────────────────────
const loginScreen   = document.getElementById('login-screen');
const loadingScreen = document.getElementById('loading-screen');
const renderCanvas  = document.getElementById('renderCanvas');
const loginError    = document.getElementById('login-error');
const progressFill  = document.getElementById('progress-fill');

// ── Auth flow ───────────────────────────────────────────────────────

function showError(msg) {
    loginError.textContent = msg;
    loginError.style.display = 'block';
}

function setProgress(pct) {
    progressFill.style.width = `${pct}%`;
}

async function startGame() {
    // Hide login, show loading
    loginScreen.classList.add('hidden');
    loadingScreen.classList.add('active');
    setProgress(10);

    try {
        // Preload game data from ObjectStore
        setProgress(20);
        await ObjectStore.preload();

        // Show canvas
        renderCanvas.style.display = 'block';
        setProgress(40);

        // Initialize Babylon.js engine
        const engine = new GrudgeEngine(renderCanvas);
        await engine.initialize();
        setProgress(60);

        // Create and initialize the game
        const game = new GrudgeNFTIsland(engine);
        await game.initialize();
        setProgress(80);

        // Connect WebSocket if authenticated
        if (grudgeAPI.isAuthenticated()) {
            grudgeSocket.connect(grudgeAPI.token);
        }
        setProgress(100);

        // Hide loading, start game loop
        setTimeout(() => {
            loadingScreen.classList.add('hidden');
        }, 300);

        game.start();

        // Expose API globally for debugging
        window.grudgeAPI = grudgeAPI;
        window.grudgeSocket = grudgeSocket;
        window.ObjectStore = ObjectStore;

        console.log('Grudge Warlords loaded successfully!');
    } catch (error) {
        console.error('Failed to initialize game:', error);
        loadingScreen.classList.remove('active');
        loginScreen.classList.remove('hidden');
        showError('Failed to load game. Check console for details.');
    }
}

// ── Login button handlers ───────────────────────────────────────────

window.addEventListener('DOMContentLoaded', async () => {
    // Check for existing token
    if (grudgeAPI.isAuthenticated()) {
        const user = await grudgeAPI.verify();
        if (user) {
            console.log('Resuming session for:', user.grudge_id || user.username);
            startGame();
            return;
        }
    }

    // Check for Discord OAuth callback (?code=...)
    const params = new URLSearchParams(window.location.search);
    const discordCode = params.get('code');
    if (discordCode) {
        try {
            await grudgeAPI.loginDiscord(discordCode);
            window.history.replaceState({}, '', window.location.pathname);
            startGame();
            return;
        } catch (err) {
            showError('Discord login failed. Try again.');
        }
    }

    // Discord login button
    document.getElementById('btn-discord').addEventListener('click', () => {
        const clientId = import.meta.env.VITE_DISCORD_CLIENT_ID;
        const redirectUri = encodeURIComponent(window.location.origin + window.location.pathname);
        if (clientId) {
            window.location.href = `https://discord.com/api/oauth2/authorize?client_id=${clientId}&redirect_uri=${redirectUri}&response_type=code&scope=identify+email`;
        } else {
            showError('Discord login not configured.');
        }
    });

    // Wallet login button (Web3Auth)
    document.getElementById('btn-wallet').addEventListener('click', async () => {
        showError('Wallet login coming soon. Use Discord or Guest for now.');
    });

    // Guest login — skip auth, go straight to game
    document.getElementById('btn-guest').addEventListener('click', () => {
        console.log('Playing as guest (no backend features)');
        startGame();
    });
});


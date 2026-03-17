export class PuterIntegration {
    constructor() {
        this.puter = null;
        this.isAuthenticated = false;
        this.userData = null;
    }

    async initialize() {
        try {
            // Check if Puter is available
            if (typeof window.puter !== 'undefined') {
                this.puter = window.puter;
                console.log('Puter.js detected');
                
                // Try to authenticate
                await this.authenticate();
            } else {
                console.warn('Puter.js not available. Running in standalone mode.');
            }
        } catch (error) {
            console.error('Failed to initialize Puter integration:', error);
        }
    }

    async authenticate() {
        try {
            if (!this.puter) return false;
            
            // Check if already authenticated
            const user = await this.puter.auth.getUser();
            if (user) {
                this.isAuthenticated = true;
                this.userData = user;
                console.log('User authenticated:', user.username);
                return true;
            }
            
            return false;
        } catch (error) {
            console.error('Authentication failed:', error);
            return false;
        }
    }

    async saveGameData(key, data) {
        try {
            if (!this.puter || !this.isAuthenticated) {
                // Fallback to localStorage
                localStorage.setItem(`grudge_${key}`, JSON.stringify(data));
                return true;
            }
            
            await this.puter.kv.set(key, data);
            return true;
        } catch (error) {
            console.error('Failed to save game data:', error);
            return false;
        }
    }

    async loadGameData(key) {
        try {
            if (!this.puter || !this.isAuthenticated) {
                // Fallback to localStorage
                const data = localStorage.getItem(`grudge_${key}`);
                return data ? JSON.parse(data) : null;
            }
            
            return await this.puter.kv.get(key);
        } catch (error) {
            console.error('Failed to load game data:', error);
            return null;
        }
    }

    async uploadAsset(file) {
        try {
            if (!this.puter || !this.isAuthenticated) {
                console.warn('Cannot upload asset: Puter not available or not authenticated');
                return null;
            }
            
            const result = await this.puter.fs.upload(file);
            return result;
        } catch (error) {
            console.error('Failed to upload asset:', error);
            return null;
        }
    }

    isAvailable() {
        return this.puter !== null;
    }

    getUser() {
        return this.userData;
    }
}


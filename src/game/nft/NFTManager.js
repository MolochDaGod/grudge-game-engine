export class NFTManager {
    constructor(puterIntegration) {
        this.puterIntegration = puterIntegration;
        this.nfts = [];
        this.collections = new Map();
    }

    async initialize() {
        console.log('Initializing NFT Manager...');
        
        // Load NFT collections
        await this.loadCollections();
        
        // Load user's NFTs
        await this.loadUserNFTs();
    }

    async loadCollections() {
        // Mock NFT collections for demo
        this.collections.set('grudge-island-land', {
            name: 'Grudge Island Land',
            description: 'Unique land plots on Grudge Island',
            totalSupply: 1000,
            properties: ['size', 'location', 'resources']
        });
        
        this.collections.set('grudge-island-items', {
            name: 'Grudge Island Items',
            description: 'Collectible items and resources',
            totalSupply: 5000,
            properties: ['rarity', 'type', 'power']
        });
        
        console.log('NFT collections loaded');
    }

    async loadUserNFTs() {
        // Try to load from Puter storage
        if (this.puterIntegration && this.puterIntegration.isAvailable()) {
            const savedNFTs = await this.puterIntegration.loadGameData('user_nfts');
            if (savedNFTs) {
                this.nfts = savedNFTs;
                console.log(`Loaded ${this.nfts.length} NFTs`);
                return;
            }
        }
        
        // Create some demo NFTs
        this.nfts = [
            {
                id: 'nft-001',
                collection: 'grudge-island-land',
                name: 'Beach Plot #42',
                properties: {
                    size: 'medium',
                    location: 'beach',
                    resources: ['wood', 'stone']
                },
                image: null
            },
            {
                id: 'nft-002',
                collection: 'grudge-island-items',
                name: 'Golden Pickaxe',
                properties: {
                    rarity: 'legendary',
                    type: 'tool',
                    power: 95
                },
                image: null
            }
        ];
        
        console.log('Demo NFTs created');
    }

    async mintNFT(collectionId, properties) {
        const collection = this.collections.get(collectionId);
        if (!collection) {
            console.error('Collection not found:', collectionId);
            return null;
        }
        
        const nft = {
            id: `nft-${Date.now()}`,
            collection: collectionId,
            name: `${collection.name} #${this.nfts.length + 1}`,
            properties: properties,
            mintedAt: new Date().toISOString(),
            image: null
        };
        
        this.nfts.push(nft);
        await this.saveUserNFTs();
        
        console.log('NFT minted:', nft);
        return nft;
    }

    async saveUserNFTs() {
        if (this.puterIntegration && this.puterIntegration.isAvailable()) {
            await this.puterIntegration.saveGameData('user_nfts', this.nfts);
        }
    }

    getUserNFTs() {
        return this.nfts;
    }

    getNFTsByCollection(collectionId) {
        return this.nfts.filter(nft => nft.collection === collectionId);
    }

    getNFTById(id) {
        return this.nfts.find(nft => nft.id === id);
    }
}


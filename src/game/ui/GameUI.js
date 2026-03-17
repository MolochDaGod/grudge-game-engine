import * as GUI from '@babylonjs/gui';

export class GameUI {
    constructor(scene) {
        this.scene = scene;
        this.advancedTexture = null;
        this.scoreText = null;
        this.resourcesPanel = null;
    }

    create() {
        console.log('Creating game UI...');
        
        // Create full screen UI
        this.advancedTexture = GUI.AdvancedDynamicTexture.CreateFullscreenUI('UI', true, this.scene);
        
        // Create HUD
        this.createHUD();
        
        // Create resource panel
        this.createResourcePanel();
        
        // Create controls info
        this.createControlsInfo();
    }

    createHUD() {
        // Score display
        this.scoreText = new GUI.TextBlock('scoreText', 'Score: 0');
        this.scoreText.color = 'white';
        this.scoreText.fontSize = 24;
        this.scoreText.textHorizontalAlignment = GUI.Control.HORIZONTAL_ALIGNMENT_RIGHT;
        this.scoreText.textVerticalAlignment = GUI.Control.VERTICAL_ALIGNMENT_TOP;
        this.scoreText.top = '20px';
        this.scoreText.left = '-20px';
        this.scoreText.shadowColor = 'black';
        this.scoreText.shadowBlur = 4;
        this.scoreText.shadowOffsetX = 2;
        this.scoreText.shadowOffsetY = 2;
        
        this.advancedTexture.addControl(this.scoreText);
    }

    createResourcePanel() {
        // Create panel container
        const panel = new GUI.StackPanel('resourcePanel');
        panel.width = '200px';
        panel.horizontalAlignment = GUI.Control.HORIZONTAL_ALIGNMENT_LEFT;
        panel.verticalAlignment = GUI.Control.VERTICAL_ALIGNMENT_TOP;
        panel.top = '20px';
        panel.left = '20px';
        
        // Title
        const title = new GUI.TextBlock('resourceTitle', 'Resources');
        title.color = 'white';
        title.fontSize = 20;
        title.height = '30px';
        title.textHorizontalAlignment = GUI.Control.HORIZONTAL_ALIGNMENT_LEFT;
        panel.addControl(title);
        
        // Resource texts
        this.woodText = this.createResourceText('Wood: 0');
        this.stoneText = this.createResourceText('Stone: 0');
        this.goldText = this.createResourceText('Gold: 0');
        
        panel.addControl(this.woodText);
        panel.addControl(this.stoneText);
        panel.addControl(this.goldText);
        
        this.advancedTexture.addControl(panel);
        this.resourcesPanel = panel;
    }

    createResourceText(text) {
        const resourceText = new GUI.TextBlock('', text);
        resourceText.color = 'white';
        resourceText.fontSize = 16;
        resourceText.height = '25px';
        resourceText.textHorizontalAlignment = GUI.Control.HORIZONTAL_ALIGNMENT_LEFT;
        resourceText.shadowColor = 'black';
        resourceText.shadowBlur = 2;
        resourceText.shadowOffsetX = 1;
        resourceText.shadowOffsetY = 1;
        return resourceText;
    }

    createControlsInfo() {
        const controlsPanel = new GUI.StackPanel('controlsPanel');
        controlsPanel.width = '250px';
        controlsPanel.horizontalAlignment = GUI.Control.HORIZONTAL_ALIGNMENT_LEFT;
        controlsPanel.verticalAlignment = GUI.Control.VERTICAL_ALIGNMENT_BOTTOM;
        controlsPanel.top = '-20px';
        controlsPanel.left = '20px';
        
        const controls = [
            'Controls:',
            'WASD - Move',
            'Space - Jump',
            'E - Collect Resources',
            'Mouse - Look Around'
        ];
        
        controls.forEach(text => {
            const controlText = new GUI.TextBlock('', text);
            controlText.color = 'white';
            controlText.fontSize = 14;
            controlText.height = '20px';
            controlText.textHorizontalAlignment = GUI.Control.HORIZONTAL_ALIGNMENT_LEFT;
            controlText.shadowColor = 'black';
            controlText.shadowBlur = 2;
            controlsPanel.addControl(controlText);
        });
        
        this.advancedTexture.addControl(controlsPanel);
    }

    updateScore(score) {
        if (this.scoreText) {
            this.scoreText.text = `Score: ${score}`;
        }
    }

    updateResources(resources) {
        if (this.woodText) {
            this.woodText.text = `Wood: ${resources.wood || 0}`;
        }
        if (this.stoneText) {
            this.stoneText.text = `Stone: ${resources.stone || 0}`;
        }
        if (this.goldText) {
            this.goldText.text = `Gold: ${resources.gold || 0}`;
        }
    }

    showMessage(message, duration = 3000) {
        const messageText = new GUI.TextBlock('message', message);
        messageText.color = 'yellow';
        messageText.fontSize = 28;
        messageText.textHorizontalAlignment = GUI.Control.HORIZONTAL_ALIGNMENT_CENTER;
        messageText.textVerticalAlignment = GUI.Control.VERTICAL_ALIGNMENT_CENTER;
        messageText.shadowColor = 'black';
        messageText.shadowBlur = 4;
        
        this.advancedTexture.addControl(messageText);
        
        setTimeout(() => {
            this.advancedTexture.removeControl(messageText);
        }, duration);
    }

    dispose() {
        if (this.advancedTexture) {
            this.advancedTexture.dispose();
        }
    }
}


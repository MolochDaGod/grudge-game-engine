import * as BABYLON from '@babylonjs/core';

export class Player {
    constructor(scene, physicsSystem, inputManager) {
        this.scene = scene;
        this.physicsSystem = physicsSystem;
        this.inputManager = inputManager;
        this.mesh = null;
        this.speed = 0.5;
        this.jumpForce = 10;
        this.isGrounded = true;
    }

    async create() {
        console.log('Creating player...');
        
        // Create player mesh (simple capsule for now)
        this.mesh = BABYLON.MeshBuilder.CreateCapsule('player', {
            height: 2,
            radius: 0.5
        }, this.scene);
        
        this.mesh.position.y = 5;
        
        // Create player material
        const playerMaterial = new BABYLON.StandardMaterial('playerMat', this.scene);
        playerMaterial.diffuseColor = new BABYLON.Color3(0.8, 0.2, 0.2);
        playerMaterial.emissiveColor = new BABYLON.Color3(0.2, 0, 0);
        this.mesh.material = playerMaterial;
        
        // Add physics
        this.physicsSystem.createPhysicsImpostor(this.mesh, 'box', {
            mass: 1,
            restitution: 0.1,
            friction: 0.8
        });
        
        // Prevent rotation
        if (this.mesh.physicsImpostor) {
            this.mesh.physicsImpostor.physicsBody.fixedRotation = true;
            this.mesh.physicsImpostor.physicsBody.updateMassProperties();
        }
    }

    update() {
        if (!this.mesh) return;
        
        const movement = new BABYLON.Vector3(0, 0, 0);
        
        // WASD movement
        if (this.inputManager.isKeyPressed('KeyW')) {
            movement.z += this.speed;
        }
        if (this.inputManager.isKeyPressed('KeyS')) {
            movement.z -= this.speed;
        }
        if (this.inputManager.isKeyPressed('KeyA')) {
            movement.x -= this.speed;
        }
        if (this.inputManager.isKeyPressed('KeyD')) {
            movement.x += this.speed;
        }
        
        // Apply movement
        if (movement.length() > 0 && this.mesh.physicsImpostor) {
            const currentVelocity = this.mesh.physicsImpostor.getLinearVelocity();
            this.mesh.physicsImpostor.setLinearVelocity(new BABYLON.Vector3(
                movement.x,
                currentVelocity.y,
                movement.z
            ));
        }
        
        // Jump
        if (this.inputManager.isKeyPressed('Space') && this.isGrounded) {
            this.jump();
        }
        
        // Check if grounded
        this.checkGrounded();
    }

    jump() {
        if (this.mesh.physicsImpostor) {
            this.physicsSystem.applyImpulse(
                this.mesh,
                new BABYLON.Vector3(0, this.jumpForce, 0),
                this.mesh.getAbsolutePosition()
            );
            this.isGrounded = false;
        }
    }

    checkGrounded() {
        // Simple ground check based on Y position
        if (this.mesh.position.y <= 1.5) {
            this.isGrounded = true;
        } else {
            this.isGrounded = false;
        }
    }

    getPosition() {
        return this.mesh ? this.mesh.position : new BABYLON.Vector3(0, 0, 0);
    }

    setPosition(position) {
        if (this.mesh) {
            this.mesh.position = position;
        }
    }
}


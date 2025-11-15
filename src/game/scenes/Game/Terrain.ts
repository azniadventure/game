import { Scene } from "phaser";
import { getDPR } from "~/utils";

export class Terrain {
  private scene: Scene;
  private graphics: Phaser.GameObjects.Graphics;

  constructor(scene: Scene, worldWidth: number, worldHeight: number) {
    this.scene = scene;
    this.graphics = scene.add.graphics();
    this.graphics.setDepth(-1);

    this.generateTerrain(worldWidth, worldHeight);
  }

  private generateTerrain(worldWidth: number, worldHeight: number) {
    const dpr = getDPR();
    const tileWidth = 64 * dpr;
    const tileHeight = 48 * dpr;
    const baseGreens = [
      0x2d5016, 0x3a5f1b, 0x476d20, 0x547c24,
      0x3d6b1f, 0x4a7a23, 0x365919, 0x425e1d,
    ];
    const darkAccents = [0x1a3810, 0x234012, 0x2a4815];
    const lightAccents = [0x5a8a2a, 0x679430, 0x548125];

    for (let x = 0; x < worldWidth; x += tileWidth) {
      for (let y = 0; y < worldHeight; y += tileHeight) {
        const noise = Math.sin(x * 0.0008) * Math.cos(y * 0.0008) +
                      Math.sin(x * 0.0015) * Math.cos(y * 0.0012) * 0.5;

        let color;
        if (noise < -0.5) {
          color = darkAccents[Math.floor(Math.abs(noise * 10)) % darkAccents.length];
        } else if (noise > 0.5) {
          color = lightAccents[Math.floor(noise * 10) % lightAccents.length];
        } else {
          const index = Math.floor((noise + 1) * 4);
          color = baseGreens[index % baseGreens.length];
        }

        this.graphics.fillStyle(color, 1);
        this.graphics.fillRect(x, y, tileWidth, tileHeight);
      }
    }
  }

  handleResize(worldWidth: number, worldHeight: number) {
    this.graphics.clear();
    this.generateTerrain(worldWidth, worldHeight);
  }

  destroy() {
    this.graphics.destroy();
  }
}

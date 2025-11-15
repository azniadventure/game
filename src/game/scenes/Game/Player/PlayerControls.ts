import { Scene } from "phaser";
import { isMobileDevice } from "~/utils";

export class PlayerControls {
  private scene: Scene;
  private smashButton: Phaser.GameObjects.Image;
  private smashButtonCircle: Phaser.GameObjects.Graphics;
  private smashButtonKeyText?: Phaser.GameObjects.Text;
  private buttonX: number;
  private buttonY: number;
  private circleRadius: number;
  private isMobile: boolean;

  constructor(scene: Scene, width: number, height: number) {
    this.scene = scene;
    this.isMobile = isMobileDevice();

    this.buttonX = width - 150;
    this.buttonY = height - 150;
    this.circleRadius = 80;

    this.smashButton = this.scene.add
      .image(this.buttonX, this.buttonY, "fist")
      .setVisible(true)
      .setInteractive()
      .setScrollFactor(0)
      .setDepth(10001)
      .setScale(0.3);

    this.smashButtonCircle = this.scene.add
      .graphics()
      .setDepth(10000)
      .setVisible(true)
      .setScrollFactor(0);
    this.drawSmashButtonCircle(0xffffff);

    if (!this.isMobile) {
      this.smashButtonKeyText = this.scene.add
        .text(this.buttonX, this.buttonY - 100, "R", {
          fontSize: "32px",
          color: "#ffffff",
          fontStyle: "bold",
          stroke: "#000000",
          strokeThickness: 4,
        })
        .setOrigin(0.5)
        .setScrollFactor(0)
        .setDepth(10002);
    }
  }

  onSmashButtonPress(callback: () => void) {
    this.smashButton.on("pointerdown", callback);
  }

  getSmashButtonBounds(): Phaser.Geom.Rectangle {
    return this.smashButton.getBounds();
  }

  drawSmashButtonCircle(color: number) {
    this.smashButtonCircle.clear();
    this.smashButtonCircle.fillStyle(color, 0.7);
    this.smashButtonCircle.fillCircle(
      this.buttonX,
      this.buttonY,
      this.circleRadius
    );
  }

  handleResize(width: number, height: number) {
    this.buttonX = width - 150;
    this.buttonY = height - 150;
    this.circleRadius = 80;

    this.smashButton.setPosition(this.buttonX, this.buttonY);
    this.drawSmashButtonCircle(0xffffff);

    if (this.smashButtonKeyText) {
      this.smashButtonKeyText.setPosition(this.buttonX, this.buttonY - 100);
    }
  }
}

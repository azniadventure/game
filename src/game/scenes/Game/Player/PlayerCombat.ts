import { Physics, Scene } from "phaser";
import { scaleToDPR } from "~/utils";

export class PlayerCombat {
  private scene: Scene;
  private sprite: Physics.Arcade.Sprite;
  private fist: Phaser.GameObjects.Image;
  private smashInProgress: boolean = false;

  constructor(scene: Scene, sprite: Physics.Arcade.Sprite) {
    this.scene = scene;
    this.sprite = sprite;

    this.fist = this.scene.add
      .image(0, 0, "fist")
      .setVisible(false)
      .setFlipX(true)
      .setScale(0.6);

    this.scene.sound.add("smash");
  }

  smash(direction: string, onComplete: () => void) {
    if (this.smashInProgress) {
      return;
    }

    this.scene.sound.play("smash", { volume: 0.5 });
    this.smashInProgress = true;

    let xStart = 0;
    let yStart = 0;
    let yEnd = 0;
    let angle = 0;
    let xSmash = 0;
    let ySmash = 0;
    let flipX = direction === "right";
    let flipY = direction === "front";

    switch (direction) {
      case "left":
        xStart = scaleToDPR(-70);
        yStart = scaleToDPR(-70);
        yEnd = scaleToDPR(-10);
        xSmash = scaleToDPR(-70);
        ySmash = scaleToDPR(20);
        angle = -90;
        break;
      case "right":
        xStart = scaleToDPR(70);
        yStart = scaleToDPR(-70);
        yEnd = scaleToDPR(-10);
        xSmash = scaleToDPR(70);
        ySmash = scaleToDPR(20);
        angle = 90;
        break;
      case "back":
        xStart = 0;
        yStart = scaleToDPR(-20);
        yEnd = scaleToDPR(-90);
        xSmash = 0;
        ySmash = scaleToDPR(-50);
        angle = 0;
        break;
      case "front":
        xStart = 0;
        yStart = scaleToDPR(-20);
        yEnd = scaleToDPR(40);
        xSmash = 0;
        ySmash = scaleToDPR(60);
        angle = 0;
    }

    this.fist
      .setPosition(this.sprite.x + xStart, this.sprite.y + yStart)
      .setRotation(0)
      .setVisible(true)
      .setFlipX(flipX)
      .setFlipY(flipY);

    this.scene.tweens.add({
      targets: this.fist,
      y: this.sprite.y + yEnd,
      angle: angle,
      duration: 200,
      ease: "Power2",
      onComplete: () => {
        this.createCrack(xSmash, ySmash);
        this.fist.setVisible(false);
        this.smashInProgress = false;
        onComplete();
      },
    });
  }

  private createCrack(xOffset: number, yOffset: number) {
    const crack = this.scene.add
      .image(this.sprite.x + xOffset, this.sprite.y + yOffset, "crack")
      .setAlpha(1)
      .setScale(2)
      .setDepth(1);

    this.scene.tweens.add({
      targets: crack,
      alpha: 0,
      duration: 1200,
      ease: "Cubic.easeIn",
      onComplete: () => {
        crack.destroy();
      },
    });
  }

  isSmashing(): boolean {
    return this.smashInProgress;
  }
}

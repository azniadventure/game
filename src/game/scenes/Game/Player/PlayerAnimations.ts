import { Physics, Scene } from "phaser";

export class PlayerAnimations {
  private sprite: Physics.Arcade.Sprite;
  private scene: Scene;

  constructor(scene: Scene, sprite: Physics.Arcade.Sprite) {
    this.scene = scene;
    this.sprite = sprite;
    this.createAnimations();
  }

  private createAnimations() {
    this.scene.anims.create({
      key: "idle",
      frames: this.scene.anims.generateFrameNumbers("player", {
        start: 0,
        end: 2,
        first: 0,
      }),
      frameRate: 1,
      repeat: -1,
    });

    this.scene.anims.create({
      key: "moveFront",
      frames: this.scene.anims.generateFrameNumbers("player", {
        start: 3,
        end: 5,
        first: 3,
      }),
      frameRate: 10,
      repeat: -1,
    });

    this.scene.anims.create({
      key: "moveRight",
      frames: this.scene.anims.generateFrameNumbers("player", {
        start: 6,
        end: 8,
        first: 6,
      }),
      frameRate: 10,
      repeat: -1,
    });

    this.scene.anims.create({
      key: "moveBack",
      frames: this.scene.anims.generateFrameNumbers("player", {
        start: 9,
        end: 11,
        first: 9,
      }),
      frameRate: 10,
      repeat: -1,
    });
  }

  play(direction: string, moving: boolean) {
    if (moving) {
      switch (direction) {
        case "left":
          this.sprite.setFlipX(true);
          this.sprite.anims.play("moveRight", true);
          break;
        case "right":
          this.sprite.setFlipX(false);
          this.sprite.anims.play("moveRight", true);
          break;
        case "back":
          this.sprite.anims.play("moveBack", true);
          break;
        case "front":
        default:
          this.sprite.anims.play("moveFront", true);
          break;
      }
    } else {
      this.sprite.anims.stop();
    }
  }
}

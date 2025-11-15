import { Scene } from "phaser";

const BAR_WIDTH = 468;
const BAR_HEIGHT = 32;

export class Preloader extends Scene {
  constructor() {
    super("Preloader");
  }

  init() {
    this.add
      .rectangle(
        this.scale.width / 2,
        this.scale.height / 2 - BAR_HEIGHT / 2,
        BAR_WIDTH,
        BAR_HEIGHT,
        0xffffff,
        0.2
      )
      .setStrokeStyle(1, 0xffffff);

    const bar = this.add.rectangle(
      this.scale.width / 2 - BAR_WIDTH / 2,
      this.scale.height / 2 - BAR_HEIGHT / 2,
      1,
      BAR_HEIGHT,
      0xffffff
    );

    this.add.text(
      this.scale.width / 2 - 30,
      this.scale.height / 2 - BAR_HEIGHT / 2 - 50,
      "Loading..."
    );

    this.load.on("progress", (progress: number) => {
      bar.width = BAR_WIDTH * progress + 1;
    });
  }

  preload() {
    this.load.setPath("assets/img");
    this.load.image("fist", "fist.png");
    this.load.image("crack", "crack.png");
    this.load.image("coin", "coin.png");
    this.load.image("barrel", "barrel.png");
    this.load.spritesheet("player", "player.png", {
      frameWidth: 128,
      frameHeight: 128,
    });

    this.load.setPath("assets/sound");
    this.load.audio("smash", "smash.mp3");
  }

  create() {
    this.time.delayedCall(1, () => {
      this.scene.start("Game");
    });
  }
}

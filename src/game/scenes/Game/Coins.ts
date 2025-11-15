import { Physics, Scene } from "phaser";
import { EventBus } from "../../EventBus";
import { getDPR, scaleToDPR } from "~/utils";

export class Coins {
  private scene: Scene;
  private coins: Physics.Arcade.Group;
  private spawnTimer?: Phaser.Time.TimerEvent;
  private readonly MAX_COINS = 20;

  constructor(scene: Scene, worldWidth: number, worldHeight: number) {
    this.scene = scene;

    this.coins = this.scene.physics.add.group({
      classType: Phaser.Physics.Arcade.Image,
      runChildUpdate: false,
    });

    this.startSpawning(worldWidth, worldHeight);
  }

  private startSpawning(worldWidth: number, worldHeight: number) {
    this.spawnTimer = this.scene.time.addEvent({
      delay: 1500,
      callback: () => {
        if (this.coins.getLength() < this.MAX_COINS) {
          this.spawnCoin(worldWidth, worldHeight);
        }
      },
      loop: true,
    });

    for (let i = 0; i < 10; i++) {
      this.spawnCoin(worldWidth, worldHeight);
    }
  }

  private spawnCoin(worldWidth: number, worldHeight: number) {
    const dpr = getDPR();
    const marginX = Math.min(scaleToDPR(80), worldWidth * 0.15);
    const marginY = Math.min(scaleToDPR(80), worldHeight * 0.15);

    const x = Phaser.Math.Between(marginX, worldWidth - marginX);
    const y = Phaser.Math.Between(marginY, worldHeight - marginY);

    const shadowOffsetX = 6 * dpr;
    const shadowOffsetY = 15 * dpr;
    const shadowGroundY = y + shadowOffsetY;

    const shadow = this.scene.add.ellipse(
      x + shadowOffsetX,
      shadowGroundY,
      28 * dpr,
      11 * dpr,
      0x000000,
      0.3
    );
    shadow.setDepth(4);
    shadow.setAlpha(0);

    const coin = this.coins.create(x, y, "coin") as Physics.Arcade.Image;
    coin.setScale(dpr * 0.8);
    coin.setDepth(5);
    coin.setData("shadow", shadow);
    coin.setData("shadowGroundY", shadowGroundY);
    coin.setAlpha(0);

    this.scene.tweens.add({
      targets: [coin, shadow],
      alpha: 1,
      duration: 500,
      ease: "Cubic.easeOut",
    });

    this.scene.tweens.add({
      targets: coin,
      y: y - 10,
      duration: 800,
      yoyo: true,
      repeat: -1,
      ease: "Sine.easeInOut",
      onUpdate: () => {
        const distance = Math.abs(coin.y - shadowGroundY);
        const scale = Math.max(0.5, 1 - distance / 100);

        shadow.x = coin.x + shadowOffsetX;
        shadow.scaleX = scale;
        shadow.scaleY = scale;
      },
    });

    this.scene.tweens.add({
      targets: coin,
      angle: 360,
      duration: 3000,
      repeat: -1,
      ease: "Linear",
    });
  }

  update() {
    this.coins.children.entries.forEach((coinObj) => {
      const coin = coinObj as Physics.Arcade.Image;
      coin.setDepth(coin.y);

      const shadow = coin.getData("shadow");
      if (shadow) {
        shadow.setDepth(coin.y - 1);
      }
    });
  }

  setupCollision(player: Physics.Arcade.Sprite) {
    this.scene.physics.add.overlap(
      player,
      this.coins,
      (playerObj, coinObj) => {
        const coin = coinObj as Physics.Arcade.Image;
        this.collectCoin(coin);
      }
    );
  }

  private collectCoin(coin: Physics.Arcade.Image) {
    const shadow = coin.getData("shadow");

    if (coin.body) {
      coin.body.enable = false;
    }

    this.scene.tweens.add({
      targets: coin,
      y: coin.y - scaleToDPR(80),
      alpha: 0,
      duration: 400,
      ease: "Cubic.easeOut",
      onComplete: () => {
        coin.destroy();
        if (shadow) {
          shadow.destroy();
        }
        EventBus.emit("coin-collected");
      },
    });

    if (shadow) {
      this.scene.tweens.add({
        targets: shadow,
        alpha: 0,
        duration: 300,
        ease: "Cubic.easeOut",
      });
    }
  }

  destroy() {
    if (this.spawnTimer) {
      this.spawnTimer.destroy();
    }
    this.coins.clear(true, true);
  }

  handleResize(worldWidth: number, worldHeight: number) {
    this.coins.children.entries.forEach((coin) => {
      const c = coin as Physics.Arcade.Image;
      const marginX = Math.min(scaleToDPR(80), worldWidth * 0.15);
      const marginY = Math.min(scaleToDPR(80), worldHeight * 0.15);

      if (c.x > worldWidth - marginX) c.x = worldWidth - marginX;
      if (c.y > worldHeight - marginY) c.y = worldHeight - marginY;
      if (c.x < marginX) c.x = marginX;
      if (c.y < marginY) c.y = marginY;

      const shadow = c.getData("shadow");
      if (shadow) {
        const dpr = getDPR();
        const shadowOffsetX = 6 * dpr;
        shadow.x = c.x + shadowOffsetX;
        c.setData("shadowGroundY", c.y + 15 * dpr);
      }
    });
  }
}

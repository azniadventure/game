import { Physics, Scene } from "phaser";
import { EventBus } from "../../EventBus";
import { getDPR, scaleToDPR } from "~/utils";
import { Player } from "./Player";

export class Barrels {
  private scene: Scene;
  private barrels: Physics.Arcade.Group;
  private spawnTimer?: Phaser.Time.TimerEvent;
  private readonly MAX_BARRELS = 20;
  private player: Player;

  constructor(scene: Scene, worldWidth: number, worldHeight: number, player: Player) {
    this.scene = scene;
    this.player = player;

    this.barrels = this.scene.physics.add.group({
      classType: Phaser.Physics.Arcade.Image,
      runChildUpdate: false,
    });

    this.startSpawning(worldWidth, worldHeight);
  }

  private startSpawning(worldWidth: number, worldHeight: number) {
    this.spawnTimer = this.scene.time.addEvent({
      delay: 2000,
      callback: () => {
        if (this.barrels.getLength() < this.MAX_BARRELS) {
          this.spawnBarrel(worldWidth, worldHeight);
        }
      },
      loop: true,
    });

    for (let i = 0; i < 8; i++) {
      this.spawnBarrel(worldWidth, worldHeight);
    }
  }

  private spawnBarrel(worldWidth: number, worldHeight: number) {
    const dpr = getDPR();
    const marginX = Math.min(scaleToDPR(100), worldWidth * 0.15);
    const marginY = Math.min(scaleToDPR(100), worldHeight * 0.15);

    const x = Phaser.Math.Between(marginX, worldWidth - marginX);
    const y = Phaser.Math.Between(marginY, worldHeight - marginY);

    const shadowOffsetX = 10 * dpr;
    const shadowOffsetY = 15 * dpr;

    const shadow = this.scene.add.ellipse(
      x + shadowOffsetX,
      y + shadowOffsetY,
      45 * dpr,
      18 * dpr,
      0x000000,
      0.5
    );
    shadow.setDepth(4);
    shadow.setAlpha(0);

    const barrel = this.barrels.create(x, y, "barrel") as Physics.Arcade.Image;
    barrel.setScale(dpr * 0.7);
    barrel.setDepth(5);
    barrel.setData("shadow", shadow);
    if (barrel.body) {
      barrel.body.immovable = true;
    }
    barrel.setAlpha(0);

    this.scene.tweens.add({
      targets: [barrel, shadow],
      alpha: 1,
      duration: 500,
      ease: "Cubic.easeOut",
    });
  }

  update() {
    this.barrels.children.entries.forEach((barrelObj) => {
      const barrel = barrelObj as Physics.Arcade.Image;
      barrel.setDepth(barrel.y);

      const shadow = barrel.getData("shadow");
      if (shadow) {
        shadow.setDepth(barrel.y - 1);
      }

      if (this.player.isSmashing()) {
        const distance = Phaser.Math.Distance.Between(
          this.player.sprite.x,
          this.player.sprite.y,
          barrel.x,
          barrel.y
        );

        if (distance < scaleToDPR(80)) {
          this.smashBarrel(barrel);
        }
      }
    });
  }

  private smashBarrel(barrel: Physics.Arcade.Image) {
    const shadow = barrel.getData("shadow");

    if (barrel.body) {
      barrel.body.enable = false;
    }

    const dpr = getDPR();
    const barrelColors = [0x654321, 0x8B4513, 0x704214, 0x5C3317];

    for (let i = 0; i < 9; i++) {
      const isPlank = i < 7;
      const piece = isPlank
        ? this.scene.add.rectangle(
            barrel.x,
            barrel.y,
            (12 + Math.random() * 8) * dpr,
            (4 + Math.random() * 3) * dpr,
            barrelColors[Math.floor(Math.random() * barrelColors.length)]
          )
        : this.scene.add.circle(
            barrel.x,
            barrel.y,
            (3 + Math.random() * 2) * dpr,
            barrelColors[Math.floor(Math.random() * barrelColors.length)]
          );

      piece.setDepth(barrel.y + 10);
      piece.setAlpha(1);
      if (isPlank) {
        piece.setRotation(Math.random() * Math.PI * 2);
        (piece as Phaser.GameObjects.Rectangle).setStrokeStyle(2 * dpr, 0x000000, 0.6);
      }

      const angle = Math.random() * Math.PI * 2;
      const speed = 60 + Math.random() * 100;
      const distance = speed * dpr;
      const targetX = barrel.x + Math.cos(angle) * distance;
      const targetY = barrel.y + Math.sin(angle) * distance;

      this.scene.tweens.add({
        targets: piece,
        x: targetX,
        y: targetY,
        rotation: isPlank ? piece.rotation + (Math.random() - 0.5) * Math.PI * 4 : 0,
        alpha: 0,
        duration: 400 + Math.random() * 200,
        ease: "Quad.easeOut",
        onComplete: () => {
          piece.destroy();
        },
      });
    }

    barrel.setAlpha(0);
    barrel.destroy();

    if (shadow) {
      this.scene.tweens.add({
        targets: shadow,
        alpha: 0,
        duration: 300,
        onComplete: () => {
          shadow.destroy();
        },
      });
    }

    EventBus.emit("barrel-smashed");
  }

  destroy() {
    if (this.spawnTimer) {
      this.spawnTimer.destroy();
    }
    this.barrels.clear(true, true);
  }

  handleResize(worldWidth: number, worldHeight: number) {
    this.barrels.children.entries.forEach((barrel) => {
      const b = barrel as Physics.Arcade.Image;
      const marginX = Math.min(scaleToDPR(100), worldWidth * 0.15);
      const marginY = Math.min(scaleToDPR(100), worldHeight * 0.15);

      if (b.x > worldWidth - marginX) b.x = worldWidth - marginX;
      if (b.y > worldHeight - marginY) b.y = worldHeight - marginY;
      if (b.x < marginX) b.x = marginX;
      if (b.y < marginY) b.y = marginY;

      const shadow = b.getData("shadow");
      if (shadow) {
        const dpr = getDPR();
        shadow.x = b.x + 10 * dpr;
        shadow.y = b.y + 15 * dpr;
      }
    });
  }
}

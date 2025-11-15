import { Scene } from "phaser";
import { debugLog, getDPR, getScaledDimensions } from "~/utils";
import { EventBus } from "../../EventBus";
import { Player } from "./Player";
import { Coins } from "./Coins";
import { Barrels } from "./Barrels";
import { Terrain } from "./Terrain";

export class Game extends Scene {
  player: Player;
  coins: Coins;
  barrels: Barrels;
  terrain: Terrain;

  constructor() {
    super("Game");
  }

  create() {
    this.input.addPointer(1);

    const { width, height } = getScaledDimensions();
    const worldWidth = width * 2.5;
    const worldHeight = height * 2.5;

    this.terrain = new Terrain(this, worldWidth, worldHeight);

    this.physics.world.setBounds(0, 0, worldWidth, worldHeight);

    this.player = new Player(this, worldWidth, worldHeight);

    this.cameras.main.setBounds(0, 0, worldWidth, worldHeight);
    this.cameras.main.startFollow(this.player.sprite, true, 0.08, 0.08);

    this.coins = new Coins(this, worldWidth, worldHeight);
    this.coins.setupCollision(this.player.sprite);

    this.barrels = new Barrels(this, worldWidth, worldHeight, this.player);
    this.physics.add.collider(this.player.sprite, this.barrels["barrels"]);

    EventBus.emit("current-scene-ready", this);

    debugLog("Game scene created");
    debugLog(`DPR: ${getDPR()}`);
    debugLog(`Canvas: ${this.game.canvas.width}x${this.game.canvas.height}`);
    debugLog(`Screen: ${window.innerWidth}x${window.innerHeight}`);
    debugLog(`Scale: ${this.scale.width}x${this.scale.height}`);

    const handleResize = () => {
      const dpr = getDPR();
      const { width: w, height: h } = getScaledDimensions();
      const worldWidth = w * 2.5;
      const worldHeight = h * 2.5;

      this.scale.resize(w, h);
      this.scale.setZoom(1 / dpr);

      this.cameras.main.setViewport(0, 0, w, h);
      this.cameras.main.setBounds(0, 0, worldWidth, worldHeight);

      if (this.physics.world) {
        this.physics.world.setBounds(0, 0, worldWidth, worldHeight);
      }

      this.terrain.handleResize(worldWidth, worldHeight);
      this.player.handleResize(w, h);
      this.coins.handleResize(worldWidth, worldHeight);
      this.barrels.handleResize(worldWidth, worldHeight);

      debugLog(`Resized: ${w}x${h}, world: ${worldWidth}x${worldHeight}, zoom: ${1 / dpr}`);
    };

    window.addEventListener("resize", () => {
      handleResize();
    });

    document.addEventListener("fullscreenchange", () => {
      if (document.fullscreenElement) {
        debugLog("Entered fullscreen");
        setTimeout(() => handleResize(), 600);
      } else {
        debugLog("Exited fullscreen");
        setTimeout(() => handleResize(), 100);
      }
    });

    window.addEventListener("orientationchange", () => {
      debugLog("Orientation changed");
      setTimeout(() => handleResize(), 300);
    });
  }

  update() {
    this.player.update();
    this.coins.update();
    this.barrels.update();
  }
}

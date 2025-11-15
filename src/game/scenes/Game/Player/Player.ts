import { Physics, Scene } from "phaser";
import { PlayerMovement } from "./PlayerMovement";
import { PlayerInput } from "./PlayerInput";
import { PlayerAnimations } from "./PlayerAnimations";
import { PlayerCombat } from "./PlayerCombat";
import { PlayerControls } from "./PlayerControls";
import { getDPR } from "~/utils";

export class Player {
  sprite: Physics.Arcade.Sprite;
  private scene: Scene;
  private movement: PlayerMovement;
  private input: PlayerInput;
  private animations: PlayerAnimations;
  private combat: PlayerCombat;
  private controls: PlayerControls;
  private lastDirection: string = "front";
  private shadow: Phaser.GameObjects.Ellipse;

  constructor(scene: Scene, worldWidth?: number, worldHeight?: number) {
    this.scene = scene;

    const dpr = getDPR();
    const centerX = worldWidth ? worldWidth / 2 : this.scene.scale.width / 2;
    const centerY = worldHeight ? worldHeight / 2 : this.scene.scale.height / 2;

    const shadowOffsetY = dpr < 2.5 ? 23 : 19;
    const shadowWidth = dpr < 2.5 ? 40 * dpr : 30 * dpr;
    const shadowHeight = dpr < 2.5 ? 15 * dpr : 12 * dpr;

    this.shadow = scene.add.ellipse(
      centerX + 8 * dpr,
      centerY + shadowOffsetY * dpr,
      shadowWidth,
      shadowHeight,
      0x000000,
      0.4
    );
    this.shadow.setDepth(0);

    this.sprite = scene.physics.add.sprite(
      centerX,
      centerY,
      "player"
    );
    this.sprite.setCollideWorldBounds(true);

    const bodyWidth = 20 * dpr;
    const bodyHeight = 18 * dpr;
    const offsetGap = dpr < 2.5 ? 16 * dpr : 10 * dpr;
    if (this.sprite.body) {
      this.sprite.body.setSize(bodyWidth, bodyHeight);
      this.sprite.body.setOffset(
        (this.sprite.width - bodyWidth) / 2,
        this.sprite.height - bodyHeight - offsetGap
      );
    }

    this.controls = new PlayerControls(
      scene,
      this.scene.scale.width,
      this.scene.scale.height
    );

    this.input = new PlayerInput(scene, this.controls.getSmashButtonBounds());
    this.movement = new PlayerMovement(this.sprite);
    this.animations = new PlayerAnimations(scene, this.sprite);
    this.combat = new PlayerCombat(scene, this.sprite);

    this.controls.onSmashButtonPress(() => {
      this.executeSmash();
    });
  }

  update() {
    const inputState = this.input.getState();

    this.movement.update({
      x: inputState.x,
      y: inputState.y,
      moving: inputState.moving,
    });

    const velocityMagnitude = Math.sqrt(inputState.x ** 2 + inputState.y ** 2);
    if (inputState.moving && velocityMagnitude > 50) {
      this.lastDirection = inputState.direction;
    }

    this.animations.play(this.lastDirection, inputState.moving);

    if (inputState.smashPressed) {
      this.executeSmash();
    }

    const dpr = getDPR();
    const shadowOffsetY = dpr < 2.5 ? 23 : 19;
    this.shadow.x = this.sprite.x + 8 * dpr;
    this.shadow.y = this.sprite.y + shadowOffsetY * dpr;

    this.sprite.setDepth(this.sprite.y);
    this.shadow.setDepth(this.sprite.y - 1);
  }

  private executeSmash() {
    this.controls.drawSmashButtonCircle(0xdddddd);
    this.combat.smash(this.lastDirection, () => {
      this.controls.drawSmashButtonCircle(0xffffff);
    });
  }

  handleResize(width: number, height: number) {
    this.controls.handleResize(width, height);
  }

  getLastDirection(): string {
    return this.lastDirection;
  }

  isSmashing(): boolean {
    return this.combat.isSmashing();
  }
}

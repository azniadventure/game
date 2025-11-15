import { GameObjects, Scene } from "phaser";
import { scaleToDPR } from "~/utils";

const PLAYER_MAX_SPEED = 300;

export class Joystick {
  private scene: Scene;
  private joystickCircle: GameObjects.Graphics;
  private joystickHandle: GameObjects.Graphics;
  private joystickRadius: number;
  private handleRadius: number;
  public velocity = { x: 0, y: 0 };
  private baseX = 0;
  private baseY = 0;
  private active: boolean = false;
  private blindSpot: Phaser.Geom.Rectangle;
  private joystickPointerId?: number;

  constructor(scene: Scene, blindSpot: Phaser.Geom.Rectangle) {
    this.scene = scene;
    this.blindSpot = blindSpot;

    this.joystickRadius = scaleToDPR(50);
    this.handleRadius = scaleToDPR(20);

    this.joystickCircle = scene.add.graphics();
    this.joystickHandle = scene.add.graphics();

    this.joystickCircle.setVisible(false);
    this.joystickHandle.setVisible(false);
    this.joystickCircle.setScrollFactor(0);
    this.joystickHandle.setScrollFactor(0);
    this.joystickCircle.setDepth(10003);
    this.joystickHandle.setDepth(10004);

    this.scene.input.on("pointerdown", this.onPointerDown, this);
    this.scene.input.on("pointerup", this.onPointerUp, this);
    this.scene.input.on("pointermove", this.onPointerMove, this);
  }

  private onPointerDown(pointer: Phaser.Input.Pointer) {
    if (
      this.active ||
      !pointer.isDown ||
      this.blindSpot.contains(pointer.x, pointer.y)
    ) {
      return;
    }

    this.active = true;
    this.joystickPointerId = pointer.id;

    // Set the base position of the joystick to the initial touch
    this.baseX = pointer.x;
    this.baseY = pointer.y;

    // Show and draw the joystick circle at the touch position
    this.joystickCircle.setVisible(true);
    this.joystickHandle.setVisible(true);
    this.joystickCircle.clear();
    this.joystickCircle.fillStyle(0xffffff, 0.2);
    this.joystickCircle.fillCircle(this.baseX, this.baseY, this.joystickRadius);

    // Position the joystick handle initially at the center of the joystick circle
    this.joystickHandle.clear();
    this.joystickHandle.fillStyle(0xeeeeee, 0.8);
    this.joystickHandle.fillCircle(this.baseX, this.baseY, this.handleRadius);
  }

  private onPointerUp(pointer: Phaser.Input.Pointer) {
    if (pointer.id !== this.joystickPointerId) {
      return;
    }

    this.active = false;
    this.joystickPointerId = undefined;
    // Hide joystick when touch ends
    this.velocity.x = 0;
    this.velocity.y = 0;
    this.joystickCircle.clear();
    this.joystickHandle.clear();
    this.joystickCircle.setVisible(false);
    this.joystickHandle.setVisible(false);
  }

  private onPointerMove(pointer: Phaser.Input.Pointer) {
    if (!pointer.isDown || pointer.id !== this.joystickPointerId) {
      return;
    }

    // Calculate the distance from the base position to the current pointer position
    const dx = pointer.x - this.baseX;
    const dy = pointer.y - this.baseY;
    const distance = Math.sqrt(dx * dx + dy * dy);

    let limitedX = dx;
    let limitedY = dy;

    // Constrain the joystick handle within the joystick radius
    if (distance > this.joystickRadius) {
      const angle = Math.atan2(dy, dx);
      limitedX = Math.cos(angle) * this.joystickRadius;
      limitedY = Math.sin(angle) * this.joystickRadius;
    }

    // Draw the joystick handle at the constrained position
    this.joystickHandle.clear();
    this.joystickHandle.fillStyle(0xeeeeee, 0.8);
    this.joystickHandle.fillCircle(
      this.baseX + limitedX,
      this.baseY + limitedY,
      this.handleRadius
    );

    // Scale velocity directly with PLAYER_MAX_SPEED
    this.velocity.x = (limitedX / this.joystickRadius) * PLAYER_MAX_SPEED;
    this.velocity.y = (limitedY / this.joystickRadius) * PLAYER_MAX_SPEED;
  }

  isActive() {
    return this.active;
  }

  update() {
    if (this.isActive()) {
      const velocityIncrement = {
        x: this.velocity.x * PLAYER_MAX_SPEED,
        y: this.velocity.y * PLAYER_MAX_SPEED,
      };

      let lastDirection: string;
      if (Math.abs(this.velocity.y) > Math.abs(this.velocity.x)) {
        lastDirection = this.velocity.y < 0 ? "back" : "front";
      } else {
        lastDirection = this.velocity.x < 0 ? "left" : "right";
      }

      return {
        lastDirection,
        velocityIncrement,
      };
    }
  }
}

import Phaser, { Scene } from "phaser";
import { Joystick } from "../Joystick";

const PLAYER_MAX_SPEED = 400;

export interface InputState {
  x: number;
  y: number;
  moving: boolean;
  direction: string;
  smashPressed: boolean;
}

export class PlayerInput {
  private keys: { [key: string]: Phaser.Input.Keyboard.Key };
  private joystick: Joystick;
  private scene: Scene;

  constructor(scene: Scene, joystickBlindSpot: Phaser.Geom.Rectangle) {
    this.scene = scene;
    this.joystick = new Joystick(scene, joystickBlindSpot);

    if (scene.input.keyboard) {
      this.keys = scene.input.keyboard.addKeys({
        up: Phaser.Input.Keyboard.KeyCodes.W,
        down: Phaser.Input.Keyboard.KeyCodes.S,
        left: Phaser.Input.Keyboard.KeyCodes.A,
        right: Phaser.Input.Keyboard.KeyCodes.D,
        r: Phaser.Input.Keyboard.KeyCodes.R,
      }) as { [key: string]: Phaser.Input.Keyboard.Key };
    }
  }

  getState(): InputState {
    let velocityX = 0;
    let velocityY = 0;
    let moving = false;
    let direction = "front";

    const joystickUpdate = this.joystick.update();
    if (joystickUpdate) {
      moving = true;
      velocityX += joystickUpdate.velocityIncrement.x;
      velocityY += joystickUpdate.velocityIncrement.y;
      direction = joystickUpdate.lastDirection;
    }

    if (this.keys.left.isDown) {
      velocityX -= PLAYER_MAX_SPEED;
      moving = true;
      direction = "left";
    } else if (this.keys.right.isDown) {
      velocityX += PLAYER_MAX_SPEED;
      moving = true;
      direction = "right";
    }

    if (this.keys.up.isDown) {
      velocityY -= PLAYER_MAX_SPEED;
      moving = true;
      direction = "back";
    } else if (this.keys.down.isDown) {
      velocityY += PLAYER_MAX_SPEED;
      moving = true;
      direction = "front";
    }

    const smashPressed = Phaser.Input.Keyboard.JustDown(this.keys.r);

    return {
      x: velocityX,
      y: velocityY,
      moving,
      direction,
      smashPressed,
    };
  }
}

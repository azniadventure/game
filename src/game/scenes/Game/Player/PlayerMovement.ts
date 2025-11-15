import { Physics } from "phaser";

const PLAYER_MAX_SPEED = 400;
const PLAYER_FRICTION = 0.82;

export class PlayerMovement {
  private velocity = { x: 0, y: 0 };
  private sprite: Physics.Arcade.Sprite;

  constructor(sprite: Physics.Arcade.Sprite) {
    this.sprite = sprite;
  }

  update(input: { x: number; y: number; moving: boolean }) {
    if (input.moving) {
      this.velocity.x = input.x;
      this.velocity.y = input.y;

      const speed = Math.sqrt(this.velocity.x ** 2 + this.velocity.y ** 2);
      if (speed > PLAYER_MAX_SPEED) {
        const scale = PLAYER_MAX_SPEED / speed;
        this.velocity.x *= scale;
        this.velocity.y *= scale;
      }
    } else {
      this.velocity.x *= PLAYER_FRICTION;
      this.velocity.y *= PLAYER_FRICTION;
    }

    this.sprite.setVelocity(this.velocity.x, this.velocity.y);
  }
}

import { Scene } from "phaser";
import { getDPR } from "~/utils";

export class Boot extends Scene {
  constructor() {
    super("Boot");
  }

  preload() {
    const canvas = this.game.canvas;
    const dpr = getDPR();

    if (dpr > 1) {
      const displayWidth = canvas.clientWidth;
      const displayHeight = canvas.clientHeight;

      canvas.width = displayWidth * dpr;
      canvas.height = displayHeight * dpr;

      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.scale(dpr, dpr);
      }
    }
  }

  create() {
    this.scene.start("Preloader");
  }
}

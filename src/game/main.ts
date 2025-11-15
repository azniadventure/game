import { Boot } from "./scenes/Boot";
import { Game as MainGame } from "./scenes/Game/Game";
import { Preloader } from "./scenes/Preloader";
import { getDPR, getScaledDimensions } from "~/utils";

const StartGame = (parent: string) => {
  const dpr = getDPR();
  const { width, height } = getScaledDimensions();

  const config: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO, // Phaser.WEBGL
    parent,
    width,
    height,
    backgroundColor: "#519c6a",
    scene: [Boot, Preloader, MainGame],
    physics: {
      default: "arcade",
      arcade: {
        debug: false,
      },
    },
    scale: {
      mode: Phaser.Scale.NONE,
      zoom: 1 / dpr,
    },
    render: {
      antialias: true,
      roundPixels: false,
      //powerPreference: 'high-performance',
    },
  };

  return new Phaser.Game(config);
};

export default StartGame;

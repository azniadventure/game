import { useEffect, useRef } from "react";
import StartGame from "./main";

export const PhaserGame = () => {
  const loaded = useRef(false);

  useEffect(() => {
    if (loaded.current) {
      return;
    }
    loaded.current = true;
    StartGame("game-container");
  }, []);

  return <div id="game-container"></div>;
};

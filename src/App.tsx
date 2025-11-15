import { useState } from "react";
import { PhaserGame } from "./game/PhaserGame";
import { FullscreenController } from "./components/FullscreenController";
import { DebugPanel } from "./components/DebugPanel";
import { ControlsBar } from "./components/ControlsBar";
import { StatsCounter } from "./components/StatsCounter";

function App() {
  const [isDebugOpen, setIsDebugOpen] = useState(false);

  return (
    <div id="app">
      <PhaserGame />
      <FullscreenController />
      <StatsCounter />
      <ControlsBar
        isDebugOpen={isDebugOpen}
        onDebugToggle={() => setIsDebugOpen(!isDebugOpen)}
      />
      <DebugPanel isOpen={isDebugOpen} />
    </div>
  );
}

export default App;

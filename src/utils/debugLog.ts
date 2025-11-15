import { EventBus } from "../game/EventBus";

export const debugLog = (message: string): void => {
  EventBus.emit("debug-log", message);
};

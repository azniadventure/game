import { useState, useEffect } from 'react';
import { EventBus } from '../game/EventBus';

interface DebugLog {
  id: number;
  message: string;
  timestamp: number;
}

interface DebugPanelProps {
  isOpen: boolean;
}

export const DebugPanel = ({ isOpen }: DebugPanelProps) => {
  const [logs, setLogs] = useState<DebugLog[]>([]);

  useEffect(() => {
    let logId = 0;

    const handleDebugLog = (message: string) => {
      setLogs((prev) => {
        const newLogs = [
          ...prev,
          { id: logId++, message, timestamp: Date.now() }
        ];
        return newLogs.slice(-20);
      });
    };

    EventBus.on('debug-log', handleDebugLog);
    return () => {
      EventBus.off('debug-log', handleDebugLog);
    };
  }, []);

  if (!isOpen) {
    return null;
  }

  return (
    <>
      {isOpen && (
        <div className="fixed top-16 right-3 z-50 w-80 max-h-80 bg-black/90 backdrop-blur-md
                       rounded-lg border border-green-500/30 shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-green-600/20 to-blue-600/20 px-4 py-2 border-b border-green-500/30">
            <h3 className="text-green-400 font-semibold text-sm">Debug Console</h3>
          </div>

          <div className="p-3 overflow-y-auto max-h-80 space-y-1">
            {logs.length === 0 ? (
              <p className="text-gray-500 text-xs text-center py-8">No debug messages yet</p>
            ) : (
              logs.map((log) => (
                <div
                  key={log.id}
                  className="text-green-400 text-xs font-mono bg-black/30 px-2 py-1 rounded
                           border-l-2 border-green-500/50 hover:bg-black/50 transition-colors"
                >
                  {log.message}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </>
  );
};

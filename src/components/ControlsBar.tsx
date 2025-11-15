import { useState } from 'react';
import { useFullscreen } from '../hooks/useFullscreen';
import { FullscreenController } from './FullscreenController';

interface ControlsBarProps {
  isDebugOpen: boolean;
  onDebugToggle: () => void;
}

export const ControlsBar = ({ isDebugOpen, onDebugToggle }: ControlsBarProps) => {
  const { isMobile } = useFullscreen();
  const [showFullscreenModal, setShowFullscreenModal] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleRefresh = () => {
    window.location.reload();
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      <div className="fixed top-3 right-3 z-50">
        <div className="relative flex gap-2">
          <button
            onClick={onDebugToggle}
            className={`w-10 h-10 rounded-full flex items-center justify-center
                       transition-all duration-300 shadow-lg hover:scale-110 active:scale-95
                       ${isDebugOpen
                         ? 'bg-green-500/30 border-2 border-green-500'
                         : 'bg-red-500/30 border-2 border-red-500'
                       }
                       ${isMenuOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-32 pointer-events-none'}`}
          >
            <span className="text-xl">🐛</span>
          </button>

          {!isMobile && (
            <button
              onClick={() => setShowFullscreenModal(true)}
              className={`w-10 h-10 rounded-full flex items-center justify-center
                         bg-purple-500/30 border-2 border-purple-500 transition-all duration-300
                         shadow-lg hover:scale-110 active:scale-95
                         ${isMenuOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20 pointer-events-none'}`}
              title="Fullscreen"
              style={{ transitionDelay: isMenuOpen ? '50ms' : '0ms' }}
            >
              <span className="text-xl">⛶</span>
            </button>
          )}

          <button
            onClick={handleRefresh}
            className={`w-10 h-10 rounded-full flex items-center justify-center
                       bg-blue-500/30 border-2 border-blue-500 transition-all duration-300
                       shadow-lg hover:scale-110 active:scale-95
                       ${isMenuOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12 pointer-events-none'}`}
            title="Refresh"
            style={{ transitionDelay: isMenuOpen ? '100ms' : '0ms' }}
          >
            <span className="text-xl">🔄</span>
          </button>

          <button
            onClick={toggleMenu}
            className={`w-10 h-10 rounded-full flex items-center justify-center
                       bg-gray-700/30 border-2 border-gray-400 transition-all duration-300
                       shadow-lg hover:scale-110 active:scale-95 hover:border-white
                       ${isMenuOpen ? 'rotate-90' : 'rotate-0'}`}
            title="Menu"
          >
            <span className="text-xl">{isMenuOpen ? '✕' : '☰'}</span>
          </button>
        </div>
      </div>

      {showFullscreenModal && (
        <FullscreenController
          forceShow={true}
          onClose={() => setShowFullscreenModal(false)}
        />
      )}
    </>
  );
};

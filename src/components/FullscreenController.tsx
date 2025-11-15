import { useState, useEffect } from 'react';
import { useFullscreen } from '../hooks/useFullscreen';

interface FullscreenControllerProps {
  forceShow?: boolean;
  onClose?: () => void;
}

export const FullscreenController = ({ forceShow = false, onClose }: FullscreenControllerProps) => {
  const { isFullscreen, isMobile, enterFullscreen, exitFullscreen } = useFullscreen();
  const [showModal, setShowModal] = useState(isMobile);
  const [userChoice, setUserChoice] = useState<'pending' | 'accepted' | 'declined'>('pending');
  const [isEntering, setIsEntering] = useState(false);

  useEffect(() => {
    if (forceShow) {
      setShowModal(true);
      setUserChoice('pending');
    }
  }, [forceShow]);

  useEffect(() => {
    if (isMobile && !isFullscreen && userChoice === 'accepted' && !isEntering) {
      setShowModal(true);
      setUserChoice('pending');
    }

    if (isFullscreen && isEntering) {
      setIsEntering(false);
      setShowModal(false);
    }
  }, [isFullscreen, isMobile, userChoice, isEntering]);

  const handleAccept = async () => {
    setUserChoice('accepted');
    setIsEntering(true);
    await enterFullscreen();

    if (!isMobile) {
      setShowModal(false);
      setIsEntering(false);
      onClose?.();
    }
  };

  const handleDecline = async () => {
    if (!isMobile) {
      setUserChoice('declined');
      if (isFullscreen) {
        await exitFullscreen();
      }
      setShowModal(false);
      onClose?.();
    }
  };

  if (!showModal) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
      {isMobile ? (
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-pink-600 to-blue-600 opacity-20 blur-3xl animate-pulse"></div>

          <div className="relative bg-gradient-to-br from-purple-600 to-blue-600 rounded-3xl p-8 shadow-2xl max-w-md mx-4">
            <div className="text-center text-white">
              <div className="text-6xl mb-4 animate-bounce">📱</div>
              <h2 className="text-2xl font-bold mb-3">Play in Fullscreen</h2>
              <p className="text-sm opacity-90 mb-6">
                For the best experience, play in landscape fullscreen mode
              </p>
              <button
                onClick={handleAccept}
                className="w-full bg-white text-purple-600 font-bold py-4 px-8 rounded-xl
                         hover:bg-purple-50 active:scale-95 transition-all duration-200
                         shadow-lg hover:shadow-xl"
              >
                Enter Fullscreen
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-gray-900 rounded-2xl p-8 shadow-2xl max-w-lg mx-4 border border-gray-700">
          <div className="text-center text-white">
            <div className="text-5xl mb-4">🎮</div>
            <h2 className="text-2xl font-bold mb-3">Play in Fullscreen?</h2>
            <p className="text-gray-400 mb-6">
              Choose your preferred viewing mode. You can always change this later by pressing F11.
            </p>
            <div className="flex gap-3">
              <button
                onClick={handleDecline}
                className="flex-1 bg-gray-700 text-white font-semibold py-3 px-6 rounded-lg
                         hover:bg-gray-600 active:scale-95 transition-all duration-200"
              >
                Windowed
              </button>
              <button
                onClick={handleAccept}
                className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold py-3 px-6 rounded-lg
                         hover:from-purple-500 hover:to-blue-500 active:scale-95 transition-all duration-200
                         shadow-lg hover:shadow-xl"
              >
                Fullscreen
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

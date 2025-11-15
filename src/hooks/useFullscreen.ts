import { useState, useEffect, useCallback } from 'react';
import { isMobileDevice } from '~/utils';

export const useFullscreen = () => {
  const [isFullscreen, setIsFullscreen] = useState(!!document.fullscreenElement);
  const [isMobile] = useState(isMobileDevice());

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const enterFullscreen = useCallback(async () => {
    try {
      const elem = document.documentElement;

      if (elem.requestFullscreen) {
        await elem.requestFullscreen();
      } else if ((elem as any).webkitRequestFullscreen) {
        await (elem as any).webkitRequestFullscreen();
      } else if ((elem as any).mozRequestFullScreen) {
        await (elem as any).mozRequestFullScreen();
      }

      if (isMobile) {
        try {
          const orientation = (screen as any).orientation;
          if (orientation && typeof orientation.lock === 'function') {
            await orientation.lock('landscape-primary');
            setTimeout(() => window.dispatchEvent(new Event('resize')), 500);
          }
        } catch {}
      }

      return true;
    } catch {
      return false;
    }
  }, [isMobile]);

  const exitFullscreen = useCallback(async () => {
    try {
      if (document.exitFullscreen) {
        await document.exitFullscreen();
      } else if ((document as any).webkitExitFullscreen) {
        await (document as any).webkitExitFullscreen();
      } else if ((document as any).mozCancelFullScreen) {
        await (document as any).mozCancelFullScreen();
      } else if ((document as any).msExitFullscreen) {
        await (document as any).msExitFullscreen();
      }
    } catch {}
  }, []);

  return {
    isFullscreen,
    isMobile,
    enterFullscreen,
    exitFullscreen,
  };
};

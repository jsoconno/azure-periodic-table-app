import { useState, useEffect, useCallback } from 'react';

export default function useFullscreen() {
  const [isFullScreen, setIsFullScreen] = useState(false);

  useEffect(() => {
    const sync = () => setIsFullScreen(Boolean(document.fullscreenElement));
    sync();
    document.addEventListener('fullscreenchange', sync);
    return () => document.removeEventListener('fullscreenchange', sync);
  }, []);

  const toggleFullScreen = useCallback(async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.body.requestFullscreen?.();
    } catch {
      setIsFullScreen(Boolean(document.fullscreenElement));
    }
  }, []);

  return { isFullScreen, toggleFullScreen };
}

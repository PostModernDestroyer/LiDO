import { useRef, useState, useEffect } from 'react';
import Hls from 'hls.js';

export function useVideoPlayer(videoUrl: string) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [opacity, setOpacity] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let hls: Hls | null = null;
    let rafId: number;

    const updateOpacity = () => {
      const { currentTime, duration } = video;
      if (!duration || isNaN(duration)) {
        rafId = requestAnimationFrame(updateOpacity);
        return;
      }
      const fadeZone = 0.5;
      if (currentTime < fadeZone) {
        setOpacity(currentTime / fadeZone);
      } else if (duration - currentTime < fadeZone) {
        setOpacity((duration - currentTime) / fadeZone);
      } else {
        setOpacity(1);
      }
      rafId = requestAnimationFrame(updateOpacity);
    };

    const onPlay = () => {
      rafId = requestAnimationFrame(updateOpacity);
    };

    const onEnded = () => {
      setOpacity(0);
      cancelAnimationFrame(rafId);
      setTimeout(() => {
        if (video) {
          video.currentTime = 0;
          video.play().catch(console.error);
        }
      }, 100);
    };

    const onError = (e: Event) => {
      console.error('Video error:', e);
    };

    if (Hls.isSupported()) {
      hls = new Hls({ capLevelToPlayerSize: true });
      hls.loadSource(videoUrl);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch(console.error);
      });
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = videoUrl;
      video.play().catch(console.error);
    }

    video.addEventListener('play', onPlay);
    video.addEventListener('ended', onEnded);
    video.addEventListener('error', onError);

    return () => {
      hls?.destroy();
      video.removeEventListener('play', onPlay);
      video.removeEventListener('ended', onEnded);
      video.removeEventListener('error', onError);
      cancelAnimationFrame(rafId);
    };
  }, [videoUrl]);

  return { videoRef, opacity };
}
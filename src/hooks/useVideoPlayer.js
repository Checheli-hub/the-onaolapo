import { useState, useRef, useCallback } from "react";

function useVideoPlayer() {
  const videoRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);

  const handleVideoToggle = useCallback(() => {
    const video = videoRef.current;

    if (!video) return;

    if (video.paused) {
      video.play().catch((error) => {
        console.error("Video playback failed:", error);
      });
    } else {
      video.pause();
    }
  }, []);

  const handleVideoPlay = useCallback(() => {
    setIsPlaying(true);
  }, []);

  const handleVideoPause = useCallback(() => {
    setIsPlaying(false);
  }, []);

  const handleVideoEnded = useCallback(() => {
    setIsPlaying(false);
    setCurrentTime(0);
  }, []);

  const handleLoadedMetadata = useCallback(() => {
    if (!videoRef.current) return;
    setDuration(videoRef.current.duration);
  }, []);

  const handleTimeUpdate = useCallback(() => {
    if (!videoRef.current) return;
    setCurrentTime(videoRef.current.currentTime);
  }, []);

  const formatDuration = useCallback(
    (time = duration) => {
      if (!Number.isFinite(time)) return "0:00";

      const minutes = Math.floor(time / 60);
      const seconds = Math.floor(time % 60);

      return `${minutes}:${String(seconds).padStart(2, "0")}`;
    },
    [duration],
  );

  return {
    videoRef,
    isPlaying,
    duration,
    currentTime,
    handleVideoToggle,
    handleVideoPlay,
    handleVideoPause,
    handleVideoEnded,
    handleLoadedMetadata,
    handleTimeUpdate,
    formatDuration,
  };
}

export default useVideoPlayer;

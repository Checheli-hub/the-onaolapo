import { useState, useRef, useEffect, useCallback } from "react";

function getYouTubeVideoId(url) {
  if (!url) return null;

  try {
    const parsedUrl = new URL(url);

    if (parsedUrl.hostname.includes("youtu.be")) {
      return parsedUrl.pathname.slice(1);
    }

    if (parsedUrl.hostname.includes("youtube.com")) {
      if (parsedUrl.pathname === "/watch") {
        return parsedUrl.searchParams.get("v");
      }

      if (
        parsedUrl.pathname.startsWith("/embed/") ||
        parsedUrl.pathname.startsWith("/shorts/") ||
        parsedUrl.pathname.startsWith("/live/")
      ) {
        return parsedUrl.pathname.split("/")[2];
      }
    }

    return null;
  } catch {
    return null;
  }
}

function useYouTubePlayer(videoUrl) {
  const videoId = getYouTubeVideoId(videoUrl);
  const playerRef = useRef(null);

  const [isReady, setIsReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolumeState] = useState(100);
  const [isMuted, setIsMuted] = useState(false);

  const handleVideoEnded = useCallback(() => {
    setIsPlaying(false);
    setIsLoading(false);
    setCurrentTime(0);
  }, []);

  const loadPlayer = useCallback(
    (containerId) => {
      if (!window.YT || !window.YT.Player || playerRef.current) return;

      if (!videoId) {
        setHasError(true);
        console.error("Invalid YouTube video URL:", videoUrl);
        return;
      }

      const player = new window.YT.Player(containerId, {
        videoId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          playsinline: 1,
          rel: 0,
        },
        events: {
          onReady: (event) => {
            playerRef.current = event.target;
            setIsReady(true);
            setIsLoading(false);

            const videoDuration = event.target.getDuration();

            if (videoDuration > 0) {
              setDuration(videoDuration);
            }

            setVolumeState(event.target.getVolume());
            setIsMuted(event.target.isMuted());
          },

          onStateChange: (event) => {
            const playerState = event.data;

            if (playerState === window.YT.PlayerState.ENDED) {
              handleVideoEnded();
              return;
            }

            if (playerState === window.YT.PlayerState.BUFFERING) {
              setIsLoading(true);
            } else {
              setIsLoading(false);
            }

            if (playerState === window.YT.PlayerState.CUED) {
              const videoDuration = event.target.getDuration();

              if (videoDuration > 0) {
                setDuration(videoDuration);
              }
            }

            setIsPlaying(playerState === window.YT.PlayerState.PLAYING);
          },

          onError: (event) => {
            setIsLoading(false);
            setIsPlaying(false);
            setHasError(true);
            console.error("YouTube player error:", event.data);
          },
        },
      });

      playerRef.current = player;
    },
    [videoId, videoUrl, handleVideoEnded],
  );

  const handleVideoToggle = useCallback(() => {
    const player = playerRef.current;

    if (
      !isReady ||
      !player ||
      hasError ||
      typeof player.getPlayerState !== "function"
    ) {
      return;
    }

    if (player.getPlayerState() === window.YT.PlayerState.PLAYING) {
      player.pauseVideo();
    } else {
      player.playVideo();
    }
  }, [isReady, hasError]);

  const pausePlayer = useCallback(() => {
    const player = playerRef.current;

    if (
      player &&
      typeof player.pauseVideo === "function" &&
      typeof player.getPlayerState === "function" &&
      player.getPlayerState() === window.YT.PlayerState.PLAYING
    ) {
      player.pauseVideo();
    }
  }, []);

  const seekTo = useCallback(
    (time) => {
      const player = playerRef.current;

      if (
        !isReady ||
        hasError ||
        !player ||
        typeof player.seekTo !== "function" ||
        duration <= 0
      ) {
        return;
      }

      const targetTime = Math.max(0, Math.min(time, duration));

      player.seekTo(targetTime, true);
      setCurrentTime(targetTime);
    },
    [isReady, hasError, duration],
  );

  const setVolume = useCallback((value) => {
    const player = playerRef.current;
    const newVolume = Math.max(0, Math.min(100, Number(value)));

    setVolumeState(newVolume);

    if (player && typeof player.setVolume === "function") {
      player.setVolume(newVolume);

      if (newVolume > 0 && player.isMuted()) {
        player.unMute();
        setIsMuted(false);
      }

      if (newVolume === 0) {
        player.mute();
        setIsMuted(true);
      }
    }
  }, []);

  const toggleMute = useCallback(() => {
    const player = playerRef.current;

    if (!player) return;

    if (player.isMuted()) {
      player.unMute();
      setIsMuted(false);
    } else {
      player.mute();
      setIsMuted(true);
    }
  }, []);

  const updateProgress = useCallback(() => {
    const player = playerRef.current;

    if (
      !isReady ||
      !isPlaying ||
      !player ||
      typeof player.getCurrentTime !== "function"
    ) {
      return;
    }

    setCurrentTime(player.getCurrentTime());
  }, [isReady, isPlaying]);

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(updateProgress, 1000);

    return () => clearInterval(interval);
  }, [isPlaying, updateProgress]);

  useEffect(() => {
    return () => {
      const player = playerRef.current;

      if (player && typeof player.destroy === "function") {
        player.destroy();
      }

      playerRef.current = null;
    };
  }, []);

  return {
    playerRef,
    isReady,
    isPlaying,
    isLoading,
    hasError,
    duration,
    currentTime,
    loadPlayer,
    handleVideoToggle,
    pausePlayer,
    seekTo,
    volume,
    isMuted,
    setVolume,
    toggleMute,
  };
}

export default useYouTubePlayer;

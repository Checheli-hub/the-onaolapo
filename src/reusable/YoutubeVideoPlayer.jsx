import React, { useEffect, useId, useState, useRef } from "react";
import useYouTubePlayer from "../hooks/useYouTubePlayer";

function YouTubeVideoPlayer({ video, activeVideoId, setActiveVideoId }) {
  const playerContainerId = useId();
  const videoContainerRef = useRef(null);

  const {
    playerRef,
    isReady,
    isPlaying,
    isLoading,
    hasError,
    duration,
    currentTime,
    volume,
    isMuted,
    loadPlayer,
    handleVideoToggle,
    pausePlayer,
    seekTo,
    setVolume,
    toggleMute,
  } = useYouTubePlayer(video.videoUrl);

  const [hasStarted, setHasStarted] = useState(false);
  const isActive = activeVideoId === video._id;

  useEffect(() => {
    const checkYouTubeAPI = setInterval(() => {
      if (window.YT && window.YT.Player) {
        clearInterval(checkYouTubeAPI);

        if (!playerRef.current) {
          loadPlayer(playerContainerId);
        }
      }
    }, 100);

    return () => clearInterval(checkYouTubeAPI);
  }, [loadPlayer, playerContainerId, playerRef]);

  useEffect(() => {
    if (!isActive) {
      pausePlayer();
    }
  }, [isActive, pausePlayer]);

  useEffect(() => {
    const handleKeyboardSeek = (event) => {
      if (!isActive || !isReady || hasError || !event.shiftKey) return;

      if (
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement ||
        event.target.isContentEditable
      ) {
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        const time = playerRef.current?.getCurrentTime?.() ?? currentTime;
        seekTo(time + 10);
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        const time = playerRef.current?.getCurrentTime?.() ?? currentTime;
        seekTo(time - 10);
      }
    };

    window.addEventListener("keydown", handleKeyboardSeek, true);

    return () => {
      window.removeEventListener("keydown", handleKeyboardSeek, true);
    };
  }, [isActive, isReady, hasError, currentTime, playerRef, seekTo]);

  const handlePlayClick = () => {
    if (!isReady || hasError) return;

    if (!isActive) {
      setActiveVideoId(video._id);
      setHasStarted(true);
      handleVideoToggle();
      return;
    }

    handleVideoToggle();
  };

  const handleFullscreen = async () => {
    const container = videoContainerRef.current;

    if (!container) return;

    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (container.requestFullscreen) {
        await container.requestFullscreen();
      }
    } catch (error) {
      console.error("Fullscreen error:", error);
    }
  };

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${String(seconds).padStart(2, "0")}`;
  };

  return (
    <div className="youtube-video-wrapper">
      <div className="youtube-video-container" ref={videoContainerRef}>
        {!hasStarted && !hasError && (
          <img
            src={video.thumbnail.url}
            alt={video.title}
            className="youtube-video-thumbnail"
          />
        )}

        <div id={playerContainerId} className="youtube-player"></div>

        <button
          type="button"
          className="youtube-video-click-area"
          onClick={handlePlayClick}
          disabled={!isReady || hasError}
          aria-label={isPlaying ? "Pause video" : "Play video"}
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 4,
            width: "100%",
            height: "100%",
            padding: 0,
            border: 0,
            background: "transparent",
            cursor: isReady && !hasError ? "pointer" : "default",
          }}
        />

        {isLoading && !hasError && (
          <div className="youtube-loading-overlay">
            <div
              className="youtube-loading-spinner"
              role="status"
              aria-label="Loading video"
            ></div>
            <span>Loading video...</span>
          </div>
        )}

        {hasError && (
          <div className="youtube-error-overlay" role="alert">
            <p>Sorry, this video is currently unavailable.</p>
            <span>Please check back later.</span>
          </div>
        )}

        <div className="youtube-video-controls">
          <div className="youtube-controls-top">
            <button
              type="button"
              className="youtube-play-button"
              onClick={handlePlayClick}
              disabled={!isReady || hasError}
              aria-label={isPlaying ? "Pause video" : "Play video"}
            >
              {isPlaying ? "Ⅱ" : "▶"}
            </button>

            <span className="youtube-video-time">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>

            <div className="youtube-volume-controls">
              <button
                type="button"
                className="youtube-control-button"
                onClick={toggleMute}
                disabled={!isReady || hasError}
                aria-label={isMuted ? "Unmute video" : "Mute video"}
              >
                {isMuted ? "🔇" : "🔊"}
              </button>

              <input
                type="range"
                className="youtube-volume-slider"
                min="0"
                max="100"
                value={isMuted ? 0 : volume}
                onChange={(e) => setVolume(e.target.value)}
                disabled={!isReady || hasError}
                aria-label="Video volume"
              />
            </div>

            <button
              type="button"
              className="youtube-fullscreen-button"
              onClick={handleFullscreen}
              aria-label="Toggle fullscreen"
              title="Toggle fullscreen"
            >
              ⛶
            </button>
          </div>

          <input
            type="range"
            className="youtube-progress"
            min="0"
            max={duration || 0}
            step="1"
            value={currentTime}
            onChange={(e) => seekTo(Number(e.target.value))}
            disabled={!isReady || hasError || duration <= 0}
            aria-label={`Seek through ${video.title}`}
          />
        </div>
      </div>
    </div>
  );
}

export default YouTubeVideoPlayer;

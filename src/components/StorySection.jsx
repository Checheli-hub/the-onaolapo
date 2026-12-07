import React, { useEffect, useRef, useState } from "react";
import api from "../api/axios";
import useYouTubePlayer from "../hooks/useYouTubePlayer";
import {
  FaArrowUpRightFromSquare,
  FaVolumeHigh,
  FaVolumeXmark,
} from "react-icons/fa6";
import "./StorySection.css";

function StorySection() {
  const playerContainerRef = useRef(null);
  const sectionRef = useRef(null);
  const [videoUrl, setVideoUrl] = useState("");
  const [videoLoading, setVideoLoading] = useState(true);
  const [isKeyboardActive, setIsKeyboardActive] = useState(false);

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
    setVolume,
    toggleMute,
    seekTo,
  } = useYouTubePlayer(videoUrl);

  useEffect(() => {
    const fetchIntroVideo = async () => {
      try {
        const response = await api.get("/intro-videos/home");
        const fetchedUrl = response.data.introVideo?.videoUrl || "";
        setVideoUrl(fetchedUrl);
      } catch (error) {
        console.error("Failed to fetch Home introduction video:", error);
      } finally {
        setVideoLoading(false);
      }
    };

    fetchIntroVideo();
  }, []);

  useEffect(() => {
    if (!videoUrl) return;

    const checkYouTubeAPI = setInterval(() => {
      if (
        window.YT &&
        window.YT.Player &&
        playerContainerRef.current &&
        !playerRef.current
      ) {
        clearInterval(checkYouTubeAPI);
        loadPlayer(playerContainerRef.current);
      }
    }, 100);

    return () => clearInterval(checkYouTubeAPI);
  }, [videoUrl, loadPlayer, playerRef]);

  useEffect(() => {
    const handleKeyboardSeek = (event) => {
      if (!isKeyboardActive || !isReady || hasError || !event.shiftKey) {
        return;
      }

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

    window.addEventListener("keydown", handleKeyboardSeek);

    return () => {
      window.removeEventListener("keydown", handleKeyboardSeek);
    };
  }, [isKeyboardActive, isReady, hasError, playerRef, currentTime, seekTo]);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (sectionRef.current && !sectionRef.current.contains(event.target)) {
        setIsKeyboardActive(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
    };
  }, []);

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${String(seconds).padStart(2, "0")}`;
  };

  const handlePlayPause = () => {
    if (!isReady || hasError) return;

    setIsKeyboardActive(true);
    handleVideoToggle();
  };

  const handleWatchIntroduction = () => {
    if (!isReady || hasError) return;

    setIsKeyboardActive(true);
    handleVideoToggle();

    playerContainerRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  return (
    <section className="story-section" ref={sectionRef}>
      <div className="story-content">
        <p>START WITH OUR STORY</p>
        <h2>Real talk. Real change. Through a child's eyes</h2>
        <p>Meet the family behind the microphone and the movement</p>
      </div>

      <div className="video-container">
        <div className="video-info">
          <p>The ONAOLAPO SHOW</p>

          <button
            type="button"
            className="video-duration"
            onClick={handlePlayPause}
            disabled={!isReady || hasError}
          >
            {isPlaying ? "Ⅱ Pause" : "▶ Play"}{" "}
            {duration > 0 &&
              `${formatTime(currentTime)} / ${formatTime(duration)}`}
          </button>

          <div className="video-audio-controls">
            <button
              type="button"
              className="video-mute-btn"
              onClick={toggleMute}
              disabled={!isReady || hasError}
              aria-label={
                isMuted || volume === 0 ? "Unmute video" : "Mute video"
              }
              title={isMuted || volume === 0 ? "Unmute" : "Mute"}
            >
              {isMuted || volume === 0 ? <FaVolumeXmark /> : <FaVolumeHigh />}
            </button>

            <input
              type="range"
              className="video-volume-slider"
              min="0"
              max="100"
              value={volume}
              onChange={(event) => setVolume(event.target.value)}
              disabled={!isReady || hasError}
              aria-label="Video volume"
            />

            <span className="video-volume-value">{volume}%</span>
          </div>
        </div>

        {isReady && duration > 0 && (
          <div className="story-progress-container">
            <span className="story-progress-time">
              {formatTime(currentTime)}
            </span>

            <input
              type="range"
              className="story-progress-slider"
              min="0"
              max={duration}
              step="1"
              value={Math.min(currentTime, duration)}
              onChange={(event) => seekTo(Number(event.target.value))}
              disabled={!isReady || hasError}
              aria-label="Video progress"
            />

            <span className="story-progress-time">{formatTime(duration)}</span>
          </div>
        )}

        <div className="story-youtube-container">
          {videoLoading && (
            <p className="story-video-message">Loading video...</p>
          )}

          {!videoLoading && !videoUrl && (
            <p className="story-video-message">
              Our introduction video will be available soon.
            </p>
          )}

          {videoUrl && (
            <>
              <div className="story-youtube-player">
                <div ref={playerContainerRef}></div>
              </div>

              <button
                type="button"
                className="story-video-click-area"
                onClick={handlePlayPause}
                disabled={!isReady || hasError}
                aria-label={isPlaying ? "Pause video" : "Play video"}
              />

              {isLoading && !hasError && (
                <div className="story-video-overlay">Loading video...</div>
              )}

              {hasError && (
                <div className="story-video-overlay" role="alert">
                  Sorry, this video is currently unavailable.
                </div>
              )}
            </>
          )}
        </div>
      </div>

      <button
        type="button"
        className="watch-intro-btn"
        onClick={handleWatchIntroduction}
        disabled={!isReady || hasError}
      >
        {isPlaying ? "Pause Introduction" : "Watch Our Introduction"}
        <FaArrowUpRightFromSquare />
      </button>
    </section>
  );
}

export default StorySection;

import { useRef, useState } from "react";

let activeVideo = null;
let activeSetIsPlaying = null;

const useVideoPlayer = () => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);

  const handleLoadedMetadata = () => {
    const video = videoRef.current;

    if (video) {
      setDuration(video.duration);
    }
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;

    if (video) {
      setCurrentTime(video.currentTime);
    }
  };

  const handleVideoEnded = () => {
    setIsPlaying(false);
    setCurrentTime(0);

    if (activeVideo === videoRef.current) {
      activeVideo = null;
    }
  };
  const handleVideoToggle = async () => {
    if (!videoRef.current) return;

    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
    if (activeVideo === videoRef.current) {
      activeVideo = null;
      activeSetIsPlaying = null;
    } else {
      try {
        if (activeVideo && activeVideo !== videoRef.current) {
          activeVideo.pause();
          activeSetIsPlaying(false);
        }

        await videoRef.current.play();

        activeVideo = videoRef.current;
        activeSetIsPlaying = setIsPlaying;

        setIsPlaying(true);
      } catch (error) {
        console.error("Error playing video:", error);
      }
    }
  };

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return `${minutes}:${String(seconds).padStart(2, "0")}`;
  };

  const formatDuration = () => formatTime(duration);

  return {
    videoRef,
    isPlaying,
    duration,
    currentTime,
    handleVideoToggle,
    handleVideoEnded,
    handleLoadedMetadata,
    handleTimeUpdate,
    formatTime,
    formatDuration,
  };
};

export default useVideoPlayer;

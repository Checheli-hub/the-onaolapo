import React from "react";
import goldie from "../assets/images/goldie.jpg";
import VideoPlayButton from "../reusable/VideoPlayButton";
import useVideoPlayer from "../hooks/useVideoPlayer";

function HerVoice({ videoSrc }) {
  const {
    isPlaying,
    handleVideoToggle,
    videoRef,
    handleVideoEnded,
    handleLoadedMetadata,
    duration,
    currentTime,
    handleTimeUpdate,
  } = useVideoPlayer();

  return (
    <section className="hervoice-section">
      <div className="hervoice-wrapper">
        <div className="video-wrapper">
          <video
            ref={videoRef}
            className="video-player"
            poster={goldie}
            playsInline
            onEnded={handleVideoEnded}
            onLoadedMetadata={handleLoadedMetadata}
            onTimeUpdate={handleTimeUpdate}
          >
            <source src={videoSrc} type="video/mp4" />
          </video>
          <VideoPlayButton
            className="video-play-btn"
            isPlaying={isPlaying}
            onToggle={handleVideoToggle}
            duration={duration}
            currentTime={currentTime}
          />
        </div>
        <div className="hervoice-bottom">
          <p>GIRL CHILD EMPOWERMENT</p>
          <h3>Her voice. Her future. Her rights</h3>
        </div>
      </div>
    </section>
  );
}

export default HerVoice;

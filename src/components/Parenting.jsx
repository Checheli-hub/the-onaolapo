import React from "react";
import noah from "../assets/images/noah.png";
import VideoPlayButton from "../reusable/VideoPlayButton";
import useVideoPlayer from "../hooks/useVideoPlayer";

function Parenting({ videoSrc }) {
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
    <section className="parenting-section">
      <div className="parenting-wrapper">
        <div className="video-wrapper">
          <video
            ref={videoRef}
            poster={noah}
            className="video-player"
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
        <div className="parenting-bottom">
          <p>PARENTING</p>
          <h3>Listening is where change begins</h3>
        </div>
      </div>
    </section>
  );
}

export default Parenting;

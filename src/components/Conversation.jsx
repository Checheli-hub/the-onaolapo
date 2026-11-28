import React from "react";
import noah from "../assets/images/noah.png";
import VideoPlayButton from "../reusable/VideoPlayButton";
import useVideoPlayer from "../hooks/useVideoPlayer";
import HerVoice from "./HerVoice";
import Parenting from "./Parenting";
import "./Conversation.css";

function Conversation({ videoSrc }) {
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
    <section className="conversation-section">
      <div className="conversation-content">
        <p>WATCH, LISTEN & LEARN</p>

        <h3>Conversations that make a difference.</h3>

        <div className="conversation-subtitle">
          <p>Fresh perspectives on the issues that shape a child's world.</p>

          <a href="/episodes" className="desktop-episodes-btn">
            View all episodes ↗
          </a>
        </div>
      </div>

      <div className="conversation-cards">
        <div className="conversation-wrapper">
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

          <div className="conversation-bottom">
            <p>Child Protection</p>
            <h3>Every child deserves to feel safe</h3>
          </div>
        </div>

        <HerVoice videoSrc={videoSrc} />
        <Parenting videoSrc={videoSrc} />
      </div>
    </section>
  );
}

export default Conversation;

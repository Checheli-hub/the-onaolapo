import React from "react";
import useVideoPlayer from "../hooks/useVideoPlayer";
import VideoPlayButton from "../reusable/VideoPlayButton";
import "./EpisodeCard.css";

import { Link } from "react-router-dom";

function EpisodeCard({ episode }) {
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
    <section className="episode-card">
      <div className="episode-card-image">
        <video
          ref={videoRef}
          className="episode-video-player"
          poster={episode.thumbnail}
          playsInline
          preload="none"
          onEnded={handleVideoEnded}
          onLoadedMetadata={handleLoadedMetadata}
          onTimeUpdate={handleTimeUpdate}
        >
          <source src={episode.videoUrl} type="video/mp4" />
        </video>
        <VideoPlayButton
          isPlaying={isPlaying}
          onToggle={handleVideoToggle}
          duration={duration}
          currentTime={currentTime}
          className="episode-video-duration"
        />
      </div>
      <div className="episode-card-content">
        <p className="episode-card-category">{episode.category}</p>
        <p className="episode-card-title">{episode.title}</p>
        <p className="episode-card-description">{episode.shortDescription}</p>
        <Link className="episode-card-link" to={`/episodes/${episode.id}`}>
          View episode details
        </Link>
      </div>
    </section>
  );
}

export default EpisodeCard;

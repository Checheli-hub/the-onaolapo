import React from "react";
import { Link } from "react-router-dom";
import episodes from "../data/episodes";
import useVideoPlayer from "../hooks/useVideoPlayer";
import VideoPlayButton from "../reusable/VideoPlayButton";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import "./FeaturedEpisodes.css";

function FeaturedEpisodes({ videoSrc }) {
  const {
    isPlaying,
    handleVideoToggle,
    videoRef,
    handleVideoEnded,
    handleLoadedMetadata,
    formatDuration,
    handleTimeUpdate,
    duration,
    currentTime,
  } = useVideoPlayer();

  const episode = episodes.find((episode) => episode.type === "intro");

  return (
    <section className="featured-episodes-section">
      <div className="video-text-wrapper">
        <div className="featured-episodes-video">
          <video
            ref={videoRef}
            className="episode-video-player"
            poster={episode.thumbnail}
            playsInline
            onEnded={handleVideoEnded}
            onLoadedMetadata={handleLoadedMetadata}
            onTimeUpdate={handleTimeUpdate}
          >
            <source src={videoSrc} type="video/mp4" />
          </video>
          <VideoPlayButton
            isPlaying={isPlaying}
            onToggle={handleVideoToggle}
            duration={duration}
            currentTime={currentTime}
            className="episode-video-duration"
          />
        </div>

        <div className="featured-episodes-texts">
          <p className="featured-conversation">INTRODUCTION</p>
          <h2 className="featured-heading">{episode.title}</h2>
          <p className="featured-paragraphs">{episode.shortDescription}</p>
          <p className="featured-duration">
            {formatDuration()} · With {episode.presenter}
          </p>
          <Link
            className="view-episodes-details"
            to={`/episodes/${episode.id}`}
          >
            View episode details <FaArrowUpRightFromSquare />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default FeaturedEpisodes;

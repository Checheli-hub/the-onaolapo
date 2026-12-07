import React from "react";
import episodes from "../data/episodes";
import YouTubeVideoPlayer from "../reusable/YoutubeVideoPlayer";
import "./FeaturedEpisodes.css";

function FeaturedEpisodes({ introVideo, activeVideoId, setActiveVideoId }) {
  const episode = episodes.find((episode) => episode.type === "intro");

  if (!episode) return null;

  const video = introVideo
    ? {
        ...introVideo,
        _id: "episodes-introduction",
        title: episode.title,
        thumbnail: {
          url: introVideo.poster?.url || episode.thumbnail,
        },
      }
    : null;

  return (
    <section className="featured-episodes-section">
      <div className="video-text-wrapper">
        {video ? (
          <div className="featured-episodes-video">
            <YouTubeVideoPlayer
              video={video}
              activeVideoId={activeVideoId}
              setActiveVideoId={setActiveVideoId}
            />
          </div>
        ) : (
          <div className="featured-episodes-video featured-video-unavailable">
            <p>Introduction video is currently unavailable.</p>
          </div>
        )}

        <div className="featured-episodes-texts">
          <p className="featured-conversation">GET TO KNOW US</p>

          <h2 className="featured-heading">{episode.title}</h2>

          <p className="featured-paragraphs">{episode.shortDescription}</p>

          <div className="featured-presenter">
            <span className="featured-presenter-line"></span>
            <p>
              Hosted by <strong>{episode.presenter}</strong>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeaturedEpisodes;

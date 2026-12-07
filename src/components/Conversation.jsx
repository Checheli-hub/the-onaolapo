import React, { useEffect, useState } from "react";
import api from "../api/axios";
import YouTubeVideoPlayer from "../reusable/YoutubeVideoPlayer";
import "./Conversation.css";

function Conversation() {
  const [homeVideos, setHomeVideos] = useState([]);
  const [activeVideoId, setActiveVideoId] = useState(null);

  useEffect(() => {
    const fetchHomeVideos = async () => {
      try {
        const response = await api.get("/home-videos");
        setHomeVideos(response.data.homeVideos);
      } catch (error) {
        console.error("Failed to fetch Home videos:", error);
      }
    };
    const interval = setInterval(fetchHomeVideos, 5000);

    fetchHomeVideos();

    window.addEventListener("homeVideosUpdated", fetchHomeVideos);

    return () => {
      window.removeEventListener("homeVideosUpdated", fetchHomeVideos);
      clearInterval(interval);
    };
  }, []);
  const cardClasses = [
    {
      wrapper: "conversation-wrapper",
      bottom: "conversation-bottom",
    },
    {
      wrapper: "hervoice-section",
      bottom: "hervoice-bottom",
    },
    {
      wrapper: "parenting-section",
      bottom: "parenting-bottom",
    },
  ];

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
        {homeVideos.map((video, index) => {
          const classes = cardClasses[index] || cardClasses[0];

          return (
            <div className={classes.wrapper} key={video._id}>
              <YouTubeVideoPlayer
                video={video}
                activeVideoId={activeVideoId}
                setActiveVideoId={setActiveVideoId}
              />

              <div className={classes.bottom}>
                <p>{video.category}</p>
                <h3>{video.title}</h3>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Conversation;

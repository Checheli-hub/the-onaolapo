import React, { useState, useEffect } from "react";
import api from "../api/axios";
import EpisodesHero from "../components/EpisodesHero";
import FeaturedEpisodes from "../components/FeaturedEpisodes";
import EpisodeList from "../components/EpisodeList";
import EpisodeFilter from "../components/EpisodeFilter";
import "./Episodes.css";

function Episodes() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("newest");
  const [visibleCount, setVisibleCount] = useState(6);
  const [episodes, setEpisodes] = useState([]);
  const [activeVideoId, setActiveVideoId] = useState(null);
  const [introVideo, setIntroVideo] = useState(null);

  useEffect(() => {
    const fetchEpisodes = async () => {
      try {
        const response = await api.get("/episodes");
        setEpisodes(response.data.episodes);
      } catch (error) {
        console.error("Failed to fetch episodes:", error);
      }
    };

    fetchEpisodes();

    const interval = setInterval(fetchEpisodes, 5000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const fetchIntroVideo = async () => {
      try {
        const response = await api.get("/intro-videos/episodes");
        setIntroVideo(response.data.introVideo);
      } catch (error) {
        console.error("Failed to fetch Episodes introduction video:", error);
      }
    };

    fetchIntroVideo();
  }, []);

  useEffect(() => {
    setVisibleCount(6);
  }, [search, category, sort]);

  const filteredEpisodes = episodes.filter(
    (episode) =>
      episode.title.toLowerCase().includes(search.toLowerCase()) &&
      (category === "all" || episode.category === category),
  );

  const sortedEpisodes = [...filteredEpisodes].sort((a, b) => {
    if (a.featured !== b.featured) {
      return Number(b.featured) - Number(a.featured);
    }

    if (sort === "newest") {
      return new Date(b.createdAt) - new Date(a.createdAt);
    }

    return new Date(a.createdAt) - new Date(b.createdAt);
  });

  const visibleEpisodes = sortedEpisodes.slice(0, visibleCount);

  return (
    <div>
      <EpisodesHero />
      <FeaturedEpisodes
        introVideo={introVideo}
        activeVideoId={activeVideoId}
        setActiveVideoId={setActiveVideoId}
      />
      <EpisodeFilter
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        sort={sort}
        setSort={setSort}
      />
      <EpisodeList
        episodes={visibleEpisodes}
        activeVideoId={activeVideoId}
        setActiveVideoId={setActiveVideoId}
      />

      {visibleCount < sortedEpisodes.length && (
        <button
          className="load-more-btn"
          onClick={() => setVisibleCount((prev) => prev + 6)}
        >
          Load More
        </button>
      )}

      {visibleCount > 6 && (
        <button className="show-less-btn" onClick={() => setVisibleCount(6)}>
          Show Less
        </button>
      )}
    </div>
  );
}

export default Episodes;

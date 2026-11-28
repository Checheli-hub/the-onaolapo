import React from "react";
import { useState, useEffect } from "react";
import EpisodesHero from "../components/EpisodesHero";
import FeaturedEpisodes from "../components/FeaturedEpisodes";
import story from "../assets/videos/story.mp4";
import EpisodeList from "../components/EpisodeList";
import EpisodeFilter from "../components/EpisodeFilter";
import episodes from "../data/episodes";
import "./Episodes.css";

function Episodes() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("newest");
  const [visibleCount, setVisibleCount] = useState(6);

  useEffect(() => {
    setVisibleCount(6);
  }, [search, category, sort]);

  const filteredEpisodes = episodes.filter(
    (episode) =>
      episode.type !== "intro" &&
      episode.title.toLowerCase().includes(search.toLowerCase()) &&
      (category === "all" || episode.category === category),
  );

  const sortedEpisodes = [...filteredEpisodes].sort((a, b) => {
    if (sort === "newest") {
      return b.publishedAt.localeCompare(a.publishedAt);
    }
    return a.publishedAt.localeCompare(b.publishedAt);
  });
  const visibleEpisodes = sortedEpisodes.slice(0, visibleCount);
  return (
    <div>
      <EpisodesHero />
      <FeaturedEpisodes videoSrc={story} />
      <EpisodeFilter
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        sort={sort}
        setSort={setSort}
      />
      <EpisodeList episodes={visibleEpisodes} />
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

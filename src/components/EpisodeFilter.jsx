import React from "react";
import "./EpisodeFilter.css";

function EpisodeFilter({
  search,
  setSearch,
  category,
  setCategory,
  sort,
  setSort,
}) {
  return (
    <div className="episode-filter">
      <input
        placeholder="Search episodes..."
        type="text"
        name="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <select value={sort} onChange={(e) => setSort(e.target.value)}>
        <option value={"newest"}>Newest</option>
        <option value={"oldest"}>Oldest</option>
      </select>
      <div className="episode-category">
        <button
          className={category === "all" ? "active" : ""}
          type="button"
          onClick={() => setCategory("all")}
        >
          All episodes
        </button>
        <button
          className={category === "child protection" ? "active" : ""}
          type="button"
          onClick={() => setCategory("child protection")}
        >
          Child Protection
        </button>
        <button
          className={category === "girl child empowerment" ? "active" : ""}
          type="button"
          onClick={() => setCategory("girl child empowerment")}
        >
          Girl child Empowerment
        </button>
        <button
          className={category === "parenting" ? "active" : ""}
          type="button"
          onClick={() => setCategory("parenting")}
        >
          Parenting
        </button>
        <button
          className={category === "education" ? "active" : ""}
          type="button"
          onClick={() => setCategory("education")}
        >
          Education
        </button>
      </div>
    </div>
  );
}

export default EpisodeFilter;

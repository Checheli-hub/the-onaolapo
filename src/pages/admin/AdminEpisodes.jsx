import { useState, useRef, useEffect } from "react";
import api from "../../api/axios";
import "./AdminEpisodes.css";

function AdminEpisodes() {
  const [showForm, setShowForm] = useState(false);
  const [editingEpisode, setEditingEpisode] = useState(null);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [presenter, setPresenter] = useState("");
  const [shortDescription, setShortDescription] = useState("");
  const [description, setDescription] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [thumbnail, setThumbnail] = useState(null);
  const [featured, setFeatured] = useState(false);
  const [published, setPublished] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [deletingEpisodeId, setDeletingEpisodeId] = useState(null);
  const [pendingDeleteEpisode, setPendingDeleteEpisode] = useState(null);
  const [episodes, setEpisodes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [toast, setToast] = useState({
    message: "",
    type: "",
  });

  const thumbnailRef = useRef(null);
  const formRef = useRef(null);

  const fetchEpisodes = async () => {
    try {
      const response = await api.get("/admin/episodes");
      setEpisodes(response.data.episodes);
    } catch (error) {
      console.error("Failed to fetch episodes:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchEpisodes();
  }, []);

  useEffect(() => {
    if (!toast.message || toast.type === "confirm") return;

    const timer = setTimeout(() => {
      setToast({
        message: "",
        type: "",
      });
    }, 3000);

    return () => clearTimeout(timer);
  }, [toast]);

  const handleEdit = (episode) => {
    setEditingEpisode(episode);
    setTitle(episode.title);
    setCategory(episode.category);
    setPresenter(episode.presenter);
    setShortDescription(episode.shortDescription);
    setDescription(episode.description);
    setVideoUrl(episode.videoUrl);
    setThumbnail(null);
    setFeatured(episode.featured);
    setPublished(episode.published);

    if (thumbnailRef.current) {
      thumbnailRef.current.value = "";
    }

    setShowForm(true);

    setTimeout(() => {
      formRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  };

  const handleDelete = (episode) => {
    setPendingDeleteEpisode(episode);

    setToast({
      message: `Are you sure you want to delete "${episode.title}"?`,
      type: "confirm",
    });
  };

  const confirmDelete = async () => {
    const episode = pendingDeleteEpisode;

    if (!episode) return;

    try {
      setDeletingEpisodeId(episode._id);
      setPendingDeleteEpisode(null);

      setToast({
        message: "",
        type: "",
      });

      await api.delete(`/admin/episodes/${episode._id}`);

      setToast({
        message: "Episode deleted successfully!",
        type: "success",
      });

      if (editingEpisode?._id === episode._id) {
        setEditingEpisode(null);
        setShowForm(false);
        setTitle("");
        setCategory("");
        setPresenter("");
        setShortDescription("");
        setDescription("");
        setVideoUrl("");
        setThumbnail(null);
        setFeatured(false);
        setPublished(true);

        if (thumbnailRef.current) {
          thumbnailRef.current.value = "";
        }
      }

      await fetchEpisodes();
    } catch (error) {
      console.error("Episode deletion failed:", error);

      setToast({
        message:
          error.response?.data?.message ||
          "Something went wrong while deleting the episode.",
        type: "error",
      });
    } finally {
      setDeletingEpisodeId(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append("title", title);
    formData.append("category", category);
    formData.append("presenter", presenter);
    formData.append("shortDescription", shortDescription);
    formData.append("description", description);
    formData.append("videoUrl", videoUrl);

    if (thumbnail) {
      formData.append("thumbnail", thumbnail);
    }

    formData.append("featured", featured);
    formData.append("published", published);

    try {
      setIsSaving(true);

      if (editingEpisode) {
        await api.put(`/admin/episodes/${editingEpisode._id}`, formData);

        setToast({
          message: "Episode updated successfully!",
          type: "success",
        });
      } else {
        await api.post("/admin/episodes", formData);

        setToast({
          message: "Episode created successfully!",
          type: "success",
        });
      }

      await fetchEpisodes();

      setEditingEpisode(null);
      setTitle("");
      setCategory("");
      setPresenter("");
      setShortDescription("");
      setDescription("");
      setVideoUrl("");
      setThumbnail(null);
      setFeatured(false);
      setPublished(true);
      setShowForm(false);

      if (thumbnailRef.current) {
        thumbnailRef.current.value = "";
      }
    } catch (error) {
      console.error("Episode save failed:", error);

      setToast({
        message:
          error.response?.data?.message ||
          "Something went wrong while saving the episode.",
        type: "error",
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <main className="admin-page">
      {toast.message && (
        <div className={`admin-toast ${toast.type}`}>
          <span>{toast.message}</span>

          {toast.type === "confirm" && (
            <div className="toast-actions">
              <button
                type="button"
                onClick={() => {
                  setPendingDeleteEpisode(null);
                  setToast({
                    message: "",
                    type: "",
                  });
                }}
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={confirmDelete}
                disabled={deletingEpisodeId !== null}
              >
                Delete
              </button>
            </div>
          )}
        </div>
      )}

      <header className="admin-page-header">
        <div>
          <p>CONTENT MANAGEMENT</p>
          <h1>Episodes</h1>
          <span>Manage your podcast episodes.</span>
        </div>

        <button
          onClick={() => {
            setShowForm(!showForm);

            if (showForm) {
              setEditingEpisode(null);
              setTitle("");
              setCategory("");
              setPresenter("");
              setShortDescription("");
              setDescription("");
              setVideoUrl("");
              setThumbnail(null);
              setFeatured(false);
              setPublished(true);

              if (thumbnailRef.current) {
                thumbnailRef.current.value = "";
              }
            }
          }}
        >
          {showForm ? "Close Form" : "+ Add New Episode"}
        </button>
      </header>

      {showForm && (
        <section className="admin-episode-form" ref={formRef}>
          <h2>{editingEpisode ? "Edit Episode" : "Add New Episode"}</h2>

          <p>
            {editingEpisode
              ? "Update the details of this podcast episode."
              : "Enter the details of your new podcast episode."}
          </p>

          <form className="episode-form" onSubmit={handleSubmit}>
            <div className="episode-form-group">
              <label>Episode Title</label>
              <input
                type="text"
                placeholder="Enter episode title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="episode-form-row">
              <div className="episode-form-group">
                <label>Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  required
                >
                  <option value="" disabled>
                    Select category
                  </option>
                  <option value="children">Children</option>
                  <option value="parenting">Parenting</option>
                  <option value="education">Education</option>
                  <option value="girl child empowerment">
                    Girl Child Empowerment
                  </option>
                  <option value="family life">Family Life</option>
                </select>
              </div>

              <div className="episode-form-group">
                <label>Presenter</label>
                <input
                  type="text"
                  placeholder="e.g. Noah & Heavenly-Gold"
                  value={presenter}
                  onChange={(e) => setPresenter(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="episode-form-group">
              <label>Short Description</label>
              <textarea
                placeholder="A brief introduction to this episode"
                rows="3"
                value={shortDescription}
                onChange={(e) => setShortDescription(e.target.value)}
                required
              />
            </div>

            <div className="episode-form-group">
              <label>Full Description</label>
              <textarea
                placeholder="Write the full episode description"
                rows="6"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />
            </div>

            <div className="episode-form-group">
              <label>YouTube Video URL</label>
              <input
                type="url"
                placeholder="https://www.youtube.com/watch?v=..."
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
                required
              />
            </div>

            <div className="episode-form-group">
              <label>Episode Thumbnail</label>
              <input
                ref={thumbnailRef}
                type="file"
                accept="image/*"
                onChange={(e) => setThumbnail(e.target.files[0])}
                required={!editingEpisode}
              />

              {editingEpisode && (
                <small>Leave empty to keep the current thumbnail.</small>
              )}
            </div>

            <div className="episode-form-options">
              <label>
                <input
                  type="checkbox"
                  checked={featured}
                  onChange={(e) => setFeatured(e.target.checked)}
                />
                Featured episode
              </label>

              <label>
                <input
                  type="checkbox"
                  checked={published}
                  onChange={(e) => setPublished(e.target.checked)}
                />
                Publish episode
              </label>
            </div>

            <button
              type="submit"
              className="episode-save-button"
              disabled={isSaving}
            >
              {isSaving
                ? "Saving..."
                : editingEpisode
                  ? "Update Episode"
                  : "Save Episode"}
            </button>
          </form>
        </section>
      )}

      <section className="admin-episodes-content">
        <div className="admin-episodes-heading">
          <h2>All Episodes</h2>
          <span>Manage your published content</span>
        </div>

        {isLoading ? (
          <p>Loading episodes...</p>
        ) : episodes.length === 0 ? (
          <div className="admin-episodes-empty">
            <h3>No episodes yet</h3>
            <p>Your podcast episodes will appear here when they are added.</p>
            <button onClick={() => setShowForm(true)}>
              Add Your First Episode
            </button>
          </div>
        ) : (
          <div className="admin-episodes-grid">
            {episodes.map((episode) => (
              <article className="admin-episode-card" key={episode._id}>
                <img src={episode.thumbnail.url} alt={episode.title} />

                <div className="admin-episode-card-content">
                  <span>{episode.category}</span>
                  <h3>{episode.title}</h3>
                  <p>{episode.presenter}</p>

                  <small>{episode.published ? "Published" : "Draft"}</small>

                  <div className="admin-episode-actions">
                    <button
                      type="button"
                      className="episode-edit-button"
                      onClick={() => handleEdit(episode)}
                    >
                      Edit Episode
                    </button>

                    <button
                      type="button"
                      className="episode-delete-button"
                      onClick={() => handleDelete(episode)}
                      disabled={deletingEpisodeId === episode._id}
                    >
                      {deletingEpisodeId === episode._id
                        ? "Deleting..."
                        : "Delete Episode"}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default AdminEpisodes;

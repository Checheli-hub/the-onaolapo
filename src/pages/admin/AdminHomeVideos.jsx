import { useEffect, useRef, useState } from "react";
import api from "../../api/axios";
import "./AdminHomeVideos.css";

function AdminHomeVideos() {
  const [homeVideos, setHomeVideos] = useState([]);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [thumbnail, setThumbnail] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [videoToDelete, setVideoToDelete] = useState(null);
  const [toast, setToast] = useState({
    message: "",
    type: "",
  });

  const thumbnailRef = useRef(null);

  const fetchHomeVideos = async () => {
    try {
      const response = await api.get("/admin/home-videos");
      setHomeVideos(response.data.homeVideos);
    } catch (error) {
      console.error("Failed to fetch home videos:", error);
    }
  };

  useEffect(() => {
    fetchHomeVideos();
  }, []);

  useEffect(() => {
    if (!toast.message) return;

    const timer = setTimeout(() => {
      setToast({ message: "", type: "" });
    }, 4000);

    return () => clearTimeout(timer);
  }, [toast]);

  const resetForm = () => {
    setTitle("");
    setCategory("");
    setVideoUrl("");
    setThumbnail(null);
    setEditingId(null);

    if (thumbnailRef.current) {
      thumbnailRef.current.value = "";
    }
  };

  const handleEdit = (video) => {
    setEditingId(video._id);
    setTitle(video.title);
    setCategory(video.category);
    setVideoUrl(video.videoUrl);
    setThumbnail(null);

    if (thumbnailRef.current) {
      thumbnailRef.current.value = "";
    }

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!editingId && !thumbnail) {
      setToast({
        message: "Please upload a thumbnail image.",
        type: "error",
      });
      return;
    }

    const formData = new FormData();

    formData.append("title", title);
    formData.append("category", category);
    formData.append("videoUrl", videoUrl);

    if (thumbnail) {
      formData.append("thumbnail", thumbnail);
    }

    try {
      setIsSaving(true);

      const response = editingId
        ? await api.put(`/admin/home-videos/${editingId}`, formData)
        : await api.post("/admin/home-videos", formData);

      setToast({
        message: response.data.message,
        type: "success",
      });

      resetForm();
      await fetchHomeVideos();
    } catch (error) {
      console.error("Home video save error:", error);

      setToast({
        message:
          error.response?.data?.message ||
          "Something went wrong while saving the video.",
        type: "error",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!videoToDelete) return;

    try {
      setDeletingId(videoToDelete._id);

      const response = await api.delete(
        `/admin/home-videos/${videoToDelete._id}`,
      );

      setToast({
        message: response.data.message,
        type: "success",
      });

      if (editingId === videoToDelete._id) {
        resetForm();
      }

      setVideoToDelete(null);
      await fetchHomeVideos();
      window.dispatchEvent(new Event("homeVideosUpdated"));
    } catch (error) {
      console.error("Home video deletion error:", error);

      setToast({
        message:
          error.response?.data?.message ||
          "Something went wrong while deleting the video.",
        type: "error",
      });
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <section className="admin-home-videos">
      {toast.message && (
        <div className={`admin-toast ${toast.type}`}>
          <span>{toast.message}</span>

          <button
            type="button"
            onClick={() => setToast({ message: "", type: "" })}
            aria-label="Close notification"
          >
            &times;
          </button>
        </div>
      )}

      <h2>Manage Home Videos</h2>
      <p>Add and manage the videos displayed on the Home page.</p>

      <form className="home-video-form" onSubmit={handleSubmit}>
        <h3>{editingId ? "Edit Home Video" : "Add New Home Video"}</h3>

        <div>
          <label>Video Title</label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter video title"
          />
        </div>

        <div>
          <label>Category</label>
          <input
            type="text"
            required
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="Enter video category"
          />
        </div>

        <div>
          <label>YouTube Video URL</label>
          <input
            type="url"
            required
            value={videoUrl}
            onChange={(e) => setVideoUrl(e.target.value)}
            placeholder="Paste YouTube video link"
          />
        </div>

        <div>
          <label>Thumbnail Image {editingId && "(Optional)"}</label>
          <input
            ref={thumbnailRef}
            type="file"
            accept="image/*"
            required={!editingId}
            onChange={(e) => setThumbnail(e.target.files[0] || null)}
          />
        </div>

        <button type="submit" disabled={isSaving || deletingId !== null}>
          {isSaving
            ? editingId
              ? "Updating Video..."
              : "Saving Video..."
            : editingId
              ? "Update Home Video"
              : "Add Home Video"}
        </button>

        {editingId && (
          <button
            type="button"
            onClick={resetForm}
            disabled={isSaving || deletingId !== null}
          >
            Cancel Editing
          </button>
        )}
      </form>

      <section className="home-videos-list">
        <h2>Existing Home Videos</h2>

        {homeVideos.length === 0 ? (
          <p>No Home videos have been added yet.</p>
        ) : (
          <div className="home-videos-grid">
            {homeVideos.map((video) => (
              <article key={video._id} className="home-video-item">
                <img src={video.thumbnail.url} alt={video.title} />

                <div>
                  <h3>{video.title}</h3>
                  <p>{video.category}</p>
                </div>

                <div className="home-video-actions">
                  <button
                    type="button"
                    className="edit-video-btn"
                    onClick={() => handleEdit(video)}
                    disabled={deletingId !== null || isSaving}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    className="delete-video-btn"
                    onClick={() => setVideoToDelete(video)}
                    disabled={deletingId !== null || isSaving}
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {videoToDelete && (
        <div className="delete-modal-overlay">
          <div
            className="delete-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-modal-title"
          >
            <h3 id="delete-modal-title">Delete Home Video?</h3>

            <p>
              Are you sure you want to delete{" "}
              <strong>{videoToDelete.title}</strong>?
            </p>

            <p className="delete-warning">
              This action cannot be undone. The video and its thumbnail will be
              removed.
            </p>

            <div className="delete-modal-actions">
              <button
                type="button"
                className="cancel-delete-btn"
                onClick={() => setVideoToDelete(null)}
                disabled={deletingId !== null}
              >
                Cancel
              </button>

              <button
                type="button"
                className="confirm-delete-btn"
                onClick={handleDelete}
                disabled={deletingId !== null}
              >
                {deletingId ? "Deleting..." : "Yes, Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default AdminHomeVideos;

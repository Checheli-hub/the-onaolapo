import { useEffect, useState } from "react";
import api from "../../api/axios";
import "./AdminIntroVideo.css";

function AdminIntroVideo({ section, title }) {
  const [videoUrl, setVideoUrl] = useState("");
  const [posterUrl, setPosterUrl] = useState("");
  const [selectedPoster, setSelectedPoster] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [hasSavedVideo, setHasSavedVideo] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    const fetchIntroVideo = async () => {
      try {
        const response = await api.get(`/admin/intro-videos/${section}`);
        const introVideo = response.data.introVideo;

        setVideoUrl(introVideo?.videoUrl || "");
        setPosterUrl(introVideo?.poster?.url || "");
        setHasSavedVideo(Boolean(introVideo));
      } catch (error) {
        console.error("Failed to fetch introduction video:", error);
        setToast("Failed to load introduction video.");
      } finally {
        setLoading(false);
      }
    };

    fetchIntroVideo();
  }, [section]);

  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => {
      setToast("");
    }, 4000);

    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const handleSave = async (event) => {
    event.preventDefault();

    if (!videoUrl.trim()) {
      setToast("Please enter a YouTube video URL.");
      return;
    }

    try {
      setSaving(true);

      const response = await api.put(`/admin/intro-videos/${section}`, {
        videoUrl: videoUrl.trim(),
      });

      setVideoUrl(response.data.introVideo.videoUrl);
      setHasSavedVideo(true);
      setToast("Introduction video saved successfully.");
    } catch (error) {
      setToast(
        error.response?.data?.message || "Failed to save introduction video.",
      );
    } finally {
      setSaving(false);
    }
  };

  const handlePosterChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setToast("Please select a valid image.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setToast("Image size must not exceed 5MB.");
      event.target.value = "";
      return;
    }

    setSelectedPoster(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handlePosterUpload = async () => {
    if (!selectedPoster) {
      setToast("Please select a poster image first.");
      return;
    }

    if (!hasSavedVideo) {
      setToast("Please save the introduction video first.");
      return;
    }

    try {
      setUploading(true);

      const formData = new FormData();
      formData.append("poster", selectedPoster);

      const response = await api.put(
        `/admin/intro-videos/${section}/poster`,
        formData,
      );

      setPosterUrl(response.data.introVideo.poster.url);
      setSelectedPoster(null);
      setPreviewUrl("");
      setToast("Introduction poster updated successfully.");
    } catch (error) {
      setToast(
        error.response?.data?.message ||
          "Failed to upload introduction poster.",
      );
    } finally {
      setUploading(false);
    }
  };

  if (loading) {
    return (
      <section className="admin-intro-video">
        <p>Loading introduction video...</p>
      </section>
    );
  }

  return (
    <section className="admin-intro-video">
      <div className="admin-intro-video-heading">
        <h2>{title}</h2>
        <p>
          Add or replace the YouTube video and poster displayed in this section
          of your website.
        </p>
      </div>

      <form onSubmit={handleSave} className="admin-intro-video-form">
        <label htmlFor={`intro-video-${section}`}>YouTube Video URL</label>

        <input
          id={`intro-video-${section}`}
          type="url"
          value={videoUrl}
          onChange={(event) => setVideoUrl(event.target.value)}
          placeholder="https://www.youtube.com/watch?v=..."
        />

        <button type="submit" disabled={saving}>
          {saving ? "Saving..." : "Save Introduction Video"}
        </button>
      </form>

      <div className="admin-intro-poster">
        <div className="admin-intro-poster-heading">
          <h3>Introduction Poster</h3>
          <p>
            Upload an image to use as the poster for this introduction video.
          </p>
        </div>

        {(previewUrl || posterUrl) && (
          <div className="admin-intro-poster-preview">
            <img
              src={previewUrl || posterUrl}
              alt="Introduction video poster preview"
            />
            {previewUrl && <span>New poster preview</span>}
          </div>
        )}

        <div className="admin-intro-poster-upload">
          <label htmlFor={`intro-poster-${section}`}>Choose Poster Image</label>

          <input
            id={`intro-poster-${section}`}
            type="file"
            accept="image/*"
            onChange={handlePosterChange}
          />

          <button
            type="button"
            onClick={handlePosterUpload}
            disabled={!selectedPoster || uploading || !hasSavedVideo}
          >
            {uploading ? "Uploading..." : "Upload Poster"}
          </button>

          {!hasSavedVideo && (
            <p className="admin-intro-poster-notice">
              Save the introduction video before uploading a poster.
            </p>
          )}

          <p className="admin-intro-poster-hint">Maximum image size: 5MB.</p>
        </div>
      </div>

      {toast && (
        <div className="admin-intro-video-toast">
          <p>{toast}</p>
          <button
            type="button"
            onClick={() => setToast("")}
            aria-label="Close notification"
          >
            ×
          </button>
        </div>
      )}
    </section>
  );
}

export default AdminIntroVideo;

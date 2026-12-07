import { useContext } from "react";
import { useNavigate, NavLink, useLocation } from "react-router-dom";
import api from "../../api/axios";
import { AdminContext } from "../../context/AdminContext";
import AdminOverview from "./AdminOverview";
import AdminEpisodes from "./AdminEpisodes";
import AdminHomeVideos from "./AdminHomeVideos";
import AdminIntroVideo from "./AdminIntroVideo";
import AdminSubscribers from "./AdminSubscribers";
import AdminNewsletterBroadcast from "./AdminNewsletterBroadcast";
import AdminSettings from "./AdminSettings";
import "./AdminDashboard.css";

function AdminDashboard() {
  const navigate = useNavigate();
  const { admin, setAdmin } = useContext(AdminContext);
  const location = useLocation();

  const handleLogout = async () => {
    try {
      await api.post("/admin/logout");
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setAdmin(null);
      navigate("/admin/login");
    }
  };

  const pageTitles = {
    "/admin/settings": "Account Settings",
    "/admin/subscribers": "Subscribers",
    "/admin/newsletter": "Newsletter Broadcast",
    "/admin/episodes": "Episodes",
    "/admin/home-videos": "Home Videos",
    "/admin/home-intro-video": "Home Introduction Video",
    "/admin/episodes-intro-video": "Episodes Introduction Video",
  };

  return (
    <div className="admin-dashboard">
      <aside className="admin-sidebar">
        <h2>The Onaolapo</h2>
        <p>Admin Panel</p>

        <nav>
          <NavLink to="/admin/dashboard">Overview</NavLink>
          <NavLink to="/admin/episodes">Episodes</NavLink>
          <NavLink to="/admin/home-videos">Home Videos</NavLink>
          <NavLink to="/admin/home-intro-video">
            Home Introduction Video
          </NavLink>
          <NavLink to="/admin/episodes-intro-video">
            Episodes Introduction Video
          </NavLink>
          <NavLink to="/admin/subscribers">Subscribers</NavLink>
          <NavLink to="/admin/newsletter">Newsletter Broadcast</NavLink>
          <NavLink to="/admin/settings">Settings</NavLink>
        </nav>

        <button className="admin-logout" onClick={handleLogout}>
          Logout
        </button>
      </aside>

      <main className="admin-main">
        <header className="admin-header">
          <div>
            <p>Welcome back</p>
            <h1>{pageTitles[location.pathname] || "Dashboard Overview"}</h1>
            <p>{admin?.email}</p>
          </div>
        </header>

        {location.pathname === "/admin/episodes" ? (
          <AdminEpisodes />
        ) : location.pathname === "/admin/home-videos" ? (
          <AdminHomeVideos />
        ) : location.pathname === "/admin/home-intro-video" ? (
          <AdminIntroVideo section="home" title="Home Introduction Video" />
        ) : location.pathname === "/admin/episodes-intro-video" ? (
          <AdminIntroVideo
            section="episodes"
            title="Episodes Introduction Video"
          />
        ) : location.pathname === "/admin/subscribers" ? (
          <AdminSubscribers />
        ) : location.pathname === "/admin/newsletter" ? (
          <AdminNewsletterBroadcast />
        ) : location.pathname === "/admin/settings" ? (
          <AdminSettings />
        ) : (
          <AdminOverview />
        )}
      </main>
    </div>
  );
}

export default AdminDashboard;

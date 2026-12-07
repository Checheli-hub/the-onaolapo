import { useContext, useEffect, useState } from "react";
import api from "../../api/axios";
import { AdminContext } from "../../context/AdminContext";
import "./AdminSettings.css";

function AdminSettings() {
  const { admin } = useContext(AdminContext);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => {
      setToast(null);
    }, 4000);

    return () => clearTimeout(timer);
  }, [toast]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (newPassword.length < 8) {
      setToast({
        type: "error",
        message: "New password must be at least 8 characters.",
      });
      return;
    }

    if (newPassword !== confirmPassword) {
      setToast({
        type: "error",
        message: "Your new passwords do not match.",
      });
      return;
    }

    setLoading(true);
    setToast(null);

    try {
      const response = await api.put("/admin/change-password", {
        currentPassword,
        newPassword,
      });

      setToast({
        type: "success",
        message: response.data.message || "Password changed successfully.",
      });

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (error) {
      setToast({
        type: "error",
        message:
          error.response?.data?.message ||
          "Unable to change password. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="admin-settings">
      <div className="settings-heading">
        <h2>Account Settings</h2>
        <p>Manage your account information and security.</p>
      </div>

      {toast && (
        <div className={`settings-toast ${toast.type}`} role="status">
          <span>{toast.message}</span>
          <button type="button" onClick={() => setToast(null)}>
            ×
          </button>
        </div>
      )}

      <div className="settings-card">
        <div className="settings-card-heading">
          <h3>Account Information</h3>
          <p>Your registered administrator account.</p>
        </div>

        <div className="settings-email">
          <label htmlFor="admin-email">Admin Email</label>
          <input
            id="admin-email"
            type="email"
            value={admin?.email || ""}
            readOnly
          />
          <small>This email identifies your administrator account.</small>
        </div>
      </div>

      <div className="settings-card">
        <div className="settings-card-heading">
          <h3>Change Password</h3>
          <p>Update your password to keep your account secure.</p>
        </div>

        <form className="settings-form" onSubmit={handleSubmit}>
          <div className="settings-field">
            <label htmlFor="current-password">Current Password</label>
            <input
              id="current-password"
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Enter your current password"
              autoComplete="current-password"
              required
            />
          </div>

          <div className="settings-field">
            <label htmlFor="new-password">New Password</label>
            <input
              id="new-password"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Enter your new password"
              autoComplete="new-password"
              minLength={8}
              required
            />
            <small>Password must contain at least 8 characters.</small>
          </div>

          <div className="settings-field">
            <label htmlFor="confirm-password">Confirm New Password</label>
            <input
              id="confirm-password"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm your new password"
              autoComplete="new-password"
              minLength={8}
              required
            />
          </div>

          <button className="settings-submit" type="submit" disabled={loading}>
            {loading ? "Updating Password..." : "Update Password"}
          </button>
        </form>
      </div>

      <div className="settings-security">
        <h3>Account Security</h3>
        <p>
          Your password is securely hashed before being stored. Never share your
          administrator login details with anyone.
        </p>
      </div>
    </section>
  );
}

export default AdminSettings;

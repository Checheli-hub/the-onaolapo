import React, { createContext, useEffect, useState } from "react";
import api from "../api/axios";

export const AdminContext = createContext();

export function AdminProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    const checkAdminSession = async () => {
      try {
        const response = await api.get("/admin/me");
        setAdmin(response.data);
      } catch (error) {
        setAdmin(null);
      } finally {
        setAuthLoading(false);
      }
    };

    checkAdminSession();
  }, []);

  return (
    <AdminContext.Provider value={{ admin, setAdmin, authLoading }}>
      {children}
    </AdminContext.Provider>
  );
}

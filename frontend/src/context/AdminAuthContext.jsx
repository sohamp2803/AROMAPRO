import { useEffect, useMemo, useState } from "react";
import { adminLogin, adminLogout, fetchMe } from "../services/adminService.js";
import AdminAuthContext from "./adminAuthContext.js";

export function AdminAuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    fetchMe().then((me) => {
      setAdmin(me);
      setChecking(false);
    });
  }, []);

  const login = async (credentials) => {
    const account = await adminLogin(credentials);
    setAdmin(account);
    return account;
  };

  const logout = async () => {
    await adminLogout();
    setAdmin(null);
  };

  const value = useMemo(
    () => ({ admin, checking, login, logout }),
    [admin, checking],
  );

  return (
    <AdminAuthContext.Provider value={value}>
      {children}
    </AdminAuthContext.Provider>
  );
}

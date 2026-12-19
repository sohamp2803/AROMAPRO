import { useEffect } from "react";
import { Link, Outlet, useNavigate } from "react-router";
import { ExternalLink, LayoutDashboard, LogOut } from "lucide-react";
import { useAdminAuth } from "../../context/adminAuthContext.js";

function AdminLayout() {
  const { admin, checking, logout } = useAdminAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!checking && !admin) {
      navigate("/admin", { replace: true });
    }
  }, [admin, checking, navigate]);

  if (checking) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-neutral-50 text-sm font-semibold uppercase tracking-[0.14em] text-neutral-500">
        Checking session...
      </div>
    );
  }

  if (!admin) return null;

  async function handleLogout() {
    await logout();
    navigate("/admin", { replace: true });
  }

  return (
    <div className="min-h-dvh bg-neutral-100">
      <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 py-3 sm:px-8">
          <div className="flex items-center gap-4">
            <Link
              className="font-display text-lg font-bold uppercase tracking-[-0.04em] text-black sm:text-xl"
              to="/admin/dashboard"
            >
              AROMA
              <span className="ml-0.5 font-normal text-neutral-500">
                PRO
              </span>{" "}
              Admin
            </Link>
            <span className="hidden items-center gap-1.5 rounded-full bg-black px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white sm:inline-flex">
              <LayoutDashboard size={12} />
              Dashboard
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <span className="hidden text-xs text-neutral-500 md:inline">
              {admin.email}
            </span>
            <Link
              className="inline-flex items-center gap-1.5 border border-neutral-300 px-3 py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-black transition hover:border-black"
              to="/"
              target="_blank"
              rel="noreferrer"
            >
              <ExternalLink size={13} />
              View Site
            </Link>
            <button
              className="inline-flex items-center gap-1.5 bg-black px-3 py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-white transition hover:bg-neutral-800"
              onClick={handleLogout}
              type="button"
            >
              <LogOut size={13} />
              Logout
            </button>
          </div>
        </div>
      </header>

      <Outlet />
    </div>
  );
}

export default AdminLayout;

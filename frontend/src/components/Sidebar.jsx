import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import {
  Home,
  AlertTriangle,
  FileText,
  Gift,
  Leaf,
  User,
  PlusCircle,
  Building2,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import API from "../services/api";

function Sidebar() {
  const { t } = useTranslation();
  const [currentUser, setCurrentUser] = useState(null);
  const [reportsCount, setReportsCount] = useState(0);

  useEffect(() => {
    const fetchSidebarData = async () => {
      try {
        const [userRes, reportsRes] = await Promise.all([
          API.get("/auth/me"),
          API.get("/reports/my-reports"),
        ]);

        setCurrentUser(userRes.data.user);
        setReportsCount(reportsRes.data.reports?.length || 0);
        localStorage.setItem("currentUser", JSON.stringify(userRes.data.user));
      } catch (error) {
        console.error("Sidebar fetch error:", error);
      }
    };

    fetchSidebarData();
  }, []);

  const navItems = [
    { name: t("dashboard"), path: "/dashboard", icon: Home, badge: null },
    {
      name: t("alerts"),
      path: "/alerts",
      icon: AlertTriangle,
      badge: reportsCount > 0 ? String(reportsCount) : null,
    },
    {
      name: t("reports"),
      path: "/reports",
      icon: FileText,
      badge: reportsCount > 0 ? String(reportsCount) : null,
    },
    {
      name: t("submitReportPage"),
      path: "/submit-report",
      icon: PlusCircle,
      badge: null,
    },
    {
      name: t("rewards"),
      path: "/rewards",
      icon: Gift,
      badge:
        currentUser && typeof currentUser.points === "number"
          ? String(currentUser.points)
          : null,
    },
    {
      name: t("government"),
      path: "/government-dashboard",
      icon: Building2,
      badge: null,
    },
    { name: t("profile"), path: "/profile", icon: User, badge: null },
  ];

  return (
    <aside className="w-64 min-h-screen bg-white border-r border-slate-200 p-6">
      <div className="flex items-center gap-3 mb-10">
        <div className="w-11 h-11 rounded-2xl bg-teal-100 flex items-center justify-center">
          <Leaf className="text-teal-700" size={22} />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-teal-700">Eco-Sense</h2>
          <p className="text-xs text-slate-400">{t("aiPlatform")}</p>
        </div>
      </div>

      <nav className="space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center justify-between px-4 py-3 rounded-xl transition ${
                  isActive
                    ? "bg-teal-700 text-white shadow-md"
                    : "text-slate-600 hover:bg-slate-100"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <div className="flex items-center gap-3">
                    <Icon size={18} />
                    <span className="font-medium">{item.name}</span>
                  </div>

                  {item.badge && (
                    <span
                      className={`text-xs font-semibold px-2 py-1 rounded-full ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}

export default Sidebar;
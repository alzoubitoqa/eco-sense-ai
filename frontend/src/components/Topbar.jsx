import { useEffect, useState } from "react";
import { Bell, Search, UserCircle2, Languages } from "lucide-react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import API from "../services/api";

function Topbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { t, i18n } = useTranslation();
  const [alertsCount, setAlertsCount] = useState(0);

  const currentUser =
    JSON.parse(localStorage.getItem("currentUser")) || null;

  useEffect(() => {
    const fetchAlertsCount = async () => {
      try {
        const res = await API.get("/dashboard");
        setAlertsCount(res.data.alerts || 0);
      } catch (error) {
        setAlertsCount(0);
      }
    };

    fetchAlertsCount();
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("currentUser");
    localStorage.removeItem("token");
    navigate("/");
  };

  const toggleLanguage = () => {
    const newLang = i18n.language === "en" ? "ar" : "en";
    i18n.changeLanguage(newLang);
    localStorage.setItem("language", newLang);
    document.documentElement.lang = newLang;
    document.documentElement.dir = newLang === "ar" ? "rtl" : "ltr";
  };

  const handleNotificationsClick = () => {
    navigate("/alerts");
  };

  const pageData = {
    "/dashboard": {
      title: t("dashboard"),
      subtitle: currentUser
        ? `${t("topbarDashboardSubtitle")} — ${currentUser.fullName}`
        : t("topbarDashboardSubtitle"),
    },
    "/alerts": {
      title: t("alerts"),
      subtitle: t("topbarAlertsSubtitle"),
    },
    "/reports": {
      title: t("reports"),
      subtitle: t("topbarReportsSubtitle"),
    },
    "/rewards": {
      title: t("rewards"),
      subtitle: t("topbarRewardsSubtitle"),
    },
    "/profile": {
      title: t("profile"),
      subtitle: t("topbarProfileSubtitle"),
    },
    "/submit-report": {
      title: t("submitReportPage"),
      subtitle: t("topbarSubmitReportSubtitle"),
    },
    "/government-dashboard": {
      title: t("governmentDashboard"),
      subtitle: t("topbarGovernmentSubtitle"),
    },
  };

  const currentPage = pageData[location.pathname] || {
    title: "Eco-Sense AI",
    subtitle: "Smart environmental monitoring platform.",
  };

  return (
    <div className="flex items-center justify-between mb-6 gap-4">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">
          {currentPage.title}
        </h1>
        <p className="text-slate-500 mt-1">{currentPage.subtitle}</p>
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={toggleLanguage}
          className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-3 py-2 hover:bg-slate-50 transition"
        >
          <Languages size={18} className="text-slate-600" />
          <span className="text-sm font-medium text-slate-700">
            {i18n.language === "en" ? "AR" : "EN"}
          </span>
        </button>

        <div className="hidden md:flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-3 py-2">
          <Search size={18} className="text-slate-400" />
          <input
            type="text"
            placeholder={t("searchPlaceholder")}
            className="outline-none text-sm bg-transparent"
          />
        </div>

        <div className="relative">
          <button
            onClick={handleNotificationsClick}
            className="w-11 h-11 rounded-xl bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition"
          >
            <Bell size={18} className="text-slate-600" />
          </button>

          {alertsCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] min-w-[18px] h-[18px] px-1 rounded-full flex items-center justify-center">
              {alertsCount}
            </span>
          )}
        </div>

        <Link
          to="/profile"
          className="flex items-center gap-3 bg-white border border-slate-200 rounded-xl px-3 py-2 hover:bg-slate-50 transition"
        >
          <UserCircle2 size={20} className="text-slate-600" />
          <span className="text-sm font-medium text-slate-700 hidden md:block">
            {currentUser?.fullName || t("user")}
          </span>
        </Link>

        <button
          onClick={handleLogout}
          className="bg-red-50 text-red-600 border border-red-100 px-4 py-2 rounded-xl text-sm font-medium hover:bg-red-100 transition"
        >
          {t("logout")}
        </button>
      </div>
    </div>
  );
}

export default Topbar;
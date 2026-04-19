import { useEffect, useState } from "react";
import { AlertTriangle, Droplets, Zap, BellRing } from "lucide-react";
import { useTranslation } from "react-i18next";
import API from "../services/api";

function Alerts() {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language === "ar";
  const [alertsData, setAlertsData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        const res = await API.get("/dashboard");
        setAlertsData(res.data.smartAlerts || []);
      } catch (error) {
        console.error("Alerts fetch error:", error);
        setAlertsData([]);
      } finally {
        setLoading(false);
      }
    };

    fetchAlerts();
  }, []);

  const getIconByType = (type) => {
    if (type === "critical") return Droplets;
    if (type === "warning") return Zap;
    return BellRing;
  };

  const getStyleByType = (type) => {
    if (type === "critical") {
      return {
        bg: "bg-red-50",
        border: "border-red-100",
        titleColor: "text-red-600",
        badge: "bg-red-100 text-red-700",
      };
    }

    if (type === "warning") {
      return {
        bg: "bg-amber-50",
        border: "border-amber-100",
        titleColor: "text-amber-600",
        badge: "bg-amber-100 text-amber-700",
      };
    }

    return {
      bg: "bg-blue-50",
      border: "border-blue-100",
      titleColor: "text-blue-600",
      badge: "bg-blue-100 text-blue-700",
    };
  };

  const getTranslatedType = (type) => {
    if (type === "critical") return t("critical");
    if (type === "warning") return t("warning");
    return t("info");
  };

  const getAlertTitle = (id, fallback) => {
    if (id.startsWith("alert-water")) return t("possibleWaterLeakDetected");
    if (id.startsWith("alert-electricity")) return t("energyUsageAboveAverage");
    if (id.startsWith("alert-report")) return t("newCitizenReportAvailable");
    if (id.startsWith("alert-volume")) return t("highReportingActivityDetected");
    if (id.startsWith("alert-risk")) return t("highEnvironmentalRiskScore");
    if (id.startsWith("alert-stable")) return t("systemStatusNormal");
    return fallback;
  };

  const getAlertDesc = (id, fallback) => {
    if (id.startsWith("alert-water")) return t("possibleWaterLeakDetectedDesc");
    if (id.startsWith("alert-electricity")) return t("energyUsageAboveAverageDesc");
    if (id.startsWith("alert-report")) return t("newCitizenReportAvailableDesc");
    if (id.startsWith("alert-volume")) return t("highReportingActivityDetectedDesc");
    if (id.startsWith("alert-risk")) return t("highEnvironmentalRiskScoreDesc");
    if (id.startsWith("alert-stable")) return t("systemStatusNormalDesc");
    return fallback;
  };

  const criticalCount = alertsData.filter((alert) => alert.type === "critical").length;
  const warningCount = alertsData.filter((alert) => alert.type === "warning").length;
  const infoCount = alertsData.filter((alert) => alert.type === "info").length;

  if (loading) {
    return (
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
        <p className={isArabic ? "text-right" : ""}>{t("loadingAlerts")}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-2xl p-6 border shadow-sm bg-red-50 border-red-100">
          <p className="text-slate-500 text-sm">{t("criticalAlerts")}</p>
          <h3 className="text-3xl font-bold mt-2 text-red-600">{criticalCount}</h3>
        </div>

        <div className="rounded-2xl p-6 border shadow-sm bg-amber-50 border-amber-100">
          <p className="text-slate-500 text-sm">{t("warnings")}</p>
          <h3 className="text-3xl font-bold mt-2 text-amber-600">{warningCount}</h3>
        </div>

        <div className="rounded-2xl p-6 border shadow-sm bg-blue-50 border-blue-100">
          <p className="text-slate-500 text-sm">{t("info")}</p>
          <h3 className="text-3xl font-bold mt-2 text-blue-600">{infoCount}</h3>
        </div>
      </section>

      <section className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
        <div
          className={`flex items-center gap-3 mb-6 ${
            isArabic ? "justify-end text-right" : "justify-start text-left"
          }`}
        >
          <div className="w-11 h-11 rounded-2xl bg-red-50 flex items-center justify-center">
            <AlertTriangle className="text-red-600" size={22} />
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-800">
              {t("activeAlerts")}
            </h2>
            <p className="text-slate-500 text-sm">
              {t("activeAlertsSubtitle")}
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {alertsData.length > 0 ? (
            alertsData.map((alert) => {
              const Icon = getIconByType(alert.type);
              const styles = getStyleByType(alert.type);

              return (
                <div
                  key={alert.id}
                  className={`rounded-2xl p-5 border ${styles.bg} ${styles.border}`}
                >
                  <div
                    className={`flex items-start justify-between gap-4 ${
                      isArabic ? "flex-row-reverse text-right" : "text-left"
                    }`}
                  >
                    <div
                      className={`flex items-start gap-4 ${
                        isArabic ? "flex-row-reverse" : ""
                      }`}
                    >
                      <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center border border-slate-200">
                        <Icon className={styles.titleColor} size={22} />
                      </div>

                      <div>
                        <h3 className={`font-semibold text-lg ${styles.titleColor}`}>
                          {getAlertTitle(alert.id, alert.title)}
                        </h3>
                        <p className="text-slate-500 mt-1 text-sm">
                          {getAlertDesc(alert.id, alert.description)}
                        </p>
                      </div>
                    </div>

                    <div className={isArabic ? "text-left" : "text-right"}>
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${styles.badge}`}
                      >
                        {getTranslatedType(alert.type)}
                      </span>
                      <p className="text-slate-400 text-xs mt-2">{t("justNow")}</p>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <p className={`text-slate-500 ${isArabic ? "text-right" : ""}`}>
              {t("systemStatusNormalDesc")}
            </p>
          )}
        </div>
      </section>
    </div>
  );
}

export default Alerts;
import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  Droplets,
  Zap,
  AlertTriangle,
  Gift,
  FileText,
  BellRing,
  TrendingUp,
  Activity,
  Lightbulb,
  ShieldAlert,
  Waves,
  Sparkles,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import API from "../services/api";

function Dashboard() {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language === "ar";

  const [dashboardData, setDashboardData] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [dashboardRes, userRes] = await Promise.all([
          API.get("/dashboard"),
          API.get("/auth/me"),
        ]);

        setDashboardData(dashboardRes.data);
        setCurrentUser(userRes.data.user);
      } catch (error) {
        console.error("Dashboard fetch error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const stats = [
    {
      title: t("waterUsage"),
      value: dashboardData ? `${dashboardData.water} L` : "--",
      subtitle: t("todayMonitoredUsage"),
      color: "text-teal-700",
      icon: Droplets,
      bg: "bg-teal-50",
    },
    {
      title: t("electricity"),
      value: dashboardData ? `${dashboardData.electricity} kWh` : "--",
      subtitle: t("currentDailyConsumption"),
      color: "text-blue-600",
      icon: Zap,
      bg: "bg-blue-50",
    },
    {
      title: t("activeAlerts"),
      value: dashboardData ? `${dashboardData.alerts}` : "--",
      subtitle: t("potentialAbnormalActivity"),
      color: "text-red-500",
      icon: AlertTriangle,
      bg: "bg-red-50",
    },
    {
      title: t("rewardPoints"),
      value: currentUser ? `${currentUser.points || 0}` : "--",
      subtitle: t("citizenEngagementPoints"),
      color: "text-amber-500",
      icon: Gift,
      bg: "bg-amber-50",
    },
  ];

  const quickActions = [
    {
      title: t("submitReport"),
      description: t("submitReportDesc"),
      icon: FileText,
      bg: "bg-teal-50",
      color: "text-teal-700",
    },
    {
      title: t("viewAlerts"),
      description: t("viewAlertsDesc"),
      icon: BellRing,
      bg: "bg-red-50",
      color: "text-red-600",
    },
    {
      title: t("trackRewards"),
      description: t("trackRewardsDesc"),
      icon: Gift,
      bg: "bg-amber-50",
      color: "text-amber-600",
    },
  ];

  const getStatusLabel = (status) => {
    if (status === "Stable") return t("stable");
    if (status === "Needs Attention") return t("needsAttention");
    if (status === "Active Monitoring") return t("activeMonitoring");
    if (status === "Engaged User") return t("engagedUser");
    return status;
  };

  const insights = [
    {
      title: t("consumptionTrend"),
      value:
        dashboardData && dashboardData.alerts >= 3 ? "+12%" : "+5%",
      subtitle: t("increaseComparedToLastWeek"),
      icon: TrendingUp,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      title: t("systemHealth"),
      value: getStatusLabel(dashboardData?.systemSummary?.status || "Stable"),
      subtitle:
        dashboardData?.systemSummary?.description ||
        t("monitoringServicesNormal"),
      icon: Activity,
      color:
        dashboardData?.alerts >= 3
          ? "text-amber-600"
          : "text-emerald-600",
      bg:
        dashboardData?.alerts >= 3
          ? "bg-amber-50"
          : "bg-emerald-50",
    },
  ];

  const getAlertStyles = (type) => {
    if (type === "critical") {
      return { box: "bg-red-50 border-red-100", text: "text-red-600" };
    }
    if (type === "warning") {
      return { box: "bg-amber-50 border-amber-100", text: "text-amber-600" };
    }
    return { box: "bg-blue-50 border-blue-100", text: "text-blue-600" };
  };

  const getRecommendationStyles = (priority) => {
    if (priority === "high") return "border-red-200 bg-red-50";
    if (priority === "medium") return "border-amber-200 bg-amber-50";
    return "border-emerald-200 bg-emerald-50";
  };

  const getRiskStyles = (level) => {
    if (level === "High") {
      return { bg: "bg-red-50 border-red-200", text: "text-red-700" };
    }
    if (level === "Medium") {
      return { bg: "bg-amber-50 border-amber-200", text: "text-amber-700" };
    }
    return { bg: "bg-emerald-50 border-emerald-200", text: "text-emerald-700" };
  };

  const getRiskLabel = (level) => {
    if (level === "High") return t("highRisk");
    if (level === "Medium") return t("mediumRisk");
    return t("lowRisk");
  };

  const getRecommendationTitle = (id) => {
    if (id === "rec-water-1") return t("inspectWaterLines");
    if (id === "rec-energy-1") return t("reduceElectricityUse");
    if (id === "rec-report-1") return t("reviewRepeatedLocations");
    if (id === "rec-risk-1") return t("prioritizeInspection");
    return t("maintainCurrentUsage");
  };

  const getRecommendationDesc = (id) => {
    if (id === "rec-water-1") return t("inspectWaterLinesDesc");
    if (id === "rec-energy-1") return t("reduceElectricityUseDesc");
    if (id === "rec-report-1") return t("reviewRepeatedLocationsDesc");
    if (id === "rec-risk-1") return t("prioritizeInspectionDesc");
    return t("maintainCurrentUsageDesc");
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

  if (loading) {
    return (
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
        <p>{t("loadingDashboard")}</p>
      </div>
    );
  }

  const riskStyles = getRiskStyles(dashboardData?.risk?.level);

  return (
    <div className="space-y-6">
      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {stats.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm"
            >
              <div className="flex items-start justify-between">
                <div className={isArabic ? "text-right" : ""}>
                  <p className="text-slate-500 text-sm">{item.title}</p>
                  <h3 className={`text-3xl font-bold mt-2 ${item.color}`}>
                    {item.value}
                  </h3>
                  <p className="text-slate-400 text-sm mt-2">{item.subtitle}</p>
                </div>
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${item.bg}`}>
                  <Icon className={item.color} size={22} />
                </div>
              </div>
            </div>
          );
        })}
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className={`rounded-2xl border p-6 shadow-sm ${riskStyles.bg}`}>
          <div className={`flex items-center gap-3 ${isArabic ? "flex-row-reverse text-right" : ""}`}>
            <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center">
              <ShieldAlert className={riskStyles.text} size={22} />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-slate-800">
                {t("aiRiskScore")}
              </h2>
              <p className={`text-3xl font-bold mt-2 ${riskStyles.text}`}>
                {dashboardData?.risk?.score ?? "--"}%
              </p>
              <p className={`text-sm mt-1 ${riskStyles.text}`}>
                {getRiskLabel(dashboardData?.risk?.level || "Low")}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <div className={`flex items-center gap-3 ${isArabic ? "flex-row-reverse text-right" : ""}`}>
            <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center">
              <Waves className="text-blue-600" size={22} />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-slate-800">
                {t("estimatedWaterSaved")}
              </h2>
              <p className="text-3xl font-bold text-blue-600 mt-2">
                {dashboardData?.impactMetrics?.estimatedWaterSaved ?? 0} L
              </p>
              <p className="text-sm text-slate-500 mt-1">
                {t("basedOnUserParticipation")}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <div className={`flex items-center gap-3 ${isArabic ? "flex-row-reverse text-right" : ""}`}>
            <div className="w-12 h-12 rounded-2xl bg-purple-50 flex items-center justify-center">
              <Sparkles className="text-purple-600" size={22} />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-slate-800">
                {t("citizenContribution")}
              </h2>
              <p className="text-3xl font-bold text-purple-600 mt-2">
                {dashboardData?.impactMetrics?.citizenContribution ?? 0}%
              </p>
              <p className="text-sm text-slate-500 mt-1">
                {t("sustainabilityEngagementScore")}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h2 className={`text-xl font-semibold text-slate-800 mb-4 ${isArabic ? "text-right" : ""}`}>
            {t("consumptionOverview")}
          </h2>

          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={dashboardData?.trend || []}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="water" stroke="#0F766E" strokeWidth={3} />
                <Line type="monotone" dataKey="electricity" stroke="#0EA5E9" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h2 className={`text-xl font-semibold text-slate-800 mb-4 ${isArabic ? "text-right" : ""}`}>
            {t("recentAlerts")}
          </h2>

          <div className="space-y-4">
            {dashboardData?.smartAlerts?.map((alert) => {
              const styles = getAlertStyles(alert.type);
              return (
                <div key={alert.id} className={`p-4 rounded-xl border ${styles.box}`}>
                  <p className={`font-medium ${styles.text}`}>
                    {getAlertTitle(alert.id, alert.title)}
                  </p>
                  <p className="text-sm text-slate-500 mt-1">
                    {getAlertDesc(alert.id, alert.description)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h2 className={`text-xl font-semibold text-slate-800 mb-4 ${isArabic ? "text-right" : ""}`}>
            {t("quickActions")}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <div
                  key={action.title}
                  className="rounded-2xl border border-slate-200 p-5 bg-slate-50 hover:bg-slate-100 transition cursor-pointer"
                >
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${action.bg}`}>
                    <Icon className={action.color} size={22} />
                  </div>
                  <h3 className="font-semibold text-slate-800">{action.title}</h3>
                  <p className="text-sm text-slate-500 mt-2">{action.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h2 className={`text-xl font-semibold text-slate-800 mb-4 ${isArabic ? "text-right" : ""}`}>
            {t("insights")}
          </h2>

          <div className="space-y-4">
            {insights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 p-4 bg-slate-50"
                >
                  <div className={`flex items-start gap-4 ${isArabic ? "flex-row-reverse text-right" : ""}`}>
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${item.bg}`}>
                      <Icon className={item.color} size={22} />
                    </div>
                    <div>
                      <p className="text-slate-500 text-sm">{item.title}</p>
                      <h3 className={`text-2xl font-bold mt-1 ${item.color}`}>{item.value}</h3>
                      <p className="text-sm text-slate-500 mt-1">{item.subtitle}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <div className={`flex items-center gap-3 mb-4 ${isArabic ? "flex-row-reverse text-right" : ""}`}>
            <div className="w-12 h-12 rounded-2xl bg-yellow-50 flex items-center justify-center">
              <Lightbulb className="text-yellow-600" size={22} />
            </div>
            <h2 className="text-xl font-semibold text-slate-800">
              {t("smartRecommendations")}
            </h2>
          </div>

          <div className="space-y-4">
            {dashboardData?.recommendations?.map((item) => (
              <div
                key={item.id}
                className={`rounded-2xl border p-4 ${getRecommendationStyles(item.priority)}`}
              >
                <p className="font-semibold text-slate-800">
                  {getRecommendationTitle(item.id)}
                </p>
                <p className="text-sm text-slate-600 mt-1">
                  {getRecommendationDesc(item.id)}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h2 className={`text-xl font-semibold text-slate-800 mb-4 ${isArabic ? "text-right" : ""}`}>
            {t("recentReportsTitle")}
          </h2>

          {dashboardData?.recentReports?.length > 0 ? (
            <div className="space-y-4">
              {dashboardData.recentReports.map((report) => (
                <div
                  key={report.id}
                  className="border border-slate-200 rounded-xl p-4 bg-slate-50"
                >
                  <p className="font-semibold text-slate-800">{report.issue}</p>
                  <p className="text-sm text-slate-500 mt-1">{report.location}</p>
                  <p className="text-xs text-slate-400 mt-2">
                    {new Date(report.createdAt).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className={`text-slate-500 ${isArabic ? "text-right" : ""}`}>
              {t("noRecentReports")}
            </p>
          )}
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
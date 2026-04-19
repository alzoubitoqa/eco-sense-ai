import { useEffect, useState } from "react";
import {
  Building2,
  FileText,
  Clock3,
  CheckCircle2,
  AlertTriangle,
  MapPin,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import API from "../services/api";

function GovernmentDashboard() {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language === "ar";
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllReports = async () => {
      try {
        const res = await API.get("/reports");
        setReports(res.data.reports || []);
      } catch (error) {
        console.error("Government dashboard fetch error:", error);
        setReports([]);
      } finally {
        setLoading(false);
      }
    };

    fetchAllReports();
  }, []);

  const handleStatusChange = async (reportId, newStatus) => {
    try {
      await API.patch(`/reports/${reportId}/status`, { status: newStatus });

      setReports((prev) =>
        prev.map((report) =>
          report.id === reportId ? { ...report, status: newStatus } : report
        )
      );
    } catch (error) {
      console.error("Status update error:", error);
      alert("Failed to update report status");
    }
  };

  const totalReports = reports.length;
  const pendingReports = reports.filter((r) => r.status === "Pending").length;
  const underReviewReports = reports.filter((r) => r.status === "Under Review").length;
  const resolvedReports = reports.filter((r) => r.status === "Resolved").length;

  const getStatusColor = (status) => {
    if (status === "Resolved") return "bg-emerald-100 text-emerald-700";
    if (status === "Under Review") return "bg-amber-100 text-amber-700";
    return "bg-blue-100 text-blue-700";
  };

  if (loading) {
    return (
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
        <p className={isArabic ? "text-right" : ""}>
          {t("loadingGovernmentDashboard")}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <div className={`flex items-center gap-3 mb-3 ${isArabic ? "justify-end" : ""}`}>
            <FileText className="text-teal-700" size={22} />
            <h3 className="font-semibold text-slate-800">{t("totalReports")}</h3>
          </div>
          <p className="text-3xl font-bold text-teal-700">{totalReports}</p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <div className={`flex items-center gap-3 mb-3 ${isArabic ? "justify-end" : ""}`}>
            <AlertTriangle className="text-blue-600" size={22} />
            <h3 className="font-semibold text-slate-800">{t("pending")}</h3>
          </div>
          <p className="text-3xl font-bold text-blue-600">{pendingReports}</p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <div className={`flex items-center gap-3 mb-3 ${isArabic ? "justify-end" : ""}`}>
            <Clock3 className="text-amber-600" size={22} />
            <h3 className="font-semibold text-slate-800">{t("underReview")}</h3>
          </div>
          <p className="text-3xl font-bold text-amber-600">{underReviewReports}</p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <div className={`flex items-center gap-3 mb-3 ${isArabic ? "justify-end" : ""}`}>
            <CheckCircle2 className="text-emerald-600" size={22} />
            <h3 className="font-semibold text-slate-800">{t("resolved")}</h3>
          </div>
          <p className="text-3xl font-bold text-emerald-600">{resolvedReports}</p>
        </div>
      </section>

      <section className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
        <div className={`flex items-center gap-3 mb-6 ${isArabic ? "flex-row-reverse text-right" : ""}`}>
          <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center">
            <Building2 className="text-slate-700" size={22} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-800">
              {t("governmentMonitoringDashboard")}
            </h2>
            <p className="text-slate-500 text-sm">
              {t("governmentMonitoringSubtitle")}
            </p>
          </div>
        </div>

        {reports.length === 0 ? (
          <p className={`text-slate-500 ${isArabic ? "text-right" : ""}`}>
            {t("noSubmittedReports")}
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className={`w-full border-separate border-spacing-y-3 ${isArabic ? "text-right" : "text-left"}`}>
              <thead>
                <tr className="text-slate-500 text-sm">
                  <th className="px-4">{t("reportId")}</th>
                  <th className="px-4">{t("issue")}</th>
                  <th className="px-4">{t("location")}</th>
                  <th className="px-4">{t("date")}</th>
                  <th className="px-4">{t("status")}</th>
                  <th className="px-4">{t("update")}</th>
                </tr>
              </thead>

              <tbody>
                {reports.map((report) => (
                  <tr key={report.id} className="bg-slate-50 border border-slate-200">
                    <td className="px-4 py-4 rounded-l-xl font-medium text-slate-700 align-top">
                      {report.id}
                    </td>

                    <td className="px-4 py-4 text-slate-700 align-top">
                      <div>
                        <p className="font-medium">{report.issue}</p>
                        <p className="text-xs text-slate-400 mt-1">
                          {t("submittedBy")}: {report.userName}
                        </p>
                        {report.description && (
                          <p className="text-sm text-slate-500 mt-2">
                            {report.description}
                          </p>
                        )}
                        {report.image && (
                          <img
                            src={report.image}
                            alt={t("evidenceImage")}
                            className="mt-3 w-24 h-24 object-cover rounded-lg border border-slate-200"
                          />
                        )}
                      </div>
                    </td>

                    <td className="px-4 py-4 text-slate-500 align-top">
                      <div className={`flex items-center gap-2 ${isArabic ? "justify-end" : ""}`}>
                        <MapPin size={16} className="text-slate-400" />
                        {report.location}
                      </div>
                    </td>

                    <td className="px-4 py-4 text-slate-500 align-top">
                      {new Date(report.createdAt).toLocaleDateString()}
                    </td>

                    <td className="px-4 py-4 align-top">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(report.status)}`}
                      >
                        {report.status === "Pending"
                          ? t("pending")
                          : report.status === "Under Review"
                          ? t("underReview")
                          : t("resolved")}
                      </span>
                    </td>

                    <td className="px-4 py-4 rounded-r-xl align-top">
                      <select
                        value={report.status}
                        onChange={(e) => handleStatusChange(report.id, e.target.value)}
                        className="border border-slate-300 rounded-lg px-3 py-2 bg-white"
                      >
                        <option value="Pending">{t("pending")}</option>
                        <option value="Under Review">{t("underReview")}</option>
                        <option value="Resolved">{t("resolved")}</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

export default GovernmentDashboard;
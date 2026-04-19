import { useEffect, useState } from "react";
import {
  UserCircle2,
  Mail,
  ShieldCheck,
  Award,
  FileText,
  Clock3,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import API from "../services/api";

function Profile() {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language === "ar";
  const [currentUser, setCurrentUser] = useState(null);
  const [reportsCount, setReportsCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const [userRes, reportsRes] = await Promise.all([
          API.get("/auth/me"),
          API.get("/reports/my-reports"),
        ]);

        setCurrentUser(userRes.data.user);
        setReportsCount(reportsRes.data.reports?.length || 0);
        localStorage.setItem("currentUser", JSON.stringify(userRes.data.user));
      } catch (error) {
        setCurrentUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) {
    return (
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
        <p className={isArabic ? "text-right" : ""}>{t("loadingProfile")}</p>
      </div>
    );
  }

  if (!currentUser) {
    return (
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
        <h2 className={`text-2xl font-bold text-slate-800 mb-4 ${isArabic ? "text-right" : ""}`}>
          {t("noUserDataFound")}
        </h2>
        <p className={`text-slate-500 ${isArabic ? "text-right" : ""}`}>
          {t("noUserDataText")}
        </p>
      </div>
    );
  }

  const latestActivity =
    currentUser.activity && currentUser.activity.length > 0
      ? currentUser.activity[0]
      : null;

  const rankLabel =
    (currentUser.points || 0) >= 150
      ? t("gold")
      : (currentUser.points || 0) >= 50
      ? t("silver")
      : t("bronze");

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
      <div className="xl:col-span-2 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
        <div className={`flex items-center gap-4 mb-8 ${isArabic ? "flex-row-reverse text-right" : ""}`}>
          <div className="w-20 h-20 rounded-3xl bg-teal-100 flex items-center justify-center">
            <UserCircle2 className="text-teal-700" size={40} />
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-800">
              {currentUser.fullName}
            </h2>
            <p className="text-slate-500 mt-1">{t("citizenUserAccount")}</p>
          </div>
        </div>

        <div className="space-y-5">
          <div className="rounded-2xl border border-slate-200 p-5 bg-slate-50">
            <div className={`flex items-center gap-3 mb-2 ${isArabic ? "justify-end" : ""}`}>
              <UserCircle2 className="text-slate-600" size={20} />
              <p className="font-medium text-slate-700">{t("fullNameLabel")}</p>
            </div>
            <p className={`text-slate-800 ${isArabic ? "text-right" : ""}`}>
              {currentUser.fullName}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 p-5 bg-slate-50">
            <div className={`flex items-center gap-3 mb-2 ${isArabic ? "justify-end" : ""}`}>
              <Mail className="text-slate-600" size={20} />
              <p className="font-medium text-slate-700">{t("emailAddressLabel")}</p>
            </div>
            <p className={`text-slate-800 ${isArabic ? "text-right" : ""}`}>
              {currentUser.email}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 p-5 bg-slate-50">
            <div className={`flex items-center gap-3 mb-2 ${isArabic ? "justify-end" : ""}`}>
              <ShieldCheck className="text-slate-600" size={20} />
              <p className="font-medium text-slate-700">{t("accountType")}</p>
            </div>
            <p className={`text-slate-800 ${isArabic ? "text-right" : ""}`}>
              {t("standardCitizenUser")}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
        <h3 className={`text-xl font-bold text-slate-800 mb-4 ${isArabic ? "text-right" : ""}`}>
          {t("accountSummary")}
        </h3>

        <div className="space-y-4">
          <div className="rounded-2xl bg-teal-50 border border-teal-100 p-4">
            <div className={`flex items-center gap-2 ${isArabic ? "justify-end" : ""}`}>
              <Award className="text-teal-700" size={18} />
              <p className={`text-sm text-slate-500 ${isArabic ? "text-right" : ""}`}>
                {t("savedUserId")}
              </p>
            </div>
            <p className={`text-lg font-semibold text-teal-700 mt-1 ${isArabic ? "text-right" : ""}`}>
              {currentUser.id}
            </p>
          </div>

          <div className="rounded-2xl bg-blue-50 border border-blue-100 p-4">
            <div className={`flex items-center gap-2 ${isArabic ? "justify-end" : ""}`}>
              <FileText className="text-blue-700" size={18} />
              <p className={`text-sm text-slate-500 ${isArabic ? "text-right" : ""}`}>
                {t("profileReportsCount")}
              </p>
            </div>
            <p className={`text-lg font-semibold text-blue-700 mt-1 ${isArabic ? "text-right" : ""}`}>
              {reportsCount}
            </p>
          </div>

          <div className="rounded-2xl bg-amber-50 border border-amber-100 p-4">
            <div className={`flex items-center gap-2 ${isArabic ? "justify-end" : ""}`}>
              <Award className="text-amber-600" size={18} />
              <p className={`text-sm text-slate-500 ${isArabic ? "text-right" : ""}`}>
                {t("profileRewardPoints")}
              </p>
            </div>
            <p className={`text-lg font-semibold text-amber-600 mt-1 ${isArabic ? "text-right" : ""}`}>
              {currentUser.points || 0}
            </p>
          </div>

          <div className="rounded-2xl bg-purple-50 border border-purple-100 p-4">
            <div className={`flex items-center gap-2 ${isArabic ? "justify-end" : ""}`}>
              <Award className="text-purple-600" size={18} />
              <p className={`text-sm text-slate-500 ${isArabic ? "text-right" : ""}`}>
                {t("currentRank")}
              </p>
            </div>
            <p className={`text-lg font-semibold text-purple-600 mt-1 ${isArabic ? "text-right" : ""}`}>
              {rankLabel}
            </p>
          </div>

          <div className="rounded-2xl bg-emerald-50 border border-emerald-100 p-4">
            <p className={`text-sm text-slate-500 ${isArabic ? "text-right" : ""}`}>
              {t("latestActivity")}
            </p>
            <p className={`text-base font-semibold text-emerald-700 mt-1 ${isArabic ? "text-right" : ""}`}>
              {latestActivity ? latestActivity.action : t("noActivityYet")}
            </p>
            {latestActivity && (
              <div className={`flex items-center gap-2 mt-2 text-sm text-slate-500 ${isArabic ? "justify-end" : ""}`}>
                <Clock3 size={14} />
                <span>{new Date(latestActivity.date).toLocaleDateString()}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
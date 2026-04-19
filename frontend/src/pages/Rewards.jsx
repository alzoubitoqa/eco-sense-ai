import { useEffect, useState } from "react";
import { Gift, Trophy, Star, BadgeCheck } from "lucide-react";
import { useTranslation } from "react-i18next";
import API from "../services/api";

function Rewards() {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language === "ar";
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCurrentUser = async () => {
      try {
        const res = await API.get("/auth/me");
        setUser(res.data.user);
        localStorage.setItem("currentUser", JSON.stringify(res.data.user));
      } catch (error) {
        console.error("Rewards fetch error:", error);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchCurrentUser();
  }, []);

  if (loading) {
    return (
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
        <p className={isArabic ? "text-right" : ""}>{t("loadingRewards")}</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
        <p className={isArabic ? "text-right" : ""}>{t("noUserDataAvailable")}</p>
      </div>
    );
  }

  const rankLabel =
    (user.points || 0) >= 150
      ? t("gold")
      : (user.points || 0) >= 50
      ? t("silver")
      : t("bronze");

  const rewardCards = [
    {
      title: t("totalPoints"),
      value: user.points || 0,
      icon: Star,
      color: "text-amber-500",
      bg: "bg-amber-50",
    },
    {
      title: t("completedReports"),
      value: user.activity?.length || 0,
      icon: BadgeCheck,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
    {
      title: t("currentRank"),
      value: rankLabel,
      icon: Trophy,
      color: "text-sky-600",
      bg: "bg-sky-50",
    },
  ];

  return (
    <div className="space-y-6">
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {rewardCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div className={isArabic ? "text-right" : ""}>
                  <p className="text-slate-500 text-sm">{card.title}</p>
                  <h3 className={`text-3xl font-bold mt-2 ${card.color}`}>
                    {card.value}
                  </h3>
                </div>
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${card.bg}`}>
                  <Icon className={card.color} size={24} />
                </div>
              </div>
            </div>
          );
        })}
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h2 className={`text-2xl font-bold text-slate-800 mb-6 ${isArabic ? "text-right" : ""}`}>
            {t("rewardsActivity")}
          </h2>

          <div className="space-y-4">
            {user.activity && user.activity.length > 0 ? (
              user.activity.map((activity, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between rounded-2xl border border-slate-200 p-4 bg-slate-50"
                >
                  <div className={isArabic ? "text-right" : ""}>
                    <p className="font-medium text-slate-800">{activity.action}</p>
                    <p className="text-sm text-slate-400 mt-1">
                      {new Date(activity.date).toLocaleDateString()}
                    </p>
                  </div>

                  <span className="text-emerald-600 font-semibold">
                    +{activity.points} points
                  </span>
                </div>
              ))
            ) : (
              <p className={isArabic ? "text-right text-slate-500" : "text-slate-500"}>
                {t("noActivityYet")}
              </p>
            )}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <div className={`flex items-center gap-3 mb-4 ${isArabic ? "justify-end" : ""}`}>
            <div className="w-12 h-12 rounded-2xl bg-teal-50 flex items-center justify-center">
              <Gift className="text-teal-700" size={22} />
            </div>
            <div className={isArabic ? "text-right" : ""}>
              <h3 className="text-xl font-bold text-slate-800">{t("nextRewardGoal")}</h3>
              <p className="text-sm text-slate-500">{t("reach300Points")}</p>
            </div>
          </div>

          <div className="w-full bg-slate-100 rounded-full h-4 mb-3">
            <div
              className="bg-teal-700 h-4 rounded-full"
              style={{ width: `${Math.min(((user.points || 0) / 300) * 100, 100)}%` }}
            ></div>
          </div>

          <p className={`text-sm text-slate-500 mb-6 ${isArabic ? "text-right" : ""}`}>
            {user.points || 0} / 300 points
          </p>

          <div className="rounded-2xl bg-teal-50 border border-teal-100 p-4">
            <p className={`font-semibold text-teal-700 ${isArabic ? "text-right" : ""}`}>
              {t("rewardPreview")}
            </p>
            <p className={`text-sm text-slate-600 mt-2 ${isArabic ? "text-right" : ""}`}>
              {t("rewardPreviewText")}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Rewards;
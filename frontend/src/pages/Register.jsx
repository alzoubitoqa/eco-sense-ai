import { useState } from "react";
import { Mail, Lock, User, Leaf } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import API from "../services/api";

function Register() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const isArabic = i18n.language === "ar";

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));

    if (errorMessage) setErrorMessage("");
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!formData.fullName || !formData.email || !formData.password) {
      setErrorMessage(t("pleaseFillAllFields"));
      return;
    }

    try {
      setLoading(true);
      setErrorMessage("");

      const res = await API.post("/auth/register", {
        fullName: formData.fullName.trim(),
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem(
        "currentUser",
        JSON.stringify(res.data.user)
      );
      localStorage.setItem("isLoggedIn", "true");

      navigate("/dashboard");
    } catch (error) {
      console.error("Registration error:", error);

      setErrorMessage(
        error.response?.data?.message ||
          error.response?.data?.error ||
          t("registrationFailed")
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={`min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-slate-100 ${
        isArabic ? "lg:[direction:rtl]" : ""
      }`}
    >
      <div className="bg-teal-700 text-white px-10 py-14 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-3 mb-10">
            <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center">
              <Leaf size={28} />
            </div>

            <div>
              <h1 className="text-4xl font-bold">Eco-Sense AI</h1>
              <p className="text-white/80 mt-1">{t("aiPlatform")}</p>
            </div>
          </div>

          <h2 className="text-3xl font-bold leading-snug max-w-xl">
            {t("registerHeroTitle")}
          </h2>

          <p className="mt-6 text-lg text-white/90 max-w-2xl leading-8">
            {t("registerHeroText")}
          </p>
        </div>

        <div className="rounded-3xl border border-white/15 bg-white/10 backdrop-blur-sm p-6 mt-10">
          <h3 className="text-xl font-semibold mb-3">
            {t("joinPlatform")}
          </h3>

          <p className="text-white/85 leading-7">
            {t("joinPlatformText")}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-center px-6 py-10">
        <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-slate-200 p-8">
          <div className={`text-center ${isArabic ? "text-right" : ""}`}>
            <div className="w-16 h-16 rounded-3xl bg-teal-100 flex items-center justify-center mx-auto mb-6">
              <Leaf className="text-teal-700" size={30} />
            </div>

            <h2 className="text-4xl font-bold text-slate-800">
              {t("createAccount")}
            </h2>

            <p className="text-slate-500 mt-3 text-lg">
              {t("registerToStart")}
            </p>
          </div>

          {errorMessage && (
            <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-red-700 text-sm">
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleRegister} className="mt-8 space-y-5">
            <div>
              <label
                className={`block text-sm font-medium text-slate-700 mb-2 ${
                  isArabic ? "text-right" : ""
                }`}
              >
                {t("fullNameLabel")}
              </label>

              <div className="flex items-center gap-3 border border-slate-300 rounded-2xl px-4 py-3 focus-within:ring-2 focus-within:ring-teal-500">
                <User className="text-slate-400" size={18} />

                <input
                  type="text"
                  name="fullName"
                  placeholder={t("enterYourFullName")}
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full outline-none bg-transparent"
                  autoComplete="name"
                  required
                />
              </div>
            </div>

            <div>
              <label
                className={`block text-sm font-medium text-slate-700 mb-2 ${
                  isArabic ? "text-right" : ""
                }`}
              >
                {t("emailAddressLabel")}
              </label>

              <div className="flex items-center gap-3 border border-slate-300 rounded-2xl px-4 py-3 focus-within:ring-2 focus-within:ring-teal-500">
                <Mail className="text-slate-400" size={18} />

                <input
                  type="email"
                  name="email"
                  placeholder={t("enterYourEmail")}
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full outline-none bg-transparent"
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            <div>
              <label
                className={`block text-sm font-medium text-slate-700 mb-2 ${
                  isArabic ? "text-right" : ""
                }`}
              >
                {t("password")}
              </label>

              <div className="flex items-center gap-3 border border-slate-300 rounded-2xl px-4 py-3 focus-within:ring-2 focus-within:ring-teal-500">
                <Lock className="text-slate-400" size={18} />

                <input
                  type="password"
                  name="password"
                  placeholder={t("enterYourPassword")}
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full outline-none bg-transparent"
                  autoComplete="new-password"
                  minLength={6}
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-teal-700 hover:bg-teal-800 text-white font-semibold py-3.5 rounded-2xl transition disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? t("creatingAccount") : t("createAccount")}
            </button>
          </form>

          <p className="text-center text-slate-500 mt-6">
            {t("alreadyHaveAccount")}{" "}
            <Link
              to="/"
              className="text-teal-700 font-semibold hover:underline"
            >
              {t("login")}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;
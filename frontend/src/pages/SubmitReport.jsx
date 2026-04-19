import { useState } from "react";
import { useTranslation } from "react-i18next";
import API from "../services/api";

function SubmitReport() {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language === "ar";

  const [formData, setFormData] = useState({
    issue: "",
    location: "",
    description: "",
    image: "",
  });

  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData((prev) => ({
        ...prev,
        image: reader.result,
      }));
      setPreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { issue, location, description } = formData;

    if (!issue || !location || !description) {
      alert(t("pleaseFillAllFields"));
      return;
    }

    try {
      setLoading(true);
      const res = await API.post("/reports", formData);

      setSuccessMessage(res.data.message || t("reportSubmittedSuccessfully"));
      setFormData({
        issue: "",
        location: "",
        description: "",
        image: "",
      });
      setPreview(null);
    } catch (error) {
      alert("Error submitting report");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl">
      <div className="bg-white p-6 rounded-2xl border shadow-sm">
        <h2 className={`text-2xl font-bold mb-6 ${isArabic ? "text-right" : ""}`}>
          {t("submitNewReport")}
        </h2>

        {successMessage && (
          <div className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-emerald-700">
            {successMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="text"
            placeholder={t("reportIssuePlaceholder")}
            value={formData.issue}
            onChange={(e) =>
              setFormData({ ...formData, issue: e.target.value })
            }
            className="w-full border p-3 rounded-xl"
          />

          <input
            type="text"
            placeholder={t("reportLocationPlaceholder")}
            value={formData.location}
            onChange={(e) =>
              setFormData({ ...formData, location: e.target.value })
            }
            className="w-full border p-3 rounded-xl"
          />

          <textarea
            placeholder={t("reportDescriptionPlaceholder")}
            value={formData.description}
            onChange={(e) =>
              setFormData({
                ...formData,
                description: e.target.value,
              })
            }
            className="w-full border p-3 rounded-xl"
          />

          <div className={isArabic ? "text-right" : ""}>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              {t("evidenceImage")}
            </label>
            <input type="file" onChange={handleImage} />
            {preview && (
              <img
                src={preview}
                alt={t("evidenceImage")}
                className="mt-3 rounded-xl w-40"
              />
            )}
          </div>

          <button
            className="bg-teal-700 text-white px-6 py-3 rounded-xl"
            disabled={loading}
          >
            {loading ? t("submitting") : t("createReportButton")}
          </button>
        </form>
      </div>
    </div>
  );
}

export default SubmitReport;
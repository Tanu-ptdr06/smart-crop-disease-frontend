import { useTranslation } from "react-i18next";

function About() {
  const { t } = useTranslation();

  return (
    <div className="about-container">
      <h1 className="about-title">🌾 {t("aboutTitle")}</h1>
      <p>{t("aboutFullDescription")}</p>

      <h2>✨ {t("keyFeaturesTitle")}</h2>
      <ul>
        <li>📤 {t("featureUpload")}</li>
        <li>⚡ {t("featureRealtime")}</li>
        <li>🌍 {t("featureMultilingual")}</li>
        <li>🧾 {t("featureHistory")}</li>
      </ul>

      <h2>🎯 {t("missionTitle")}</h2>
      <p>{t("missionDescription")}</p>
    </div>
  );
}

export default About;

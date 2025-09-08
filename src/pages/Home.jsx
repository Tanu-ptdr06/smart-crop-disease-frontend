import { useNavigate } from "react-router-dom";
import Upload from "./Upload";
import { useTranslation } from "react-i18next";

function Home(){
  const navigate = useNavigate();
   const { t } = useTranslation();
  const fun=()=>{
navigate('/upload')
  }
  return(
    <div>
      <h1 className="heading">{t("homeHeading")}</h1>
      
      <button className="start-btn" onClick={fun}>{t("getStarted")}</button>
        <div className="features">
        <div className="feature-card">
          <h2>{t("headingUpload")}</h2>
          <p>{t("Para1")}</p>
        </div>

        <div className="feature-card">
          <h2>{t("headingResults")}</h2>
          <p>{t("Para2")}</p>
        </div>

        <div className="feature-card">
          <h2>{t("headingMultilingual")}</h2>
          <p>{t("Para3")}</p>
        </div>
        </div>
    </div>
  )
}
export default Home;
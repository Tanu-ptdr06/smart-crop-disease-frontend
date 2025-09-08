import { useTranslation } from "react-i18next";

function History() {
  const { t } = useTranslation();

  const arr = [
    {
      id: 1,
      fileName: "public/images/bigstock-powdery-mildew-on-norway-maple.jpg",
      date: "2025-09-01",
      result: "Powdery Mildew",
    },
    {
      id: 2,
      fileName: "public/images/healthy_leaf _img.jpg",
      date: "2025-09-02",
      result: "Healthy",
    },
    {
      id: 3,
      fileName: "public/images/Leaf-rust.jpg",
      date: "2025-09-03",
      result: "Leaf Rust",
    },
  ];

  return (
    <div className="history-container">
      <h1 className="history-title">{t("historyTitle")}</h1>
      <div className="history-list">
        {arr.map((item) => (
          <div key={item.id} className="history-card">
            <img src={item.fileName} alt="history" className="history-img" />
            <div className="history-info">
              <p className="history-date">📅 {t("date")}: {item.date}</p>
              <p className="history-result">
                🧪 <strong>{t(item.result)}</strong>
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default History;

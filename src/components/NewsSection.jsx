import React from "react";
import "./NewsSection.css";

export default function NewsSection() {
  const newsData = [
    {
      title: "Oscar 2026 Namizədləri Açıqlandı",
      description: "Ən yaxşı film kateqoriyasında sürpriz namizədlər var...",
    },
    {
      title: "Marvel Yeni Film Planlarını Paylaşdı",
      description: "Studiyanın 2027-ci ilə qədər olan planları açıqlanıb...",
    },
    {
      title: "Netflix Yeni Serialını Tanıtdı",
      description: "Fantastik janrda olan yeni serial böyük maraq doğurur...",
    },
  ];

  return (
    <div className="news-section">
      <h2 className="news-title">🎥 Film Dünyasından Yeniliklər</h2>
      <div className="news-grid">
        {newsData.map((item, index) => (
          <div className="news-card" key={index}>
            <h5>{item.title}</h5>
            <p>{item.description}</p>
            <button className="read-more">Daha çox oxu</button>
          </div>
        ))}
      </div>
    </div>
  );
}

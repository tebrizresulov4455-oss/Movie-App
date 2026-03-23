import React from "react";
import "./About.css";
import Footer from "../components/Footer";

export default function About() {
  return (
    <>
      <div className="about-section">
        <div className="container">
          <h2 className="about-title">🎥 Movie App haqqında</h2>
          <p className="about-text">
            Movie App — sevdiyiniz filmləri kəşf edin, izləyin və paylaşın. Ən
            son buraxılışlardan xəbərdar olun, populyar filmləri izləyin və öz
            favoritlərinizi siyahınıza əlavə edin.
          </p>

          <div className="about-cards">
            <div className="about-card">
              <h4>❄️ Missiyamız</h4>
              <p>
                İstifadəçilərə ən son və ən populyar filmləri rahat şəkildə
                təqdim etmək, kino dünyasını daha əlçatan etmək.
              </p>
            </div>
            <div className="about-card">
              <h4>🌍 Vizionumuz</h4>
              <p>
                Film sevərləri bir araya gətirən, interaktiv və estetik bir
                platforma yaratmaq.
              </p>
            </div>
            <div className="about-card">
              <h4>🤝 Əlaqə</h4>
              <p>
                Bizimlə əlaqə saxlamaq üçün: <br />
                <a href="mailto:info@movieapp.com">info@movieapp.com</a>
              </p>
            </div>
          </div>

          {/* ✅ Yeni bölmə: Niyə Movie App? */}
          <h3 className="why-title">✨ Niyə Movie App?</h3>
          <div className="why-grid">
            <div className="why-card">
              <i className="fas fa-bolt"></i>
              <h5>Sürətli və intuitiv</h5>
              <p>
                Modern texnologiyalarla qurulmuş, istifadəçi dostu interfeys.
              </p>
            </div>
            <div className="why-card">
              <i className="fas fa-film"></i>
              <h5>Geniş film bazası</h5>
              <p>
                Minlərlə film, serial və trailer bir kliklə əlinizin altında.
              </p>
            </div>
            <div className="why-card">
              <i className="fas fa-heart"></i>
              <h5>Favorit siyahısı</h5>
              <p>Sevdiyiniz filmləri qeyd edin və paylaşın.</p>
            </div>
          </div>
        </div>
      </div>
      <section>
        <Footer />;
      </section>
    </>
  );
}

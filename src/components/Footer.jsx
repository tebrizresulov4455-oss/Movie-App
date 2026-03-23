import React, { useContext } from "react";
import "./Footer.css";
import { ThemeContext } from "../contexts/ThemeContext";

const Footer = () => {
  const { theme } = useContext(ThemeContext);
  console.log(theme);
  return (
    <footer className="footer-section text-white">
      <div className="container py-5">
        <div className="row">
          {/* Logo və qısa tanıtım */}
          <div className="col-md-4 mb-4">
            <h3 className="fw-bold">🎬 Movie App</h3>
            <p>
              Sevdiyiniz filmləri kəşf edin, izləyin və paylaşın. Ən son
              buraxılışlardan xəbərdar olun!
            </p>
          </div>

          {/* Əlaqə linkləri */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold">Əlaqə</h5>
            <ul className="list-unstyled">
              <li>
                <a href="mailto:info@movieapp.com">info@movieapp.com</a>
              </li>
              <li>
                <a href="/about">Haqqımızda</a>
              </li>
              <li>
                <a href="/support">Dəstək</a>
              </li>
            </ul>
          </div>

          {/* Sosial şəbəkə ikonları */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold">Bizi izləyin</h5>
            <div className="social-icons">
              <a href="https://facebook.com" target="_blank" rel="noreferrer">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer">
                <i className="bi bi-twitter"></i>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer">
                <i className="bi bi-instagram"></i>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer">
                <i className="bi bi-youtube"></i>
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center mt-4 border-top pt-3">
          <p className="mb-0">
            © {new Date().getFullYear()} Movie App. Bütün hüquqlar qorunur.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

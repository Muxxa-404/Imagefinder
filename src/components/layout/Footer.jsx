import React from "react";
import { Link } from "react-router-dom";
import { Camera, Instagram, Twitter, Github } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const sections = [
    {
      title: "Сообщество",
      links: [
        { name: "Блог", path: "/blog" },
        { name: "Форум", path: "/forum" },
        { name: "Авторы", path: "/creators" },
        { name: "Камеры", path: "/cameras" },
      ],
    },
    {
      title: "Продукт",
      links: [
        { name: "API", path: "/api-docs" },
        { name: "Приложение", path: "/mobile-app" },
        { name: "Лицензия", path: "/license" },
        { name: "О нас", path: "/about" },
      ],
    },
    {
      title: "Поддержка",
      links: [
        { name: "FAQ", path: "/faq" },
        { name: "Условия", path: "/terms" },
        { name: "Конфиденциальность", path: "/privacy" },
      ],
    },
  ];

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <Camera size={28} />
              PixStock
            </Link>

            <p className="footer-description">
              Огромная библиотека бесплатных изображений и видео. Используйте
              контент свободно в личных и коммерческих проектах.
            </p>

            <div className="footer-socials">
              <a href="https://instagram.com" target="_blank" rel="noreferrer">
                <Instagram size={18} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer">
                <Twitter size={18} />
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer">
                <Github size={18} />
              </a>
            </div>
          </div>

          {sections.map((section, idx) => (
            <div key={idx}>
              <h4 className="footer-title">{section.title}</h4>

              <ul className="footer-links">
                {section.links.map((link, linkIdx) => (
                  <li key={linkIdx}>
                    <Link to={link.path}>{link.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <p>© 2023–{currentYear} PixStock Inc.</p>

          <div className="footer-bottom-links">
            <Link to="/terms">Условия использования</Link>
            <Link to="/privacy">Политика конфиденциальности</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

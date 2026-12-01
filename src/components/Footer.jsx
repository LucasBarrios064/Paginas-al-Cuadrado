const LINKEDIN = "https://www.linkedin.com/in/lucas-barrios-bbab13240/";
const PORTFOLIO = "https://portfolio-lucas-barrios.vercel.app";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-links">
        <a
          className="footer-link"
          href={LINKEDIN}
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
        <a
          className="footer-link"
          href={PORTFOLIO}
          target="_blank"
          rel="noopener noreferrer"
        >
          Portfolio
        </a>
      </div>
      <p className="footer-texto">
        Hecho por Lucas Barrios · © {new Date().getFullYear()}
      </p>
    </footer>
  );
}

export default Footer;

import "./footer.css"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import youtubeIcon from "../assets/social/youtube.svg"
import facebookIcon from "../assets/social/facebook.png"
import telegramIcon from "../assets/social/telegram.svg"
import instagramIcon from "../assets/social/instagram.png"
import threadsIcon from "../assets/social/threads.png"
import tiktokIcon from "../assets/social/tiktok.png"
import {
  faLocationDot,
  faDownload,
} from "@fortawesome/free-solid-svg-icons"

const APP_DOWNLOAD_LINK =
  "https://drive.google.com/uc?export=download&id=1AzL-UpFNe3PvZOKxRuuVZeXwd1M5UOAh"

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* ================= MINISTRY INFO ================= */}
        <div className="footer-section">
          <h3 className="footer-title">SpiritLife Ekklesia Network</h3>

          <p className="footer-text">
            A Ministry with a vision to be, and raise men in whom God can
            entrust his counsel in all spheres of life as ordained and not
            suffer loss
          </p>

          <h5>
            Social Media handle <p>@JUDE ZAKWOYI</p>
          </h5>

          <div className="footer-socials">
            <a
              href="https://www.youtube.com/live/lCXcarvb6lU?si=zGJ_CpKuikFlfkzo"
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
            >
              <img className="footer-social-icon" src={youtubeIcon} alt="" />
            </a>

            <a
              href="https://www.facebook.com/judejerryzakwoyi/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              <img className="footer-social-icon" src={facebookIcon} alt="" />
            </a>

            <a
              href="https://t.me/SpiritLifemessages"
              target="_blank"
              rel="noreferrer"
              aria-label="Telegram"
            >
              <img className="footer-social-icon" src={telegramIcon} alt="" />
            </a>

            <a
              href="https://www.instagram.com/rev.judezakwoyi/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <img className="footer-social-icon" src={instagramIcon} alt="" />
            </a>

            <a
              href="https://www.threads.com/@rev.judezakwoyi"
              target="_blank"
              rel="noreferrer"
              aria-label="Threads"
            >
              <img className="footer-social-icon" src={threadsIcon} alt="" />
            </a>

            <a
              href="https://tiktok.com/@judezakwoyi"
              target="_blank"
              rel="noreferrer"
              aria-label="TikTok"
            >
              <img className="footer-social-icon" src={tiktokIcon} alt="" />
            </a>
          </div>

          <a
            className="footer-tv"
            href="https://www.youtube.com/live/XO1-YyPCDoc?si=g26qGWUSze2Sp0f5"
            target="_blank"
            rel="noreferrer"
          >
            <img className="footer-social-icon" src={youtubeIcon} alt="" />
            <span>SpiritLife TV</span>
          </a>
        </div>

        {/* ================= QUICK LINKS ================= */}
        <div className="footer-section">
          <h4 className="footer-subtitle">Quick Links</h4>

          <ul className="footer-links">
            <li><a href="/">Home</a></li>
            <li><a href="/about">About the Ministry</a></li>
            <li><a href="/sermons">Sermons</a></li>
            <li><a href="/rhema-meditations">Rhema Meditations</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        {/* ================= SERVICE TIMES ================= */}
        <div className="footer-section">
          <h4 className="footer-subtitle">Service Times</h4>

          <ul className="footer-times">
            <li>SUPERNATURAL SHIFT — SUNDAYS 08:00 AM (WAT)</li>
            <li>DEEP TOUCH — FRIDAYS 04:00 PM (WAT)</li>
          </ul>
        </div>

        {/* ================= APP DOWNLOAD ================= */}
        <div className="footer-section">
          <h4 className="footer-subtitle">Download Our App</h4>

          <p className="footer-text">
            Stay connected with SpiritLife messages, Rhema meditations,
            events, and ministry updates directly on your phone.
          </p>

          <a
            href={APP_DOWNLOAD_LINK}
            className="footer-app-download"
            download
            aria-label="Download SpiritLife App"
          >
            <FontAwesomeIcon icon={faDownload} />
            <span>Download SpiritLife App</span>
          </a>

          <p className="footer-app-note">
            Tap to download and install the app on your device.
          </p>
        </div>

        {/* ================= LOCATION ================= */}
        <div className="footer-section">
          <h4 className="footer-subtitle">Location</h4>

          <a
            href="https://maps.app.goo.gl/D7TuiLhUn7ig83d46"
            target="_blank"
            rel="noreferrer"
            className="footer-location"
          >
            <FontAwesomeIcon icon={faLocationDot} />
            <span>
              YUV Academy, Chika Phase 3,<br />
              Along Airport Road, Abuja
            </span>
          </a>
        </div>

      </div>

      {/* ================= COPYRIGHT ================= */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} SpiritLife Ekklesia Network · All rights reserved
        </p>

        <span>Built to spread the Gospel of Christ</span>
      </div>
    </footer>
  )
}

export default Footer

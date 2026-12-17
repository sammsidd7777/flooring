import { ArrowUpRight, Clock3, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router';

export function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="section-shell">
        <div className="footer-visit">
          <div>
            <p className="eyebrow">A closer look, in person</p>
            <h2>Come find the feeling.</h2>
            <p>Visit us to explore carpet textures, colours and flooring options for your space.</p>
          </div>
          <Link className="button button--dark" to="/contact">
            Plan a showroom visit <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="footer-main">
          <div className="footer-brand">
            <Link className="brand-lockup" to="/" aria-label="Krishna Enterprises home">
              <span className="brand-lockup__mark" aria-hidden="true">K</span>
              <span className="brand-lockup__name">
                <span>Krishna</span>
                <small>Enterprises</small>
              </span>
            </Link>
            <p>Carpets and flooring, thoughtfully selected and professionally installed since 2010.</p>
            <a
              className="footer-indiamart"
              href="https://showroom.indiamart.com/D0073_2448_krishnaenterprises-193393399/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src="/productImg/logoIndia.webp" alt="Find Krishna Enterprises on IndiaMART" loading="lazy" />
              <span>Visit our IndiaMART page <ArrowUpRight size={14} /></span>
            </a>
          </div>

          <div className="footer-column">
            <h3>Explore</h3>
            <Link to="/collections">Collections</Link>
            <Link to="/visualize">Room Visualizer</Link>
            <Link to="/services">Services</Link>
            <Link to="/portfolio">Projects</Link>
            <Link to="/about">About us</Link>
            <Link to="/contact">Contact</Link>
          </div>

          <div className="footer-column footer-contact">
            <h3>Visit or enquire</h3>
            <a href="https://maps.google.com/?q=Sangam+Vihar+New+Delhi+110062" target="_blank" rel="noopener noreferrer">
              <MapPin size={16} />
              <span>G/F, House No. I Ii-311/8, Sangam Vihar,<br />New Delhi - 110062</span>
            </a>
            <a href="tel:+919625852201">
              <Phone size={16} />
              <span>+91 96258 52201</span>
            </a>
            <a href="mailto:jhakrishna2711@gmail.com">
              <span className="footer-contact__at" aria-hidden="true">@</span>
              <span>jhakrishna2711@gmail.com</span>
            </a>
            <span className="footer-contact__hours">
              <Clock3 size={16} />
              <span>Mon - Sat: 9AM - 6PM</span>
            </span>
            <a
              className="footer-whatsapp"
              href="https://wa.me/919319106111?text=Hello%2C%20I%27d%20like%20to%20enquire%20about%20carpets%20and%20flooring."
              target="_blank"
              rel="noopener noreferrer"
            >
              Enquire on WhatsApp <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Krishna Enterprises</span>
          <span>Made for living.</span>
        </div>
      </div>
    </footer>
  );
}

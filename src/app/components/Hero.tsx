import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router';

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <img
        className="hero__image"
        src="/productImg/slider1.jpg"
        alt="Quiet, sunlit living room with a textured area rug"
        decoding="async"
      />
      <div className="hero__shade" />

      <div className="hero__content">
        <p className="eyebrow hero__eyebrow">Flooring, thoughtfully chosen</p>
        <h1 id="hero-title">Designed for Comfort.<br /><em>Crafted for Living.</em></h1>
        <p className="hero__intro">
          Considered carpets and flooring, selected for the way you live and made to feel at home.
        </p>
        <div className="hero__actions">
          <Link className="button button--light" to="/visualize">
            Room Carpet Visualizer <ArrowUpRight size={16} />
          </Link>
          <Link className="button button--outline-light" to="/collections">
            Explore Collections <ArrowUpRight size={16} />
          </Link>
          <a
            className="button button--outline-light"
            href="https://wa.me/919319106111?text=Hello%2C%20I%27d%20like%20to%20book%20a%20consultation."
            target="_blank"
            rel="noopener noreferrer"
          >
            Book a Consultation
          </a>
        </div>
      </div>

      <a className="hero__scroll" href="#collections" aria-label="Scroll to collections">
        <span>Discover the collection</span>
        <ArrowDown size={16} />
      </a>
      <span className="hero__caption">Krishna Enterprises · Carpets & flooring</span>
    </section>
  );
}

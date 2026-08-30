import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Mail, Phone, MapPin, Globe, Share2, ExternalLink } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__grid">
          {/* Brand */}
          <div className="footer__brand">
            <div className="footer__logo">
              <div className="footer__logo-icon"><Leaf size={18} /></div>
              <span>AgriChain</span>
            </div>
            <p className="footer__tagline">
              Empowering farmers and transforming agricultural supply chains through
              intelligent technology.
            </p>
            <div className="footer__social">
              <a href="#" className="footer__social-link" aria-label="Twitter"><Share2 size={16} /></a>
              <a href="#" className="footer__social-link" aria-label="LinkedIn"><ExternalLink size={16} /></a>
              <a href="#" className="footer__social-link" aria-label="GitHub"><Globe size={16} /></a>
            </div>
          </div>

          {/* Platform links */}
          <div className="footer__col">
            <h4 className="footer__col-title">Platform</h4>
            <ul className="footer__links">
              <li><Link to="/#features">Features</Link></li>
              <li><Link to="/#how-it-works">How It Works</Link></li>
              <li><Link to="/register">Get Started</Link></li>
              <li><Link to="/login">Login</Link></li>
            </ul>
          </div>

          {/* Stakeholders */}
          <div className="footer__col">
            <h4 className="footer__col-title">For Stakeholders</h4>
            <ul className="footer__links">
              <li><a href="#">Farmers</a></li>
              <li><a href="#">Buyers</a></li>
              <li><a href="#">Transporters</a></li>
              <li><a href="#">Warehouse Owners</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer__col">
            <h4 className="footer__col-title">Contact</h4>
            <ul className="footer__contact">
              <li><Mail size={14} /><span>support@agrichain.in</span></li>
              <li><Phone size={14} /><span>+91 98765 43210</span></li>
              <li><MapPin size={14} /><span>Hyderabad, Telangana, India</span></li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} AgriChain. All rights reserved.</p>
          <div className="footer__bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

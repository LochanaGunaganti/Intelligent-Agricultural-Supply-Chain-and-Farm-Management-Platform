import React from 'react';
import { Link } from 'react-router-dom';
import {
  Leaf, TrendingUp, Truck, Warehouse, ShieldCheck, BrainCircuit,
  AlertTriangle, Package, Users, ArrowRight, CheckCircle, BarChart2, Zap
} from 'lucide-react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';

const Home = () => {
  return (
    <div>
      <Navbar />

      {/* ── Hero ──────────────────────────────────────────── */}
      <section className="hero" id="hero">
        <div className="hero__bg-pattern" />
        <div className="hero__container">
          <div>
            <div className="hero__badge">
              <Leaf size={12} />
              AI-Powered Agricultural Platform
            </div>
            <h1 className="hero__title">
              Intelligent Supply Chain for <span>Modern Agriculture</span>
            </h1>
            <p className="hero__desc">
              Connect farmers, buyers, transporters, and warehouses on a single intelligent
              platform. Eliminate middlemen, reduce losses, and maximize profit through
              data-driven insights.
            </p>
            <div className="hero__cta">
              <Link to="/register" className="btn btn--primary btn--lg">
                Get Started <ArrowRight size={18} />
              </Link>
              <Link to="/buyer/products" className="btn btn--lg" style={{ background: 'rgba(255,255,255,0.1)', color: '#fff', border: '1px solid rgba(255,255,255,0.2)' }}>
                Explore Marketplace
              </Link>
            </div>
          </div>

          <div className="hero__visual">
            <div className="hero__card-stack">
              {[
                { icon: <TrendingUp size={20} />, title: 'Live Market Prices', sub: 'Real-time crop pricing data' },
                { icon: <BrainCircuit size={20} />, title: 'AI Price Predictions', sub: '87% accuracy on forecasts' },
                { icon: <Truck size={20} />, title: 'Transport Booking', sub: 'Instant logistics matching' },
                { icon: <Warehouse size={20} />, title: 'Cold Storage', sub: '200+ warehouse partners' },
              ].map((card) => (
                <div key={card.title} className="hero__info-card">
                  <div className="hero__info-card-icon">{card.icon}</div>
                  <div className="hero__info-card-text">
                    <strong>{card.title}</strong>
                    <span>{card.sub}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats Banner ──────────────────────────────────── */}
      <div className="stats-banner">
        <div className="container">
          <div className="stats-banner__grid">
            {[
              { number: '50,000+', label: 'Registered Farmers' },
              { number: '₹120Cr+', label: 'Transactions Processed' },
              { number: '1,200+', label: 'Warehouse Partners' },
              { number: '98%', label: 'Delivery Success Rate' },
            ].map((s) => (
              <div key={s.label} className="stats-banner__item">
                <div className="stats-banner__number">{s.number}</div>
                <div className="stats-banner__label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Problem Section ───────────────────────────────── */}
      <section className="section" id="about">
        <div className="container text-center">
          <p className="section__label">The Problem</p>
          <h2 className="section__title">Challenges Facing Indian Agriculture</h2>
          <p className="section__desc">
            Millions of farmers lose significant income due to fragmented supply chains,
            lack of market access, and poor infrastructure.
          </p>
          <div className="problem-grid">
            {[
              { icon: <AlertTriangle size={20} />, title: 'Limited Market Access', desc: 'Farmers are forced to sell at local mandis, unable to reach premium urban markets and better-paying buyers.' },
              { icon: <TrendingUp size={20} />, title: 'Price Uncertainty', desc: 'Without real-time pricing data, farmers cannot make informed decisions on when and where to sell their produce.' },
              { icon: <Truck size={20} />, title: 'Transportation Bottlenecks', desc: 'Lack of reliable, affordable transportation results in delayed deliveries and significant post-harvest losses.' },
              { icon: <Warehouse size={20} />, title: 'Storage Challenges', desc: 'Limited access to proper cold storage forces farmers to sell immediately after harvest, driving prices down.' },
              { icon: <Package size={20} />, title: 'Post-Harvest Losses', desc: 'India loses 30–40% of food production annually due to poor supply chain infrastructure and lack of coordination.' },
              { icon: <Users size={20} />, title: 'Middlemen Exploitation', desc: 'Multiple intermediaries extract significant margins, leaving farmers with only a fraction of the final market price.' },
            ].map((p) => (
              <div key={p.title} className="problem-card">
                <div className="problem-card__icon">{p.icon}</div>
                <div>
                  <div className="problem-card__title">{p.title}</div>
                  <div className="problem-card__desc">{p.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ──────────────────────────────────────── */}
      <section className="section section--gray" id="features">
        <div className="container text-center">
          <p className="section__label">Our Solution</p>
          <h2 className="section__title">One Platform, Complete Supply Chain</h2>
          <p className="section__desc">
            AgriChain brings together every stakeholder in the agricultural value chain,
            powered by AI-driven insights and transparent pricing.
          </p>
          <div className="features-grid">
            {[
              { icon: <TrendingUp size={24} />, title: 'Real-time Market Prices', desc: 'Access live crop prices from all major markets across India to make better selling decisions.' },
              { icon: <BrainCircuit size={24} />, title: 'AI Price Predictions', desc: 'Machine learning models forecast price trends, helping farmers plan harvests and sales strategically.' },
              { icon: <Truck size={24} />, title: 'Integrated Transport', desc: 'Book verified transporters directly through the platform with real-time GPS tracking and delivery confirmation.' },
              { icon: <Warehouse size={24} />, title: 'Warehouse Booking', desc: 'Find and book certified cold storage and warehouse facilities near your farm to reduce spoilage.' },
              { icon: <ShieldCheck size={24} />, title: 'Quality Grading', desc: 'Standardized quality grading system ensures transparent pricing and reduces disputes between buyers and farmers.' },
              { icon: <BarChart2 size={24} />, title: 'Analytics Dashboard', desc: 'Comprehensive dashboards give every stakeholder actionable insights into their operations and performance.' },
            ].map((f) => (
              <div key={f.title} className="feature-card">
                <div className="feature-card__icon">{f.icon}</div>
                <div className="feature-card__title">{f.title}</div>
                <div className="feature-card__desc">{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stakeholders ──────────────────────────────────── */}
      <section className="section">
        <div className="container text-center">
          <p className="section__label">Built For Everyone</p>
          <h2 className="section__title">All Stakeholders in One Ecosystem</h2>
          <p className="section__desc">
            Every participant in the agricultural supply chain has a dedicated module
            designed for their specific workflow.
          </p>
          <div className="stakeholders-grid">
            {[
              { icon: <Leaf size={28} />, color: '#16a34a', bg: '#dcfce7', title: 'Farmers', desc: 'List crops, manage orders, book transport & storage, and get AI insights.' },
              { icon: <Package size={28} />, color: '#2563eb', bg: '#dbeafe', title: 'Buyers', desc: 'Browse verified produce, place orders, and track deliveries in real-time.' },
              { icon: <Truck size={28} />, color: '#d97706', bg: '#fef3c7', title: 'Transporters', desc: 'Accept delivery requests, manage routes, and grow your logistics business.' },
              { icon: <Warehouse size={28} />, color: '#7c3aed', bg: '#ede9fe', title: 'Warehouse', desc: 'Manage storage bookings, track inventory, and maximize facility utilization.' },
              { icon: <ShieldCheck size={28} />, color: '#0f766e', bg: '#ccfbf1', title: 'Admin', desc: 'Oversee the entire platform, manage users, and access comprehensive analytics.' },
            ].map((s) => (
              <div key={s.title} className="stakeholder-card">
                <div className="stakeholder-card__icon" style={{ background: s.bg, color: s.color }}>{s.icon}</div>
                <div className="stakeholder-card__title">{s.title}</div>
                <div className="stakeholder-card__desc">{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── AI Section ────────────────────────────────────── */}
      <div className="ai-section">
        <div className="container text-center">
          <p className="section__label">AI-Powered Insights</p>
          <h2 className="section__title">Intelligence at Every Step</h2>
          <p className="section__desc">
            Our AI engine analyzes market data, weather patterns, and demand signals to
            give farmers a competitive edge.
          </p>
          <div className="ai-cards-grid">
            {[
              { icon: <TrendingUp size={24} />, title: 'Price Prediction', desc: 'Predict crop prices up to 30 days ahead with 87% accuracy using ML models trained on historical data.' },
              { icon: <BarChart2 size={24} />, title: 'Demand Forecasting', desc: 'Understand market demand patterns to decide what to grow and when to harvest.' },
              { icon: <Zap size={24} />, title: 'Smart Recommendations', desc: 'Get personalized crop, pricing, and logistics recommendations tailored to your location and history.' },
              { icon: <BrainCircuit size={24} />, title: 'Market Trend Analysis', desc: 'Visualize historical and predicted price trends across all major markets and crop categories.' },
            ].map((a) => (
              <div key={a.title} className="ai-card">
                <div className="ai-card__icon">{a.icon}</div>
                <div className="ai-card__title">{a.title}</div>
                <div className="ai-card__desc">{a.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── How It Works ──────────────────────────────────── */}
      <section className="section section--gray" id="how-it-works">
        <div className="container text-center">
          <p className="section__label">How It Works</p>
          <h2 className="section__title">Get Started in Minutes</h2>
          <p className="section__desc">
            A simple, transparent process that connects agricultural stakeholders
            without unnecessary complexity.
          </p>
          <div className="steps-grid">
            {[
              { n: '1', title: 'Register & Verify', desc: 'Create your account, select your role, and complete a quick verification process.' },
              { n: '2', title: 'Set Up Your Profile', desc: 'Farmers add crops, transporters register vehicles, warehouses set capacity.' },
              { n: '3', title: 'Connect & Transact', desc: 'Buyers browse products, farmers confirm orders, transporters accept deliveries.' },
              { n: '4', title: 'Track & Earn', desc: 'Monitor every step in real-time through your dashboard and receive payments securely.' },
            ].map((s) => (
              <div key={s.n} className="step-card">
                <div className="step-card__number">{s.n}</div>
                <div className="step-card__title">{s.title}</div>
                <div className="step-card__desc">{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact ───────────────────────────────────────── */}
      <section className="section" id="contact">
        <div className="container text-center">
          <p className="section__label">Contact Us</p>
          <h2 className="section__title">Ready to Transform Your Agricultural Business?</h2>
          <p className="section__desc">
            Join thousands of farmers and businesses already benefiting from AgriChain's
            intelligent supply chain platform.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/register" className="btn btn--primary btn--lg">
              Start for Free <ArrowRight size={18} />
            </Link>
            <a href="mailto:support@agrichain.in" className="btn btn--ghost btn--lg">
              Contact Support
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;

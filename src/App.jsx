import { useState } from 'react';
import {
  BadgeCheck,
  CheckCircle2,
  ChevronRight,
  Clock,
  Leaf,
  MapPin,
  Phone,
  Star,
  Trees,
  XCircle,
} from 'lucide-react';
import './index.css';

const site = {
  businessName: 'Greenline Lawn & Tree Co.',
  city: 'Elgin',
  state: 'IL',
  phone: '(555) 123-4567',
  tel: 'tel:15551234567',
  rating: '4.9',
  reviewCount: '120',
  jobsCompleted: '250',
  yearsInBusiness: '10',
  reviewPlatform: 'Google',
  heroImage: '/images/green-lift-tree.jpg',
  heroImageAlt: 'Professional lawn and tree crew working outside a home',
  heroHeadline: 'Your trees handled. Your lawn cleaned up. Your weekend back.',
  heroSubhead:
    'Tree removal, trimming, stump grinding, mulch, sod, and cleanup for homeowners who want the heavy, dangerous, and messy yard work done right.',
  serviceAreaSummary: 'Elgin + Nearby',
  serviceAreaDescription: 'Serving Elgin, nearby Kane County communities, and surrounding western suburbs.',
};

const services = [
  {
    title: 'Tree Removal',
    image: '/images/tree-removal.jpg',
    desc: 'Safe removal for dead, leaning, storm-damaged, or unwanted trees near homes, fences, driveways, and utility areas.',
  },
  {
    title: 'Tree Trimming',
    image: '/images/climbing-tree-cut.jpg',
    desc: 'Clean trimming for clearance, curb appeal, stronger growth, and reduced risk from heavy or overextended limbs.',
  },
  {
    title: 'Stump Grinding',
    image: '/images/process-grind.webp',
    desc: 'Grind stumps below grade so your yard is safer, easier to maintain, and ready for fresh sod, mulch, or planting.',
  },
  {
    title: 'Mulch Installation',
    image: '/images/red-mulch-wide.jpg',
    desc: 'Fresh mulch installation that sharpens curb appeal, protects beds, and gives finished tree work a clean final look.',
  },
  {
    title: 'Sod Installation',
    image: '/images/sod-installation.jpg',
    desc: 'New sod installation for tired lawns, bare patches, and yard refreshes after removals or landscape cleanup.',
  },
  {
    title: 'Yard Cleanup',
    image: '/images/process-chip.webp',
    desc: 'Haul-away, branch cleanup, trimming debris, and property cleanup after storm damage or landscape projects.',
  },
];

const reviews = [
  {
    name: 'Maria R.',
    quote:
      'They responded quickly, explained the work clearly, trimmed our trees, and left the yard cleaner than it was before.',
  },
  {
    name: 'James L.',
    quote:
      'Excellent work: clean, efficient, responsive, and a fair price. I would hire them again without hesitation.',
  },
  {
    name: 'Angela M.',
    quote:
      'The crew removed an old stump, added mulch, and cleaned everything up. The front yard finally looks finished.',
  },
];

const areas = ['Elgin', 'South Elgin', 'St. Charles', 'Bartlett', 'Streamwood', 'Hanover Park', 'Kane County', 'DuPage County'];

function App() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="app-container">
      <nav className="navbar">
        <div className="container nav-container">
          <a href="#home" className="logo" aria-label={`${site.businessName} home`}>
            <Trees className="logo-icon" size={32} />
            <span>{site.businessName}</span>
          </a>
          <div className="nav-links">
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#reviews">Reviews</a>
            <a href="#contact">Contact</a>
          </div>
          <a href={site.tel} className="btn btn-primary nav-cta">
            <Phone size={18} /> Call Now
          </a>
        </div>
      </nav>

      <section id="home" className="hero">
        <img src={site.heroImage} alt={site.heroImageAlt} className="hero-bg" />
        <div className="hero-overlay"></div>
        <div className="container hero-content">
          <div className="hero-kicker">
            <Star size={18} fill="currentColor" /> {site.rating} on {site.reviewPlatform} · {site.reviewCount} reviews · {site.jobsCompleted} jobs done
          </div>
          <h1 className="hero-title">{site.heroHeadline}</h1>
          <p className="hero-subtitle">{site.heroSubhead}</p>
          <div className="hero-actions">
            <a href={site.tel} className="btn btn-primary">
              Get My Free Estimate <ChevronRight size={20} />
            </a>
            <a href="#process" className="btn btn-outline">
              See How It Works
            </a>
          </div>
          <p className="response-note">Free estimates · No pressure · Residential and commercial</p>
        </div>
      </section>

      <div className="trust-bar section-bg">
        <div className="container trust-grid">
          <div><Star size={20} fill="var(--primary)" /> {site.reviewCount} {site.reviewPlatform} Reviews</div>
          <div><Clock size={20} /> Free Estimates</div>
          <div><MapPin size={20} /> {site.serviceAreaSummary}</div>
        </div>
      </div>

      <section id="services" className="section section-bg">
        <div className="container">
          <div className="text-center">
            <h2 className="section-title">From the First Cut to the Last Sweep</h2>
            <p className="section-subtitle">
              Whatever is leaning, overgrown, half-dead, or making the yard feel unfinished, one crew handles all of it and hauls the mess away.
            </p>
          </div>
          <div className="grid grid-3">
            {services.map((service) => (
              <article className="service-card" key={service.title}>
                <img src={service.image} alt={`${service.title} in ${site.city} ${site.state}`} className="service-image" />
                <div className="service-content">
                  <div className="service-icon"><Leaf size={24} /></div>
                  <h3 className="service-title">{service.title}</h3>
                  <p className="service-desc">{service.desc}</p>
                  <a href={site.tel} className="service-link">Request estimate <ChevronRight size={16} /></a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="section">
        <div className="container grid grid-2 about-grid">
          <div>
            <h2 className="section-title">You Should Not Have to Climb a 40-Foot Tree to Fix Your Yard</h2>
            <p className="section-subtitle align-left">
              Most tree work is too dangerous, too heavy, or too messy to DIY. {site.businessName} is the local crew that takes all of that off your plate: {site.yearsInBusiness} years in business, {site.jobsCompleted} jobs completed, and {site.rating} stars from real homeowners across {site.city} and nearby communities.
            </p>
            <div className="feature-list">
              <div className="feature-item">
                <CheckCircle2 className="feature-icon" size={24} />
                <div>
                  <h4 className="feature-item-title">Show up when we say we will</h4>
                  <p className="feature-item-desc">Fast responses, clear estimates, and no waiting around for a quote that never comes.</p>
                </div>
              </div>
              <div className="feature-item">
                <CheckCircle2 className="feature-icon" size={24} />
                <div>
                  <h4 className="feature-item-title">Leave it cleaner than we found it</h4>
                  <p className="feature-item-desc">Branches hauled, chips swept, lawn protected. You walk back outside to a finished yard, not a worksite.</p>
                </div>
              </div>
              <div className="feature-item">
                <CheckCircle2 className="feature-icon" size={24} />
                <div>
                  <h4 className="feature-item-title">One crew for trees and the yard underneath</h4>
                  <p className="feature-item-desc">Pair removals or trimming with mulch, sod, and cleanup so the work ends with a yard that actually looks done.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="trust-image-wrapper">
            <img src="/images/cutting-small-tree.jpg" alt="Tree trimming crew cutting branches safely" />
            <div className="trust-badge">
              <div className="trust-badge-number">{site.yearsInBusiness}</div>
              <div>Years in<br />Business</div>
            </div>
          </div>
        </div>
      </section>

      <section id="process" className="section section-bg">
        <div className="container">
          <div className="text-center">
            <h2 className="section-title">Four Steps. No Surprises.</h2>
            <p className="section-subtitle">Hiring a lawn or tree crew should not feel like a guessing game. Here is exactly how it goes.</p>
          </div>
          <div className="grid grid-4 process-grid">
            {['You Call', 'We Come Look', 'We Do the Work', 'We Clean Up'].map((step, index) => (
              <div className="process-card text-center" key={step}>
                <img src={['/images/process-climb.webp', '/images/process-cut.webp', '/images/process-chip.webp', '/images/red-mulch-bed.jpg'][index]} alt={`${step} step`} />
                <h3 className="service-title">{index + 1}. {step}</h3>
                <p className="service-desc">
                  {[
                    'Tell us what is bothering you: a leaning tree, an old stump, tired beds, or a yard that needs a refresh.',
                    'Free estimate, on your property, no pressure. You hear the plan and price before anything starts.',
                    'Safely, with your lawn, fence, and house protected, using the right crew and the right equipment.',
                    'Branches hauled, chips swept, work area open and ready to use. You walk back out to a finished yard.',
                  ][index]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="reviews" className="section">
        <div className="container">
          <div className="text-center">
            <h2 className="section-title">Homeowners Keep Calling Us Back</h2>
            <p className="section-subtitle">
              {site.reviewCount} {site.reviewPlatform} reviews. {site.jobsCompleted} completed jobs. Every one earned by showing up, doing the work, and cleaning up after ourselves.
            </p>
          </div>
          <div className="grid grid-3">
            {reviews.map((review) => (
              <div className="testimonial-card" key={review.name}>
                <div className="stars">{Array.from({ length: 5 }).map((_, i) => <Star key={i} fill="currentColor" size={20} />)}</div>
                <p className="quote">"{review.quote}"</p>
                <div className="author">
                  <div className="author-avatar">{review.name[0]}</div>
                  <div>
                    <div className="author-name">{review.name}</div>
                    <div className="muted-small">{site.reviewPlatform} review</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-bg">
        <div className="container">
          <div className="text-center">
            <h2 className="section-title">Service Area</h2>
            <p className="section-subtitle">{site.serviceAreaDescription}</p>
          </div>
          <div className="area-list">
            {areas.map((area) => <span key={area}><MapPin size={16} /> {area}</span>)}
          </div>
        </div>
      </section>

      <section className="section avoid-section">
        <div className="container">
          <div className="text-center">
            <h2 className="section-title">What You Do Not Have to Deal With</h2>
            <p className="section-subtitle">Hire a pro and the next storm, stump, or weekend cleanup list gets a lot less stressful.</p>
          </div>
          <div className="grid grid-3 avoid-grid">
            <div className="avoid-card">
              <XCircle className="avoid-icon" size={28} />
              <h4>Climbing trees with a chainsaw yourself</h4>
              <p>Tree work is dangerous. Let a crew that does this every day handle the heavy and risky parts.</p>
            </div>
            <div className="avoid-card">
              <XCircle className="avoid-icon" size={28} />
              <h4>A tree falling on the garage</h4>
              <p>That leaning trunk or dead limb will not wait for the next storm. The cheapest time to deal with it is before it falls.</p>
            </div>
            <div className="avoid-card">
              <XCircle className="avoid-icon" size={28} />
              <h4>A yard that still looks unfinished</h4>
              <p>Most crews leave once the big work is done. This template sells the cleanup and final curb appeal too.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-banner">
        <div className="container cta-banner-content">
          <BadgeCheck size={40} />
          <h2 className="cta-banner-title">That Yard Problem Is Not Getting Smaller</h2>
          <p className="cta-banner-desc">The next storm is the worst time to get a quote. Get one now, while the yard is still in one piece.</p>
          <a href={site.tel} className="btn btn-white">Call {site.phone}</a>
        </div>
      </section>

      <section id="contact" className="section">
        <div className="container contact-panel">
          <div>
            <h2 className="section-title">Tell Us What Is Going On</h2>
            <p className="section-subtitle align-left">
              A leaning tree, a stump that has been there for years, a lawn that needs sod, beds that need mulch: whatever it is, send a quick note and we will come look. Free, no pressure, no upsell.
            </p>
            <div className="footer-contact">
              <a className="contact-item" href={site.tel}><Phone size={20} /> <span>{site.phone}</span></a>
              <div className="contact-item"><MapPin size={20} /> <span>{site.city}, {site.state}</span></div>
              <div className="contact-item"><Clock size={20} /> <span>Free estimates · Call any day for fastest response</span></div>
            </div>
          </div>
          {submitted ? (
            <div className="quote-form quote-success">
              <CheckCircle2 size={48} className="quote-success-icon" />
              <h3>Request Received</h3>
              <p>Thanks. We will follow up shortly. For the fastest response, call <a href={site.tel}>{site.phone}</a>.</p>
            </div>
          ) : (
            <form className="quote-form" onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}>
              <label className="form-label" htmlFor="name">Name *</label>
              <input className="form-control" id="name" type="text" required />
              <label className="form-label" htmlFor="phone">Phone *</label>
              <input className="form-control" id="phone" type="tel" required />
              <label className="form-label" htmlFor="city">City</label>
              <input className="form-control" id="city" type="text" />
              <label className="form-label" htmlFor="message">Project Details</label>
              <textarea className="form-control" id="message" rows="5"></textarea>
              <button type="submit" className="btn btn-primary form-submit">Submit Quote Request</button>
            </form>
          )}
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-top">
          <div className="footer-brand">
            <div className="footer-logo"><Trees size={28} color="var(--primary)" /><span>{site.businessName}</span></div>
            <p className="footer-desc">Tree removal, trimming, stump grinding, mulch, sod installation, and yard cleanup in {site.city}, {site.state}.</p>
          </div>
          <div>
            <h4 className="footer-title">Services</h4>
            <div className="footer-links">
              {services.slice(0, 5).map((service) => <a href="#services" key={service.title}>{service.title}</a>)}
            </div>
          </div>
          <div>
            <h4 className="footer-title">Contact</h4>
            <div className="footer-contact">
              <a className="contact-item" href={site.tel}><Phone size={20} /> <span>{site.phone}</span></a>
              <div className="contact-item"><MapPin size={20} /> <span>{site.city}, {site.state}</span></div>
            </div>
          </div>
        </div>
        <div className="container footer-bottom">
          <p>&copy; {new Date().getFullYear()} {site.businessName}. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;

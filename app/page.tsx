'use client';

import { useState } from 'react';

export default function Home() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your message. I will get back to you soon!');
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <>
      <header>
        <nav className="container">
          <div className="logo">
            Victoria <span>Sterling</span>
          </div>
          <ul className="nav-links">
            <li><a href="#about">About</a></li>
            <li><a href="#practice">Practice Areas</a></li>
            <li><a href="#experience">Experience</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="container">
            <h1>Victoria Sterling</h1>
            <p className="title">Attorney at Law</p>
            <p>
              Providing exceptional legal counsel with over 15 years of experience in corporate law,
              intellectual property, and complex litigation. Committed to achieving the best outcomes for my clients.
            </p>
            <a href="#contact" className="cta-button">Schedule Consultation</a>
          </div>
        </section>

        <section id="about" className="about">
          <div className="container">
            <div className="about-content">
              <div>
                <h2>About Me</h2>
                <p>
                  With a distinguished career spanning over 15 years, I have dedicated my practice to
                  delivering strategic legal solutions for businesses and individuals facing complex legal challenges.
                </p>
                <p>
                  My approach combines meticulous attention to detail with a deep understanding of the
                  broader business context. I believe in building lasting relationships with my clients
                  and providing counsel that not only addresses immediate legal needs but also supports
                  long-term strategic goals.
                </p>
                <p>
                  I am admitted to practice in multiple jurisdictions and have successfully represented
                  clients in cases ranging from high-stakes corporate transactions to intricate intellectual
                  property disputes.
                </p>
              </div>
              <div>
                <div className="credentials">
                  <h3>Education & Credentials</h3>
                  <ul>
                    <li>J.D., Harvard Law School (magna cum laude)</li>
                    <li>B.A., Yale University (Political Science)</li>
                    <li>Licensed to practice in NY, CA, and Federal Courts</li>
                    <li>Member, American Bar Association</li>
                    <li>Board Certified in Business Litigation</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="practice" className="practice-areas">
          <div className="container">
            <h2>Practice Areas</h2>
            <div className="areas-grid">
              <div className="area-card">
                <div className="area-icon">⚖️</div>
                <h3>Corporate Law</h3>
                <p>
                  Comprehensive legal support for mergers, acquisitions, corporate governance,
                  and business formation. Guiding companies through complex transactions with strategic insight.
                </p>
              </div>
              <div className="area-card">
                <div className="area-icon">💡</div>
                <h3>Intellectual Property</h3>
                <p>
                  Protection and enforcement of patents, trademarks, copyrights, and trade secrets.
                  Safeguarding your innovations and creative assets in a competitive marketplace.
                </p>
              </div>
              <div className="area-card">
                <div className="area-icon">📋</div>
                <h3>Commercial Litigation</h3>
                <p>
                  Aggressive representation in business disputes, contract litigation, and
                  shareholder conflicts. Proven track record in courtroom advocacy and settlements.
                </p>
              </div>
              <div className="area-card">
                <div className="area-icon">🤝</div>
                <h3>Contract Law</h3>
                <p>
                  Drafting, reviewing, and negotiating complex commercial agreements.
                  Ensuring your interests are protected in every business relationship.
                </p>
              </div>
              <div className="area-card">
                <div className="area-icon">🏢</div>
                <h3>Real Estate Law</h3>
                <p>
                  Expert guidance on commercial real estate transactions, leasing, zoning,
                  and property disputes. Comprehensive support from due diligence to closing.
                </p>
              </div>
              <div className="area-card">
                <div className="area-icon">👥</div>
                <h3>Employment Law</h3>
                <p>
                  Advising employers on compliance, contracts, workplace policies,
                  and defending against employment-related claims and litigation.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="experience" className="experience">
          <div className="container">
            <h2>Professional Experience</h2>
            <div className="timeline">
              <div className="timeline-item">
                <h3>Senior Partner - Sterling & Associates</h3>
                <span className="timeline-date">2018 - Present</span>
                <p>
                  Leading a boutique law firm specializing in corporate law and intellectual property.
                  Managing a team of attorneys and overseeing complex litigation and transactional matters
                  for Fortune 500 companies and emerging startups.
                </p>
              </div>
              <div className="timeline-item">
                <h3>Partner - Morrison & Lee LLP</h3>
                <span className="timeline-date">2014 - 2018</span>
                <p>
                  Focused on high-stakes commercial litigation and intellectual property disputes.
                  Successfully represented clients in over 50 cases with a 92% success rate.
                </p>
              </div>
              <div className="timeline-item">
                <h3>Associate Attorney - Whitfield & Partners</h3>
                <span className="timeline-date">2010 - 2014</span>
                <p>
                  Provided legal counsel on corporate transactions, including M&A deals valued over $2 billion.
                  Specialized in due diligence, contract negotiation, and regulatory compliance.
                </p>
              </div>
              <div className="timeline-item">
                <h3>Judicial Clerk - U.S. District Court, Southern District of NY</h3>
                <span className="timeline-date">2009 - 2010</span>
                <p>
                  Clerked for Judge Robert Harrison, researching complex legal issues and drafting
                  opinions on federal civil and criminal matters.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="testimonials">
          <div className="container">
            <h2>Client Testimonials</h2>
            <div className="testimonials-grid">
              <div className="testimonial-card">
                <p className="testimonial-text">
                  "Victoria's expertise in corporate law was instrumental in our successful acquisition.
                  Her strategic thinking and attention to detail made a complex transaction seamless."
                </p>
                <div className="testimonial-author">
                  <div className="author-info">
                    <h4>Michael Chen</h4>
                    <p>CEO, TechVentures Inc.</p>
                  </div>
                </div>
              </div>
              <div className="testimonial-card">
                <p className="testimonial-text">
                  "After years of intellectual property disputes, Victoria secured a victory that
                  fundamentally changed our business trajectory. Outstanding legal counsel."
                </p>
                <div className="testimonial-author">
                  <div className="author-info">
                    <h4>Sarah Rodriguez</h4>
                    <p>Founder, InnovateX Labs</p>
                  </div>
                </div>
              </div>
              <div className="testimonial-card">
                <p className="testimonial-text">
                  "Professional, responsive, and incredibly knowledgeable. Victoria represented our
                  company in a high-stakes litigation and exceeded all expectations."
                </p>
                <div className="testimonial-author">
                  <div className="author-info">
                    <h4>David Thompson</h4>
                    <p>General Counsel, Meridian Capital</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="container">
            <h2>Get In Touch</h2>
            <p className="contact-subtitle">
              Schedule a consultation to discuss your legal needs
            </p>
            <div className="contact-content">
              <div className="contact-info">
                <div className="contact-item">
                  <div className="contact-icon">📍</div>
                  <div>
                    <h3>Office Location</h3>
                    <p>
                      Sterling & Associates<br />
                      1250 Broadway, Suite 3600<br />
                      New York, NY 10001
                    </p>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">📞</div>
                  <div>
                    <h3>Phone</h3>
                    <p>(212) 555-0147</p>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">✉️</div>
                  <div>
                    <h3>Email</h3>
                    <p>victoria.sterling@sterlinglaw.com</p>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">🕐</div>
                  <div>
                    <h3>Office Hours</h3>
                    <p>
                      Monday - Friday: 9:00 AM - 6:00 PM<br />
                      Saturday: By Appointment Only
                    </p>
                  </div>
                </div>
              </div>
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>
                <button type="submit" className="submit-button">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container">
          <p>&copy; 2025 Victoria Sterling, Attorney at Law. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}

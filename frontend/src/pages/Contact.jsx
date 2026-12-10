
import { useState } from "react";
import { Link } from "react-router";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  ArrowRight,
  Send,
  MessageCircle,
  Building2,
  Headphones,
} from "lucide-react";
import "../styles/Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "Product Enquiry",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Connect this form to your backend API or email service.
    console.log("Contact enquiry:", formData);

    setSubmitted(true);
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "Product Enquiry",
      message: "",
    });
  };

  return (
    <main className="contact-page">

      {/* HERO SECTION */}
      <section className="contact-hero">
        <div className="contact-hero-overlay"></div>

        <div className="contact-hero-content">
          <span className="contact-eyebrow">
            WE ARE HERE FOR YOU
          </span>

          <h1>
            Let's Start a <br />
            <span>Conversation.</span>
          </h1>

          <p>
            Have questions about our fragrances, aroma diffusers,
            or scenting solutions? We'd love to hear from you.
            Let's create something wonderful together.
          </p>

          <a href="#contact-form" className="contact-hero-btn">
            Get In Touch <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* INTRO SECTION */}
      <section className="contact-intro">
        <span className="section-label">CONTACT AROMAPRO</span>

        <h2>
          We'd Love To <span>Hear From You</span>
        </h2>

        <p>
          Whether you are looking for the perfect fragrance for
          your home or a complete scenting solution for your
          business, our team is ready to assist you.
        </p>
      </section>

      {/* CONTACT DETAILS */}
      <section className="contact-details">
        <div className="contact-detail-card">
          <div className="contact-icon">
            <Mail />
          </div>
          <h3>Email Us</h3>
          <p>Have a question? Send us an email.</p>
          <a href="mailto:support@yourdomain.in">
            support@yourdomain.in
          </a>
        </div>

        <div className="contact-detail-card">
          <div className="contact-icon">
            <Phone />
          </div>
          <h3>Call Us</h3>
          <p>Speak directly with our team.</p>
          <a href="tel:+910000000000">
            +91 00000 00000
          </a>
        </div>

        <div className="contact-detail-card">
          <div className="contact-icon">
            <MapPin />
          </div>
          <h3>Visit Us</h3>
          <p>We would love to connect with you.</p>
          <span>India</span>
        </div>

        <div className="contact-detail-card">
          <div className="contact-icon">
            <Clock />
          </div>
          <h3>Working Hours</h3>
          <p>Our team is available to help.</p>
          <span>Monday – Saturday</span>
        </div>
      </section>

      {/* CONTACT FORM SECTION */}
      <section className="contact-form-section" id="contact-form">

        <div className="contact-form-info">
          <span className="section-label">GET IN TOUCH</span>

          <h2>
            Let's Make Your <span>Space Special.</span>
          </h2>

          <p>
            Tell us what you're looking for. Whether it's product
            information, an order enquiry, or a customised
            commercial fragrance solution, we're just a message away.
          </p>

          <div className="contact-info-item">
            <div className="info-icon">
              <MessageCircle />
            </div>
            <div>
              <h4>Personalised Assistance</h4>
              <p>Get help choosing the right fragrance solution.</p>
            </div>
          </div>

          <div className="contact-info-item">
            <div className="info-icon">
              <Building2 />
            </div>
            <div>
              <h4>Business Enquiries</h4>
              <p>Solutions for hotels, offices and retail spaces.</p>
            </div>
          </div>

          <div className="contact-info-item">
            <div className="info-icon">
              <Headphones />
            </div>
            <div>
              <h4>Customer Support</h4>
              <p>We're here to answer your questions.</p>
            </div>
          </div>
        </div>

        <div className="contact-form-wrapper">
          <div className="form-heading">
            <h3>Send Us A Message</h3>
            <p>Fill in the details below and we'll be in touch.</p>
          </div>

          {submitted && (
            <div className="form-success">
              Thank you! Your enquiry has been recorded in this demo.
              Please connect the backend to receive submissions.
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Full Name *</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Email Address *</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Your email address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="+91 Your number"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Subject *</label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                >
                  <option>Product Enquiry</option>
                  <option>Order Support</option>
                  <option>Bulk / Wholesale Enquiry</option>
                  <option>Commercial Scenting</option>
                  <option>Partnership</option>
                  <option>Other</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Your Message *</label>
              <textarea
                name="message"
                rows="5"
                placeholder="Tell us how we can help you..."
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button type="submit" className="contact-submit-btn">
              Send Message <Send size={17} />
            </button>
          </form>
        </div>
      </section>

      {/* BUSINESS ENQUIRY BANNER */}
      <section className="business-enquiry">
        <div className="business-enquiry-content">
          <span className="section-label">FOR BUSINESSES</span>

          <h2>
            Looking For Commercial <br />
            <span>Scenting Solutions?</span>
          </h2>

          <p>
            Bring your brand experience to life with premium
            fragrance solutions for hotels, offices, retail
            stores, restaurants and more.
          </p>

          <Link to="/contact-us" className="business-btn">
  Discuss Your Project <ArrowRight size={18} />
</Link>
        </div>
      </section>

    </main>
  );
};

export default Contact;

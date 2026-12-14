
import { useState } from "react";
import "./App.css";

const PHONE1 = "9449982537";
const PHONE2 = "7204303724";
const WHATSAPP = "919449982537";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const submitBooking = (event) => {
    event.preventDefault();

    const form = new FormData(event.currentTarget);

    const name = form.get("name");
    const phone = form.get("phone");
    const pickup = form.get("pickup");
    const destination = form.get("destination");
    const vehicle = form.get("vehicle");
    const goods = form.get("goods");

    const message = `Hello SMT Transports,

I would like to enquire about truck transportation.

Name: ${name}
Phone: ${phone}
Pickup Location: ${pickup}
Destination: ${destination}
Vehicle Required: ${vehicle}
Goods Details: ${goods || "Not specified"}

Please contact me with the details.`;

    window.open(
      `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <>
      {/* NAVBAR */}
      <header className="header">
        <div className="container navbar">
          <a href="#home" className="brand" onClick={closeMenu}>
            <img src="/smt-logo.png" alt="SMT Transports logo" />
            <div className="brand-text">
              <strong>SMT TRANSPORTS</strong>
              <small>AR • TRUCK TRANSPORTATION</small>
            </div>
          </a>

          <button
            className="menu-toggle"
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
            <a href="#home" onClick={closeMenu}>Home</a>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#fleet" onClick={closeMenu}>Our Fleet</a>
            <a href="#services" onClick={closeMenu}>Services</a>
            <a href="#routes" onClick={closeMenu}>Routes</a>
            <a href="#visiting-card" onClick={closeMenu}>Visiting Card</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
            <a className="nav-book" href="#booking" onClick={closeMenu}>
              Book a Truck
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="hero" id="home">
          <div className="hero-overlay"></div>

          <div className="container hero-content">
            <div className="hero-label">
              <span></span>
              DAILY TRANSPORT SERVICE
            </div>

            <h1>
              MOVING GOODS.
              <br />
              <span>CONNECTING CITIES.</span>
            </h1>

            <p className="hero-description">
              Daily truck transportation from Bengaluru to Hyderabad and
              from Hyderabad to Bengaluru. Your goods, our responsibility.
            </p>

            <div className="hero-buttons">
              <a href="#booking" className="btn btn-gold">
                Enquire Now <span>→</span>
              </a>

              <a href={`tel:${PHONE1}`} className="btn btn-outline">
                Call Us
              </a>
            </div>

            <p className="hero-location">
              <span>📍</span> Bagepalli, Karnataka
            </p>
          </div>

          <div className="hero-bottom">
            <div className="container hero-bottom-inner">
              <span>SMT TRANSPORTS</span>
              <span>TRUST • SERVICE • COMMITMENT</span>
            </div>
          </div>
        </section>

        {/* VIDEO SHOWCASE */}
        <section className="video-section" id="video">
          <div className="container">
            <div className="section-heading">
              <div className="section-label">
                A GLIMPSE OF OUR JOURNEY
              </div>
              <h2>
                SMT <span>ON THE ROAD</span>
              </h2>
              <p>
                Experience the trucks and spirit of SMT Transports.
              </p>
            </div>

            <div className="video-container">
              <video
                controls
                playsInline
                preload="metadata"
                poster="/trucks.jpg"
              >
                <source
                  src="/smt-fleet-video-new.mp4"
                  type="video/mp4"
                />
                Your browser does not support HTML video.
              </video>
              <div className="video-caption">
                <span>SMT TRANSPORTS</span>
                <span>OUR FLEET • OUR JOURNEY</span>
              </div>
            </div>
          </div>
        </section>

        {/* QUICK FACTS */}
        <section className="quick-facts">
          <div className="container facts-grid">
            <div className="fact">
              <span className="fact-icon">🚚</span>
              <div>
                <h3>20 &amp; 22 Feet</h3>
                <p>Vehicle Options</p>
              </div>
            </div>

            <div className="fact">
              <span className="fact-icon">↔</span>
              <div>
                <h3>Bengaluru ↔ Hyderabad</h3>
                <p>Transport Route</p>
              </div>
            </div>

            <div className="fact">
              <span className="fact-icon">🗓️</span>
              <div>
                <h3>Daily Service</h3>
                <p>Regular Operations</p>
              </div>
            </div>

            <div className="fact">
              <span className="fact-icon">📞</span>
              <div>
                <h3>Direct Enquiry</h3>
                <p>Contact Our Team</p>
              </div>
            </div>
          </div>
        </section>

        {/* COMPANY INTRODUCTION */}
        <section className="company-intro section-padding">
          <div className="container intro-content">
            <div className="section-label">WELCOME TO SMT TRANSPORTS</div>
            <h2>
              A TRUSTED NAME IN <span>TRUCK TRANSPORTATION</span>
            </h2>

            <p>
              SMT Transports is based in Bagepalli, Chikkaballapur
              District, Karnataka. We provide daily truck transportation
              services in both directions: Bengaluru to Hyderabad and
              Hyderabad to Bengaluru. With 20 Feet
              and 22 Feet vehicle options, we help customers move their
              goods through a direct and convenient enquiry process.
            </p>

            <a href="#about" className="text-link">
              Discover Our Company <span>→</span>
            </a>
          </div>
        </section>

        {/* ABOUT */}
        <section className="about-section section-padding" id="about">
          <div className="container about-grid">
            <div className="about-image-wrap">
              <img
                className="proprietor-image"
                src="/Akash-pic.jpeg"
                alt="Akash P.S. - Business Representative of SMT Transports"
              />
              <div className="about-image-frame"></div>
              <div className="image-caption">
                <span>AKASH P.S.</span>
                <small>BUSINESS REPRESENTATIVE</small>
              </div>
            </div>

            <div className="about-content">
              <div className="section-label">MEET OUR REPRESENTATIVE</div>
              <h2>
                AKASH P.S.
                <br />
                <span>DRIVING THE VISION OF SMT TRANSPORTS.</span>
              </h2>

              <p>
                Akash P.S. is the Business Representative of SMT Transports,
                a truck transportation business based in Bagepalli,
                Chikkaballapur District, Karnataka. He works alongside
                his father, B.R. Sriram, the Proprietor of the company,
                in representing the business and connecting with customers.
              </p>

              <p>
                SMT Transports focuses on goods transportation services
                from Bengaluru to Hyderabad and from Hyderabad to Bengaluru.
                With daily transportation operations, the company provides
                customers with a direct way to enquire about their
                transportation requirements and vehicle availability.
              </p>

              <p>
                The business offers 20 Feet and 22 Feet vehicle options
                to support different goods transportation requirements.
                Customers can contact SMT Transports to discuss pickup
                locations, destinations, vehicle needs and goods details.
              </p>

              <p>
                As a Business Representative, Akash P.S. serves as a
                point of contact for business communication and customer
                enquiries. He helps customers understand the available
                transportation options and connect with SMT Transports.
              </p>

              <p>
                SMT Transports values clear communication, professional
                coordination and strong customer relationships. The
                business looks forward to connecting customers through
                its two-way Bengaluru–Hyderabad transportation route.
              </p>

              <div className="proprietor-details">
                <div className="gold-line"></div>
                <div>
                  <h3>Akash P.S.</h3>
                  <p>Business Representative, SMT Transports</p>
                  <h3 className="owner-name">B.R. Sriram</h3>
                  <p className="owner-role">Proprietor, SMT Transports</p>
                </div>
              </div>

              <a href="#contact" className="btn btn-dark">
                Contact Us <span>→</span>
              </a>
            </div>
          </div>
        </section>

        {/* DIGITAL VISITING CARD */}
        <section className="visiting-card-section section-padding" id="visiting-card">
          <div className="container">
            <div className="section-heading">
              <div className="section-label">SMT TRANSPORTS</div>
              <h2>OUR <span>BUSINESS CARD</span></h2>
              <p>Professional transportation. Direct communication.</p>
            </div>

            <div className="business-card-image-wrap">
              <img
                src="/visiting-card.jpeg"
                alt="SMT Transports Business Visiting Card"
                className="business-card-image"
              />
              <a
                className="business-card-whatsapp"
                href={`https://wa.me/${WHATSAPP}`}
                target="_blank"
                rel="noreferrer"
              >
                CONTACT ON WHATSAPP →
              </a>
            </div>
          </div>
        </section>

        {/* FLEET */}
        <section className="fleet-section section-padding" id="fleet">
          <div className="container">
            <div className="section-heading">
              <div className="section-label">OUR VEHICLES</div>
              <h2>
                OUR <span>FLEET</span>
              </h2>
              <p>
                Vehicle options designed for your transportation
                requirements.
              </p>
            </div>

            <div className="fleet-grid">
              <article className="fleet-card">
                <div className="fleet-image">
                  <img src="/20-feet.jpeg" alt="20 Feet Truck" />
                  <div className="fleet-tag">VEHICLE OPTION 01</div>
                </div>

                <div className="fleet-info">
                  <div className="fleet-title">
                    <div>
                      <div className="fleet-small">TRUCK CATEGORY</div>
                      <h3>20 FEET VEHICLE</h3>
                    </div>
                    <span className="fleet-number">01</span>
                  </div>

                  <p>
                    A 20 Feet vehicle option for suitable goods
                    transportation requirements.
                  </p>

                  <a href="#booking" className="text-link">
                    Enquire About This Vehicle 
                  </a>
                </div>
              </article>

              <article className="fleet-card">
                <div className="fleet-image">
                  <img src="/22-feet.jpeg" alt="22 Feet Truck" />
                  <div className="fleet-tag">VEHICLE OPTION 02</div>
                </div>

                <div className="fleet-info">
                  <div className="fleet-title">
                    <div>
                      <div className="fleet-small">TRUCK CATEGORY</div>
                      <h3>22 FEET VEHICLE</h3>
                    </div>
                    <span className="fleet-number">02</span>
                  </div>

                  <p>
                    A 22 Feet vehicle option for suitable goods
                    transportation requirements.
                  </p>

                  <a href="#booking" className="text-link">
                    Enquire About This Vehicle →
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="services-section section-padding" id="services">
          <div className="container">
            <div className="section-heading">
              <div className="section-label">WHAT WE DO</div>
              <h2>
                OUR <span>SERVICES</span>
              </h2>
              <p>
                Transportation solutions focused on moving your goods.
              </p>
            </div>

            <div className="services-grid">
              <article className="service-card">
                <div className="service-icon">🚚</div>
                <h3>Truck Transportation</h3>
                <p>
                  Truck transportation services for goods movement
                  between our operating locations.
                </p>
              </article>

              <article className="service-card">
                <div className="service-icon">📦</div>
                <h3>Goods Movement</h3>
                <p>
                  Transportation support for customers who need goods
                  moved by truck.
                </p>
              </article>

              <article className="service-card">
                <div className="service-icon">🛣️</div>
                <h3>Intercity Routes</h3>
                <p>
                  Daily transportation in both directions: Bengaluru to Hyderabad
                  and Hyderabad to Bengaluru.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* ROUTES */}
        <section className="routes-section section-padding" id="routes">
          <div className="container routes-grid">
            <div className="routes-content">
              <div className="section-label">OUR OPERATING ROUTE</div>

              <h2>
                CONNECTING
                <br />
                <span>TWO MAJOR CITIES.</span>
              </h2>

              <p>
                SMT Transports operates daily transportation services
                from Bengaluru to Hyderabad and from Hyderabad to Bengaluru.
                Services are available in both directions.
              </p>

              <a href="#booking" className="btn btn-gold">
                Enquire for Transport <span>→</span>
              </a>
            </div>

            <div className="route-visual">
              <div className="route-city">
                <span className="route-dot"></span>
                <div>
                  <small>ONE END OF THE ROUTE</small>
                  <h3>BENGALURU</h3>
                </div>
              </div>

              <div className="route-line">
                <span className="route-truck">🚚</span>
              </div>

              <div className="route-city">
                <span className="route-dot"></span>
                <div>
                  <small>THE OTHER END</small>
                  <h3>HYDERABAD</h3>
                </div>
              </div>

              <div className="route-daily">
                <span>●</span> DAILY SERVICE • BOTH DIRECTIONS
              </div>
            </div>
          </div>
        </section>

        {/* BOOKING ENQUIRY */}
        <section className="booking-section section-padding" id="booking">
          <div className="container booking-grid">
            <div className="booking-content">
              <div className="section-label">TRANSPORT ENQUIRY</div>

              <h2>
                NEED A TRUCK?
                <br />
                <span>LET'S TALK.</span>
              </h2>

              <p>
                Share your transportation requirements. Fill in the
                enquiry form and continue the conversation with us
                through WhatsApp.
              </p>

              <div className="booking-contact">
                <div className="booking-contact-icon">📞</div>
                <div>
                  <small>CALL FOR ENQUIRIES</small>
                  <a href={`tel:${PHONE1}`}>{PHONE1}</a>
                </div>
              </div>
            </div>

            <form className="booking-form" onSubmit={submitBooking}>
              <h3>BOOKING ENQUIRY</h3>
              <p>Enter your details below.</p>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Your Name *</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Enter your name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="Enter phone number"
                    pattern="[0-9+\-\s]{10,15}"
                    title="Enter a valid phone number"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="pickup">Pickup Location *</label>
                  <input
                    id="pickup"
                    name="pickup"
                    type="text"
                    placeholder="Pickup city"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="destination">Destination *</label>
                  <input
                    id="destination"
                    name="destination"
                    type="text"
                    placeholder="Destination city"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="vehicle">Vehicle Required *</label>
                <select id="vehicle" name="vehicle" required defaultValue="20 Feet Vehicle">
                  <option value="20 Feet Vehicle">20 Feet Vehicle</option>
                  <option value="22 Feet Vehicle">22 Feet Vehicle</option>
                  <option value="Need guidance">Need guidance</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="goods">Goods Details</label>
                <textarea
                  id="goods"
                  name="goods"
                  placeholder="Describe the goods you want to transport"
                  rows="4"
                ></textarea>
              </div>

              <button type="submit" className="btn btn-gold submit-btn">
                Send Enquiry on WhatsApp <span>→</span>
              </button>

              <small className="form-note">
                This form sends an enquiry through WhatsApp. Your booking
                is not confirmed until SMT Transports confirms it.
              </small>
            </form>
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact-section section-padding" id="contact">
          <div className="container">
            <div className="section-heading">
              <div className="section-label">GET IN TOUCH</div>
              <h2>
                CONTACT <span>US</span>
              </h2>
              <p>
                Contact SMT Transports for your transportation enquiries.
              </p>
            </div>

            <div className="contact-grid">
              <div className="contact-card">
                <span className="contact-icon">📍</span>
                <h3>Our Location</h3>
                <p>Bagepalli, Chikkaballapur District, Karnataka</p>
              </div>

              <div className="contact-card">
                <span className="contact-icon">📞</span>
                <h3>Phone Number 1</h3>
                <a href={`tel:${PHONE1}`}>{PHONE1}</a>
              </div>

              <div className="contact-card">
                <span className="contact-icon">📱</span>
                <h3>Phone Number 2</h3>
                <a href={`tel:${PHONE2}`}>{PHONE2}</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container">
          <div className="footer-main">
            <div className="footer-brand">
              <img src="/smt-logo.png" alt="SMT Transports" />
              <p>
                SMT Transports provides daily truck transportation
                services from Bengaluru to Hyderabad and from Hyderabad to Bengaluru.
                Services are available in both directions.
              </p>
            </div>

            <div className="footer-links">
              <h3>QUICK LINKS</h3>
              <a href="#home">Home</a>
              <a href="#about">About Us</a>
              <a href="#fleet">Our Fleet</a>
              <a href="#services">Services</a>
              <a href="#contact">Contact</a>
            </div>

            <div className="footer-links">
              <h3>CONTACT</h3>
              <a href={`tel:${PHONE1}`}>{PHONE1}</a>
              <a href={`tel:${PHONE2}`}>{PHONE2}</a>
              <p>Bagepalli, Karnataka</p>
              <p>Bengaluru ↔ Hyderabad (both directions)</p>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} SMT Transports. All Rights Reserved.</span>
            <span>Powered by Trust &amp; Commitment.</span>
            <div className="gift-credit">
  <p>Website lovingly gifted by</p>
  <h4>Harshitha Reddy ❤️</h4>
</div>
          </div>
        </div>
      </footer>

      {/* WHATSAPP FLOATING BUTTON */}
      <a
        className="whatsapp-float"
        href={`https://wa.me/${WHATSAPP}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Contact SMT Transports on WhatsApp"
      >
        ☎
      </a>
    </>
  );
}

export default App;

import { useState } from "react";
import "./App.css";

const treatments = [
  {
    name: "Swedish Massage",
    duration: "60 min",
    price: "₦35,000",
    description:
      "Gentle flowing techniques designed to release tension and restore calm.",
  },
  {
    name: "Deep Tissue Massage",
    duration: "60 min",
    price: "₦40,000",
    description:
      "Focused pressure for deeper muscular tension and everyday stress.",
  },
  {
    name: "Rejuvenating Facial",
    duration: "60 min",
    price: "₦35,000",
    description:
      "A refreshing facial ritual designed to leave your skin feeling renewed.",
  },
  {
    name: "Hammam Experience",
    duration: "60 min",
    price: "₦45,000",
    description:
      "Warm steam, deep cleansing and a quiet reset for body and mind.",
  },
];

function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedTreatment, setSelectedTreatment] = useState("");
  const [bookingSubmitted, setBookingSubmitted] = useState(false);

  const openBooking = (treatment = "") => {
    setSelectedTreatment(treatment);
    setBookingSubmitted(false);
    setBookingOpen(true);
  };

  const closeBooking = () => {
    setBookingOpen(false);
    setBookingSubmitted(false);
  };

  return (
    <div className="app">
      <div className="announcement">
        A sanctuary for beauty, relaxation & wellness · Magodo, Lagos
      </div>

      <header className="navbar">
        <a href="#home" className="logo">
          <span className="logo-mark">D</span>

          <span>
            <strong>DELUXE</strong>
            <small>MEDSPA & WELLNESS</small>
          </span>
        </a>

        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          ☰
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#home" onClick={() => setMenuOpen(false)}>
            Home
          </a>

          <a href="#experience" onClick={() => setMenuOpen(false)}>
            Experience
          </a>

          <a href="#treatments" onClick={() => setMenuOpen(false)}>
            Treatments
          </a>

          <a href="#about" onClick={() => setMenuOpen(false)}>
            About
          </a>

          <button
            className="nav-button"
            onClick={() => {
              openBooking();
              setMenuOpen(false);
            }}
          >
            Book a Visit
          </button>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="eyebrow">MAGODO · LAGOS</p>

            <h1>
              Come in stressed.
              <br />
              <em>Leave renewed.</em>
            </h1>

            <p className="hero-description">
              A private space for unhurried self-care. Discover premium
              massage, facial and wellness experiences designed to help you
              slow down and feel your best.
            </p>

            <div className="hero-actions">
              <button
                className="primary-button"
                onClick={() => openBooking()}
              >
                Book an Appointment ↗
              </button>

              <a href="#treatments" className="text-button">
                Explore treatments
              </a>
            </div>

            <div className="hero-meta">
              <span>Tue–Sun</span>
              <i />
              <span>9AM–7PM</span>
              <i />
              <span>Magodo GRA</span>
            </div>
          </div>

          <div className="hero-image">
            <div className="image-card">
              <img
                src="/images/spa-room.jpg"
                alt="Relaxing spa treatment room"
                className="image-photo"
              />

              <div className="image-overlay" />

              <div className="image-label">
                THE DELUXE
                <br />
                <span>EXPERIENCE</span>
              </div>
            </div>

            <div className="floating-card">
              <span>01</span>

              <strong>
                Relaxation
                <br />
                starts here.
              </strong>
            </div>
          </div>
        </section>

        <section className="trust-strip">
          <div>
            <strong>01</strong>

            <span>
              Premium wellness
              <br />
              experiences
            </span>
          </div>

          <div>
            <strong>02</strong>

            <span>
              Thoughtful care
              <br />
              for every visit
            </span>
          </div>

          <div>
            <strong>03</strong>

            <span>
              Magodo's private
              <br />
              self-care sanctuary
            </span>
          </div>
        </section>

        <section className="section" id="experience">
          <div className="section-intro">
            <p className="eyebrow">THE EXPERIENCE</p>

            <h2>
              Your time to <em>unwind.</em>
            </h2>

            <p>
              From the first breath to the final step out, every detail is
              designed to move you from busy to balanced.
            </p>
          </div>

          <div className="experience-grid">
            <article className="experience-card dark">
              <span>01</span>

              <h3>Arrive</h3>

              <p>
                Step away from the noise and into a calm, private environment.
              </p>
            </article>

            <article className="experience-card">
              <span>02</span>

              <h3>Restore</h3>

              <p>
                Choose a treatment that meets what your body and mind need
                today.
              </p>
            </article>

            <article className="experience-card sand">
              <span>03</span>

              <h3>Renew</h3>

              <p>
                Leave refreshed, lighter and ready to carry the calm with you.
              </p>
            </article>
          </div>
        </section>

        <section className="section treatments" id="treatments">
          <div className="section-heading">
            <div>
              <p className="eyebrow">TREATMENTS</p>

              <h2>
                Choose your <em>reset.</em>
              </h2>
            </div>

            <p>
              Curated treatments for relaxation, skin renewal and everyday
              wellness.
            </p>
          </div>

          <div className="treatment-grid">
            {treatments.map((treatment, index) => (
              <article className="treatment-card" key={treatment.name}>
                <div className="treatment-number">
                  0{index + 1}
                </div>

                <h3>{treatment.name}</h3>

                <p>{treatment.description}</p>

                <div className="treatment-bottom">
                  <span>
                    {treatment.duration} · {treatment.price}
                  </span>

                  <button
                    onClick={() => openBooking(treatment.name)}
                  >
                    Book ↗
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="feature">
          <div className="feature-visual">
            <img
              src="/images/facial-treatment.jpg"
              alt="Facial treatment at a spa"
              className="feature-photo"
            />

            <div className="feature-circle">
              YOUR
              <br />
              <span>GLOW</span>
              <br />
              <em>JOURNEY</em>
            </div>
          </div>

          <div className="feature-content">
            <p className="eyebrow">WHY DELUXE</p>

            <h2>
              Luxury is
              <br />
              <em>how you feel.</em>
            </h2>

            <p>
              We believe wellness should feel personal, peaceful and
              effortless. Whether you're coming in for a quiet massage, a
              facial reset or a shared experience, your time here belongs to
              you.
            </p>

            <button
              className="outline-button"
              onClick={() => openBooking()}
            >
              Plan your visit ↗
            </button>
          </div>
        </section>

        <section className="section about" id="about">
          <div>
            <p className="eyebrow">FIND US</p>

            <h2>
              Your next reset
              <br />
              <em>is closer than you think.</em>
            </h2>
          </div>

          <div className="about-details">
            <p>
              20B Adekunle Banjo Street
              <br />
              Magodo GRA Phase 2, Lagos
            </p>

            <p>
              <strong>Tuesday–Sunday</strong>
              <br />
              9:00 AM – 7:00 PM
            </p>

            <a href="tel:+2348084611176">
              +234 808 461 1176
            </a>

            <button
              className="primary-button"
              onClick={() => openBooking()}
            >
              Book a Visit ↗
            </button>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-logo">
          <span className="logo-mark">D</span>

          <div>
            <strong>DELUXE</strong>
            <small>MEDSPA & WELLNESS</small>
          </div>
        </div>

        <span>Beauty · Relaxation · Wellness</span>

        <span>© 2026 Deluxe Medspa & Wellness Center</span>
      </footer>

      {bookingOpen && (
        <div
          className="modal-background"
          onClick={closeBooking}
        >
          <div
            className="booking-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="close-button"
              onClick={closeBooking}
              aria-label="Close booking form"
            >
              ×
            </button>

            {!bookingSubmitted ? (
              <>
                <p className="eyebrow">BOOK YOUR VISIT</p>

                <h2>
                  Reserve your <em>reset.</em>
                </h2>

                <p className="modal-description">
                  Choose a treatment and preferred time. We'll confirm your
                  appointment.
                </p>

                <form
                  onSubmit={(event) => {
                    event.preventDefault();
                    setBookingSubmitted(true);
                  }}
                >
                  <label>
                    Treatment

                    <select
                      required
                      value={selectedTreatment}
                      onChange={(event) =>
                        setSelectedTreatment(event.target.value)
                      }
                    >
                      <option value="">
                        Select a treatment
                      </option>

                      {treatments.map((treatment) => (
                        <option
                          key={treatment.name}
                          value={treatment.name}
                        >
                          {treatment.name}
                        </option>
                      ))}
                    </select>
                  </label>

                  <div className="form-row">
                    <label>
                      Date
                      <input type="date" required />
                    </label>

                    <label>
                      Preferred time

                      <select required>
                        <option value="">
                          Choose time
                        </option>

                        <option>9:00 AM</option>
                        <option>11:00 AM</option>
                        <option>1:00 PM</option>
                        <option>3:00 PM</option>
                        <option>5:00 PM</option>
                      </select>
                    </label>
                  </div>

                  <div className="form-row">
                    <label>
                      Name
                      <input
                        placeholder="Your name"
                        required
                      />
                    </label>

                    <label>
                      Phone
                      <input
                        placeholder="080..."
                        required
                      />
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="primary-button full-width"
                  >
                    Request Appointment ↗
                  </button>
                </form>

                <p className="whatsapp-note">
                  Prefer WhatsApp?{" "}
                  <a
                    href="https://wa.me/2348084611176"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Chat with Deluxe
                  </a>
                </p>
              </>
            ) : (
              <div className="booking-success">
                <div className="success-mark">✓</div>

                <h2>
                  Request <em>received.</em>
                </h2>

                <p>
                  Thank you. Your appointment request has been received.
                  Deluxe will contact you to confirm your visit.
                </p>

                <button
                  className="primary-button"
                  onClick={closeBooking}
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
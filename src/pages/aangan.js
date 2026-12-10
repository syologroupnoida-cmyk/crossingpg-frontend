import Head from "next/head";
import { useState } from "react";

const events = [
  "Birthday Parties",
  "Wedding Anniversaries",
  "Pre-Wedding Celebrations",
  "Family Get-Togethers",
  "Friends & Bachelors Parties",
  "Corporate Meetings",
  "Private Parties",
  "Small Functions",
];

const gallery = [
  ["exterior.png", "Aangan exterior and swimming pool"],
  ["living-room.png", "Luxury living and dining area"],
  ["bedroom-1.png", "Premium bedroom"],
  ["bedroom-2.png", "Elegant bedroom"],
  ["bedroom-3.png", "Spacious bedroom"],
  ["night-view.png", "Garden and pool at night"],
];

export default function Aangan() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <Head>
        <title>Aangan | Luxury Private Villa in Noida</title>
        <meta
          name="description"
          content="Book Aangan, a luxury 3 BHK private villa with garden and swimming pool in Sector 112, Noida."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <header className="angan-header">
        <div className="angan-container angan-nav">
          <a href="/" className="angan-brand" aria-label="Crossing PG home">
            <img src="/images/aangan/logo.png" alt="Aangan" />
          </a>
          <nav className="angan-links" aria-label="Aangan navigation">
            <a href="#about">About</a>
            <a href="#gallery">Gallery</a>
            <a href="#events">Events</a>
            <a href="#pricing">Pricing</a>
          </nav>
          <a href="#enquiry" className="angan-button angan-button-small">
            Check Availability
          </a>
        </div>
      </header>

      <main>
        <section className="angan-hero">
          <img
            className="angan-hero-image"
            src="/images/aangan/night-view.png"
            alt="Aangan luxury villa with garden and pool"
          />
          <div className="angan-hero-overlay">
            <div className="angan-container angan-hero-content">
              <span className="angan-eyebrow">SECTOR 112 · NOIDA</span>
              <h1>Your Private Space.<br /><em>Your Special Moments.</em></h1>
              <p>
                A luxury private villa created for intimate celebrations,
                peaceful stays and memorable get-togethers.
              </p>
              <div className="angan-hero-actions">
                <a href="#enquiry" className="angan-button">Plan Your Event</a>
                <a href="#gallery" className="angan-button angan-button-outline">Explore the Villa</a>
              </div>
            </div>
          </div>
        </section>

        <section className="angan-section" id="about">
          <div className="angan-container angan-about">
            <div className="angan-about-copy">
              <span className="angan-label">WELCOME TO ANGAN BNB</span>
              <h2>More Than a Villa.<br /><em>It is your own Aangan.</em></h2>
              <p>
                Aangan is a premium private villa offering an
                aesthetic, luxurious and comfortable space for families,
                couples, friends and corporate groups.
              </p>
              <p>
                Enjoy spacious interiors, a beautiful garden and a private
                swimming pool in one peaceful destination.
              </p>
              <div className="angan-location">📍 Sector 112, Noida, Uttar Pradesh</div>
            </div>
            <div className="angan-about-images">
              <img
                className="angan-about-main"
                src="/images/aangan/exterior.png"
                alt="Aangan garden and pool"
              />
              <img
                className="angan-about-small"
                src="/images/aangan/living-room.png"
                alt="Aangan living room"
              />
            </div>
          </div>
        </section>

        <section className="angan-section angan-feature-section">
          <div className="angan-container">
            <div className="angan-heading">
              <span className="angan-label">THE ANGAN EXPERIENCE</span>
              <h2>Luxury in Every <em>Corner</em></h2>
            </div>
            <div className="angan-feature-grid">
              {[
                ["3", "Luxury bedrooms"],
                ["1", "Private swimming pool"],
                ["360°", "Indoor & outdoor space"],
                ["NCR", "Ideal celebration destination"],
              ].map(([value, label]) => (
                <div className="angan-feature" key={label}>
                  <strong>{value}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="angan-section" id="gallery">
          <div className="angan-container">
            <div className="angan-heading angan-heading-center">
              <span className="angan-label">DISCOVER THE SPACE</span>
              <h2>Aesthetic. Spacious. <em>Unforgettable.</em></h2>
            </div>
            <div className="angan-gallery">
              {gallery.map(([image, alt]) => (
                <img
                  key={image}
                  src={`/images/aangan/${image}`}
                  alt={alt}
                  loading="lazy"
                />
              ))}
            </div>
          </div>
        </section>

        <section className="angan-section angan-events" id="events">
          <div className="angan-container">
            <div className="angan-heading angan-heading-center">
              <span className="angan-label">CELEBRATE WITH US</span>
              <h2>Made for Your <em>Special Moments</em></h2>
            </div>
            <div className="angan-events-grid">
              {events.map((event, index) => (
                <div className="angan-event" key={event}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{event}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="angan-section" id="pricing">
          <div className="angan-container angan-pricing">
            <div>
              <span className="angan-label">PRICING</span>
              <h2>Choose Your <em>Celebration</em></h2>
              <p>
                Final pricing depends on the number of guests, date, duration
                and type of event.
              </p>
            </div>
            <div className="angan-price-card">
              <div>
                <span>Monday – Thursday</span>
                <strong>₹15,000 – ₹20,000</strong>
              </div>
              <div>
                <span>Friday – Sunday</span>
                <strong>Up to ₹25,000</strong>
              </div>
              <a href="#enquiry" className="angan-button">Request a Quote</a>
            </div>
          </div>
        </section>

        <section className="angan-section angan-enquiry" id="enquiry">
          <div className="angan-container angan-enquiry-grid">
            <div>
              <span className="angan-label angan-label-light">PRIVATE BOOKINGS</span>
              <h2>Your Special Day Starts <em>Here.</em></h2>
              <p>
                Share your occasion, preferred date and guest count. Our team
                will help you plan the perfect Aangan experience.
              </p>
            </div>
            <form className="angan-form" onSubmit={handleSubmit}>
              {submitted ? (
                <div className="angan-success">
                  <strong>Thank you for your enquiry.</strong>
                  <span>Our team will contact you with availability and details.</span>
                </div>
              ) : (
                <>
                  <input required name="name" placeholder="Your name" />
                  <input required name="phone" type="tel" placeholder="Phone number" />
                  <input name="date" type="date" aria-label="Preferred date" />
                  <select name="event" defaultValue="">
                    <option value="" disabled>Type of occasion</option>
                    {events.map((event) => (
                      <option key={event} value={event}>{event}</option>
                    ))}
                  </select>
                  <textarea name="message" placeholder="Guest count and message" />
                  <button type="submit" className="angan-button">Send Enquiry</button>
                </>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer className="angan-footer">
        <div className="angan-container">
          <img src="/images/aangan/logo.png" alt="Aangan" />
          <p>Your Private Space. Your Special Moments. Your Aangan.</p>
          <a href="/" className="angan-back-link">← Back to Crossing PG</a>
        </div>
      </footer>
    </>
  );
}

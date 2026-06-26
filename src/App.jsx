import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  CalendarDays,
  HeartHandshake,
  Mail,
  MapPin,
  Menu,
  ShoppingBag,
  Sparkles,
  X,
} from "lucide-react";
import logo from "../logo.png";

const links = {
  booking: "#contact",
  donate: "#donate",
  shop: "https://example.com/shop",
};

const photos = {
  hero: "https://images.unsplash.com/photo-1551727974-8af20a3322f1?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  about: "https://images.unsplash.com/photo-1611432580340-af48bd7549ed?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  events: "https://images.unsplash.com/photo-1739302750675-042ed497a429?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
};

const events = [
  {
    title: "Retirement Readiness Circle",
    date: "Coming Soon",
    text: "A guided conversation on identity, routines, relationships, and the transition out of full-time work.",
  },
  {
    title: "Purpose After the Paycheck",
    date: "Coming Soon",
    text: "A workshop for reconnecting with strengths, curiosity, service, and meaningful next-chapter goals.",
  },
  {
    title: "Community & Adventure Planning",
    date: "Coming Soon",
    text: "A relaxed session for designing experiences, travel dreams, learning plans, and supportive social rhythms.",
  },
];

function App() {
  const [submitted, setSubmitted] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const revealTargets = document.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.16 }
    );

    revealTargets.forEach((target) => observer.observe(target));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const collapseAt = 96;
    const expandAt = 24;

    function updateHeaderState() {
      setIsScrolled((current) => {
        if (!current && window.scrollY > collapseAt) {
          return true;
        }

        if (current && window.scrollY < expandAt) {
          return false;
        }

        return current;
      });
    }

    updateHeaderState();
    window.addEventListener("scroll", updateHeaderState, { passive: true });

    return () => window.removeEventListener("scroll", updateHeaderState);
  }, []);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <main>
      <header
        className={`site-header${isScrolled ? " is-scrolled" : ""}${
          isMenuOpen ? " is-menu-open" : ""
        }`}
      >
        <a className="brand" href="#top" aria-label="Third Quarter Living home">
          <img src={logo} alt="" />
          {/* <span>Third Quarter Living</span> */}
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-controls="main-navigation"
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setIsMenuOpen((current) => !current)}
        >
          {isMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
        </button>
        <nav id="main-navigation" aria-label="Main navigation">
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#events" onClick={closeMenu}>Events</a>
          <a href="#shop" onClick={closeMenu}>Shop</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>
      </header>

      <section className="hero" id="top" data-reveal>
        <div className="hero-copy" data-reveal>
          <p className="eyebrow">Retirement transition coaching</p>
          <h1>Design Your Next Chapter on Purpose</h1>
          <p>
            Third Quarter Living helps you move into retirement with support,
            clarity, connection, and room to imagine what comes next.
          </p>
          <div className="hero-actions">
            <a className="button primary" href={links.booking}>
              Book a consultation
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a className="button secondary" href="#about">
              Learn more
            </a>
          </div>
        </div>
        <div className="hero-media" aria-label="Smiling mature Black woman" data-reveal>
          <img src={photos.hero} alt="" />
          {/* <div className="hero-note">
            <Sparkles size={20} aria-hidden="true" />
            Coaching, community, support, and meaningful experiences.
          </div> */}
        </div>
      </section>

      <section className="section about" id="about" data-reveal>
        <div className="section-image" data-reveal>
          <img src={photos.about} alt="Black women gathered in community" />
        </div>
        <div className="section-copy" data-reveal>
          <p className="eyebrow">About us</p>
          <h2>A guided transition into a fuller season of life.</h2>
          <p>
            Third Quarter Living is built for women who are ready to define
            retirement as more than leaving a career. It is a place to explore
            identity, friendship, service, wellness, adventure, and purpose.
          </p>
          <div className="statement-grid">
            <article>
              <h3>Mission</h3>
              <p>
                To guide Black women through the transition into retirement
                with clarity, confidence, and purpose by addressing every
                dimension of their life, not just their finances.
              </p>
            </article>
            <article>
              <h3>Vision</h3>
              <p>
                To become the most trusted and culturally resonant retirement
                transition brand for Black women, redefining this season of life
                as one of growth, connection, adventure, and fulfillment.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section events" id="events" data-reveal>
        <div className="section-heading" data-reveal>
          <p className="eyebrow">Upcoming events</p>
          <h2>Gatherings for planning, connection, and discovery.</h2>
        </div>
        <div className="event-grid">
          {events.map((event) => (
            <article className="event-card" key={event.title} data-reveal>
              <CalendarDays size={24} aria-hidden="true" />
              <p>{event.date}</p>
              <h3>{event.title}</h3>
              <span>{event.text}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="feature-strip" data-reveal>
        <img src={photos.events} alt="Black woman in a coaching conversation" data-reveal />
        <div data-reveal>
          <p className="eyebrow">Experience oriented</p>
          <h2>Retirement can be designed around who you are becoming.</h2>
          <p>
            Coaching sessions and community experiences help turn open time into
            choices you can name, test, and enjoy.
          </p>
        </div>
      </section>

      <section className="section split" id="shop" data-reveal>
        <div data-reveal>
          <p className="eyebrow">Shop</p>
          <h2>Resources shop coming soon.</h2>
          <p>
            This space is reserved for future Third Quarter Living resources,
            workbooks, and curated products.
          </p>
        </div>
        <a className="shop-link" href={links.shop} target="_blank" rel="noreferrer">
          <ShoppingBag size={20} aria-hidden="true" />
          Placeholder shop link
          <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </section>

      <section className="section donate" id="donate" data-reveal>
        <div data-reveal>
          <p className="eyebrow">Donate</p>
          <h2>Support the mission.</h2>
          <p>
            Help expand access to coaching, community experiences, and
            retirement transition resources for women designing this season with
            intention.
          </p>
        </div>
        <a className="button primary" href={links.donate}>
          <HeartHandshake size={18} aria-hidden="true" />
          Make a contribution
        </a>
      </section>

      <section className="section contact" id="contact" data-reveal>
        <div className="contact-copy" data-reveal>
          <p className="eyebrow">Contact</p>
          <h2>Start with a conversation.</h2>
          <p>
            Use the form to ask about coaching, events, donations, or the future
            shop. A real form service can be connected when you are ready.
          </p>
          <div className="contact-lines">
            <span>
              <Mail size={18} aria-hidden="true" />
              hello@thirdquarterliving.com
            </span>
            <span>
              <MapPin size={18} aria-hidden="true" />
              Virtual and community-based programs
            </span>
          </div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit} data-reveal>
          <label>
            Name
            <input type="text" name="name" required />
          </label>
          <label>
            Email
            <input type="email" name="email" required />
          </label>
          <label>
            I am interested in
            <select name="interest" defaultValue="consultation">
              <option value="consultation">Booking a consultation</option>
              <option value="events">Upcoming events</option>
              <option value="donation">Making a donation</option>
              <option value="shop">Shop updates</option>
            </select>
          </label>
          <label>
            Message
            <textarea name="message" rows="5" required />
          </label>
          <button className="button primary" type="submit">
            Send message
            <ArrowUpRight size={18} aria-hidden="true" />
          </button>
          {submitted && (
            <p className="form-note" role="status">
              Thanks. This demo form is ready for a form-service connection.
            </p>
          )}
        </form>
      </section>

      <footer>
        <img src={logo} alt="Third Quarter Living" />
        <p>Design Your Next Chapter on Purpose</p>
      </footer>
    </main>
  );
}

export default App;

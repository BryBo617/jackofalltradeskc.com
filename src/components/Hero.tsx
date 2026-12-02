import './Hero.css';

export default function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" id="home">
      <div className="hero-overlay" />
      <div className="hero-content">
        <p className="hero-tagline">Kansas City's Listing &amp; Closing Handyman</p>
        <img src="./logo.png" alt="logo" width={500} />
        <p className="hero-subtitle">
          Helping Kansas City homeowners and realtors complete punch lists,
          prepare for inspections, and protect listing and closing timelines.
        </p>
        <div className="hero-actions">
          <button className="btn-primary" onClick={() => scrollTo('schedule')}>
            Book a Free Estimate
          </button>
          <button
            className="btn-secondary"
            onClick={() => scrollTo('services')}
          >
            See Our Services
          </button>
        </div>
      </div>
    </section>
  );
}

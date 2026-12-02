import aboutStatsImg from '../assets/about-stats.jpg';
import './About.css';

// const stats = [
//   { value: '10+', label: 'Years Experience' },
//   { value: '500+', label: 'Happy Clients' },
//   { value: '50+', label: 'Realtor Partners' },
//   { value: '100%', label: 'Satisfaction Guarantee' },
// ];

export default function About() {
  return (
    <section className="about" id="about">
      <div className="section-container">
        <div className="about-layout">
          <section>
            <span className="section-badge">About Us</span>
            <h2 className="section-title">
              Reliable Help for Home Sellers and the Realtors Who Support Them.
            </h2>
          </section>
          <section className="about-text">
            <div className="about-body">
              <div className="about-body-left">
                Inspection readiness and a clean, completed punch list protect
                listing and closing timelines. Jack of All Trades KC provides
                dependable handyman support for homeowners and realtors across
                Kansas City, including Overland Park, Lenexa, Leawood, Shawnee,
                Olathe, Raytown, Lee&apos;s Summit, Grandview, Bonner Springs,
                and Lake Quivira.
                <div>&nbsp;</div>A &quot;quick job&quot; may reveal stubborn
                hardware, an aging fitting, or a bolt that has made other plans.
                That&apos;s where experience, extra elbow grease, and a
                practical field fix come in. We communicate clearly, adjust when
                needed, and keep the work moving toward a solid result.
              </div>
              <div className="about-body-right">
                <img
                  src={aboutStatsImg}
                  alt="About Stats"
                  className="about-img"
                />
              </div>
            </div>

            <div className="about-body">
              I&apos;d rather finish the repair than stage the perfect
              before-and-after photo; sometimes the job and the camera simply
              have to negotiate. Whether you&apos;re preparing to list or
              coordinating closing repairs, you get a clear estimate, a
              dependable timeline, and updates you can pass on to the next
              person in the transaction.
            </div>
            <div className="about-social-row">
              <span className="about-social-lead">Follow the work:</span>
              <a
                className="social-link"
                href="https://www.youtube.com/@JackOfAllTradesKC"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Jack of All Trades KC on YouTube"
                title="Jack of All Trades KC on YouTube"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z" />
                </svg>
              </a>
              <a
                className="social-link"
                href="https://www.facebook.com/profile.php?id=61595301157674"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Jack of All Trades KC on Facebook"
                title="Jack of All Trades KC on Facebook"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M24 12.07C24 5.42 18.63.07 12 .07S0 5.42 0 12.07c0 6 4.39 10.97 10.12 11.87v-8.4H7.08v-3.47h3.04V9.45c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.69.24 2.69.24v2.96h-1.51c-1.49 0-1.96.93-1.96 1.88v2.23h3.33l-.53 3.47h-2.8v8.4C19.61 23.04 24 18.07 24 12.07Z" />
                </svg>
              </a>
              <a
                className="social-link"
                href="https://www.instagram.com/jackofalltradeskc/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Jack of All Trades KC on Instagram"
                title="Jack of All Trades KC on Instagram"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2.2A2.8 2.8 0 0 0 4.2 7v10A2.8 2.8 0 0 0 7 19.8h10a2.8 2.8 0 0 0 2.8-2.8V7A2.8 2.8 0 0 0 17 4.2H7Zm5 2.3a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11Zm0 2.2a3.3 3.3 0 1 0 0 6.6 3.3 3.3 0 0 0 0-6.6Zm5.7-3.1a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6Z" />
                </svg>
              </a>
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}

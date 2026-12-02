import './Services.css';

const services = [
  {
    icon: '🏠',
    title: 'Pre-Sale Repairs',
    description:
      'Get your home inspection-ready before listing or closing. Punch-list repairs stay organized and moving, even when one of the "small fixes" is not.',
  },
  {
    icon: '🪟',
    title: 'Door & Window Fixes',
    description:
      'Sticking doors, broken latches, and drafty windows are repaired or replaced to improve function and curb appeal. They also stop being the reason every room has a story.',
  },
  {
    icon: '🎨',
    title: 'Painting & Drywall',
    description:
      'Touch-ups, full room painting, patching holes, and texture matching restore walls for photos and showings. Drywall repairs are completed; every third hole does not become a group project.',
  },
  {
    icon: '🔩',
    title: 'Carpentry & Trim',
    description:
      'Crown molding, baseboards, door casings, and cabinet repairs receive clean, quality finish work. Close the deal, not the door, with trim that finally lines up.',
  },
  {
    icon: '🚿',
    title: 'Plumbing Repairs',
    description:
      'Leaky faucets, running toilets, and under-sink repairs are handled cleanly and promptly. Minor leaks get fixed; they do not get promoted to inspection findings.',
  },
  {
    icon: '💡',
    title: 'Electrical Fixes',
    description:
      'Outlet replacements, fixture swaps, switch repairs, and light installations address practical listing concerns. The result is dependable work, not a new reason to cross your fingers.',
  },
  {
    icon: '🧹',
    title: 'Cleaning & Prep',
    description:
      'Deep cleaning, pressure washing, and staging prep make a property ready for photos and showings. The only thing left to explain should be the floor plan.',
  },
  {
    icon: '🏗️',
    title: 'General Maintenance',
    description:
      'Decks, fences, gutters, caulking, and weatherstripping receive practical upkeep before they become a punch-list paragraph. Less scrambling, more closing.',
  },
];

export default function Services() {
  return (
    <section className="services" id="services">
      <div className="section-container">
        <div className="section-header">
          <span className="section-badge">What We Do</span>
          <h2 className="section-title">
            Services Built for Sellers and Realtors
          </h2>
          <p className="section-subtitle">
            Realtors and homeowners across Kansas City trust us to complete
            pre-listing repairs, inspection punch lists, and closing fixes with
            clear communication and dependable timelines. A quick check now
            beats a long explanation later.
          </p>
        </div>
        <div className="services-grid">
          {services.map((s) => (
            <div className="service-card" key={s.title}>
              <span className="service-icon">{s.icon}</span>
              <h3 className="service-name">{s.title}</h3>
              <p className="service-desc">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

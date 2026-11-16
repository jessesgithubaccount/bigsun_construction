import useInView from '../hooks/useInView.js';
import SplitHeading from './SplitHeading.jsx';
import ParallaxImg from './ParallaxImg.jsx';
import { projects } from '../data/content.js';

function ProjectCard({ p }) {
  const [ref, seen] = useInView({ threshold: 0.2 });
  return (
    <div ref={ref} className={`card${seen ? ' in' : ''}`} style={{ '--r': p.rotate }} data-cursor="view project">
      <div className="ph">
        <ParallaxImg src={p.image} alt={p.alt} />
      </div>
      <p className="price">{p.type}</p>
      <h3>{p.title}</h3>
      <p>{p.place}</p>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects">
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="label">Our Work</p>
            <SplitHeading className="h2" lines={['Our Projects']} dot={<span className="dot">.</span>} />
          </div>
        </div>
        <div className="cards">
          {projects.map((p) => (
            <ProjectCard key={p.title} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

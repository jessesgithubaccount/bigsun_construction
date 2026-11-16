import Reveal from './Reveal.jsx';

export default function Cta({ onRequestQuote }) {
  return (
    <section style={{ overflowX: 'clip' }}>
      <div className="yellow-blob" style={{ right: '-120px', bottom: '-120px' }}></div>
      <div className="wrap">
        <Reveal className="cta">
          <h2>Get A Free Quote From Bigsun Constructions</h2>
          <p>
            Tell us about your project and we'll send a detailed, no-obligation estimate. Building and civil works done right.
          </p>
          <button
            type="button"
            className="btn"
            id="openQuote"
            aria-haspopup="dialog"
            data-cursor="get a quote"
            onClick={onRequestQuote}
          >
            Request A Quote
          </button>
        </Reveal>
      </div>
    </section>
  );
}

import { useEffect, useRef } from 'react';
import { PhoneIcon, WhatsAppIcon } from './Icons.jsx';
import { phones, quoteWhatsApp } from '../data/content.js';

export default function QuoteDialog({ open, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    if (open && !dlg.open) {
      if (typeof dlg.showModal === 'function') dlg.showModal();
      else dlg.setAttribute('open', '');
    }
  }, [open]);

  const close = () => {
    const dlg = ref.current;
    if (!dlg || !dlg.open || dlg.classList.contains('closing')) return;
    dlg.classList.add('closing');
    setTimeout(() => {
      dlg.classList.remove('closing');
      if (typeof dlg.close === 'function') dlg.close();
      else dlg.removeAttribute('open');
      onClose();
    }, 220);
  };

  return (
    <dialog
      ref={ref}
      className="quote"
      id="quoteDialog"
      aria-labelledby="quoteTitle"
      onClick={(e) => e.target === ref.current && close()}
      onClose={onClose}
    >
      <div className="q-glass">
        <button type="button" className="q-close" aria-label="Close" onClick={close}>&times;</button>
        <h2 id="quoteTitle">Get A Free Quote</h2>
        <p>How would you like to reach Bigsun Constructions? Choose an option below.</p>
        <div className="q-choices">
          <a className="q-btn q-call" href={'tel:' + phones[0].tel} onClick={() => setTimeout(close, 150)}>
            <PhoneIcon />Call Us
          </a>
          <a
            className="q-btn q-msg"
            href={quoteWhatsApp}
            target="_blank"
            rel="noopener"
            onClick={() => setTimeout(close, 150)}
          >
            <WhatsAppIcon />Message Us
          </a>
        </div>
      </div>
    </dialog>
  );
}

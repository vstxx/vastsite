import { ArrowLeftRight } from 'lucide-react';
import { useState } from 'react';

export default function SceneVideo() {
  const [dim, setDim] = useState(false);

  return (
    <section id="film" className="film-section" aria-label="Vast browser preview">
      <button
        className="film"
        type="button"
        aria-label="Dim theme in the Vast New Tab preview"
        aria-pressed={dim}
        onClick={() => setDim((current) => !current)}
      >
        <img
          className="film__image"
          src="/images/vast-browser.png?v=3"
          alt=""
          width="1918"
          height="1031"
          loading="lazy"
          decoding="async"
        />
        <img
          className="film__image film__image--dim"
          src="/images/vast-browser-dim.png"
          alt=""
          width="1918"
          height="1031"
          loading="lazy"
          decoding="async"
        />
        <span className="film__theme" aria-hidden="true">
          <ArrowLeftRight size={13} />
          {dim ? 'Dim' : 'Dark'}
        </span>
      </button>
    </section>
  );
}

import { useState } from 'react';

export function ProposalCard({ title, style, description, url, preview }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <a href={url} className="proposal-card">
      <div className="proposal-card__media">
        {imgFailed ? (
          <div className="proposal-card__placeholder" aria-hidden="true">
            <span>{title}</span>
          </div>
        ) : (
          <img
            src={preview}
            alt={`Náhled – ${title}`}
            className="proposal-card__image"
            loading="lazy"
            onError={() => setImgFailed(true)}
          />
        )}
      </div>
      <div className="proposal-card__body">
        <h2 className="proposal-card__title">{title}</h2>
        <span className="proposal-card__style">{style}</span>
        <p className="proposal-card__description">{description}</p>
        <span className="proposal-card__cta">Zobrazit návrh</span>
      </div>
    </a>
  );
}

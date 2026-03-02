import React from 'react';
import RunawayButton from './RunawayButton';

const LoveCard = ({ onAccept }) => (
  <div className="card">
    <p className="eyebrow">Pour mon amour</p>
    <h1>Veux-tu être mon amoureux ?</h1>
    <p className="hint">Il n'y a qu'une seule bonne réponse…</p>
    <div className="choices">
      <button className="yes-button" type="button" onClick={onAccept}>
        Oui, évidemment
      </button>
      <RunawayButton />
    </div>
  </div>
);

export default LoveCard;

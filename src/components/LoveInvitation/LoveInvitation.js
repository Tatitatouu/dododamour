import { useState } from 'react';
import LoveCard from './LoveCard';
import DatePicker from '../DatePicker/DatePicker';
import './LoveInvitation.css';

const LoveInvitation = () => {
  const [accepted, setAccepted] = useState(false);

  const handleAccept = () => {
    setAccepted(true);
  };

  return (
    <div className="love-page">
      <div className="aura" aria-hidden="true" />
      {accepted ? <DatePicker /> : <LoveCard onAccept={handleAccept} />}
    </div>
  );
};

export default LoveInvitation;

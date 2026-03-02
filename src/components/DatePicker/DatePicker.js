import { useState } from 'react';
import emailjs from '@emailjs/browser';
import PROPOSED_DATES from '../../config/dates';
import EMAILJS_CONFIG from '../../config/emailjs';
import './DatePicker.css';

// step: 'pick' | 'email' | 'sending' | 'done' | 'error'
const DatePicker = () => {
  const [selected,     setSelected]     = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [email,        setEmail]        = useState('');
  const [step,         setStep]         = useState('pick');

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleConfirm = () => {
    if (!selected || !selectedTime) return;
    setStep('email');
  };

  const handleSend = async () => {
    if (!isEmailValid) return;
    setStep('sending');
    const params = {
      title:   `${selected.label} à ${selectedTime}`,
      message: `${selected.emoji} ${selected.label}\nHeure : ${selectedTime}`,
      name:    'Ton amoureux 💕',
      email,
      time:    new Date().toLocaleString('fr-FR'),
    };
    try {
      await emailjs.send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.templateId,      params, EMAILJS_CONFIG.publicKey);
      await emailjs.send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.replyTemplateId, params, EMAILJS_CONFIG.publicKey);
      setStep('done');
    } catch (err) {
      console.error('EmailJS error:', err);
      setStep('error');
    }
  };

  const isPick    = step === 'pick';
  const isEmail   = step === 'email' || step === 'sending' || step === 'error';
  const isDone    = step === 'done';

  return (
    <div className="datepicker-card" translate="no">

      {/* ── Étape 1 : choix de la date ── */}
      <div className={`dp-step${isPick ? ' dp-step--visible' : ''}`}>
        <p className="datepicker-eyebrow">Choisis ton moment préféré</p>
        <h2 className="datepicker-title">Quand es-tu dispo ?</h2>
        <div className="datepicker-grid">
          {PROPOSED_DATES.map((date) => (
            <button
              key={date.id}
              type="button"
              className={`date-option${selected?.id === date.id ? ' date-option--selected' : ''}`}
              onClick={() => { setSelected(date); setSelectedTime(null); }}
            >
              <span className="date-option__emoji">{date.emoji}</span>
              <span className="date-option__label">{date.label}</span>
            </button>
          ))}
        </div>

        {selected && (
          <div className="time-picker">
            <p className="time-picker__label">Choisis une heure</p>
            <div className="time-picker__grid">
              {selected.times.map((t) => (
                <button
                  key={t}
                  type="button"
                  className={`time-slot${selectedTime === t ? ' time-slot--selected' : ''}`}
                  onClick={() => setSelectedTime(t)}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        )}

        <button
          className="confirm-button"
          type="button"
          disabled={!selected || !selectedTime}
          onClick={handleConfirm}
        >
          Confirmer ✓
        </button>
      </div>

      {/* ── Étape 2 : email ── */}
      <div className={`dp-step${isEmail ? ' dp-step--visible' : ''}`}>
        <p className="datepicker-eyebrow">C'est presque bon !</p>
        <h2 className="datepicker-title">
          {selected?.emoji} {selected?.label} à {selectedTime}
        </h2>
        <p className="datepicker-subtitle" style={{ marginBottom: '2rem' }}>
          {selected?.detail}
        </p>
        <div className="email-field">
          <label className="email-label" htmlFor="confirm-email">
            Reçois ta confirmation par mail pour ne pas oublier 💌
          </label>
          <input
            id="confirm-email"
            className="email-input"
            type="email"
            placeholder="ton@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        {step === 'error' && (
          <p className="datepicker-error">Oups, une erreur s'est produite. Réessaie !</p>
        )}
        <div className="email-step-actions">
          <button className="back-button" type="button" onClick={() => setStep('pick')}>
            ← Modifier
          </button>
          <button
            className="confirm-button"
            type="button"
            disabled={!isEmailValid || step === 'sending'}
            onClick={handleSend}
          >
            {step === 'sending' ? 'Envoi…' : "C'est parti ! 💕"}
          </button>
        </div>
      </div>

      {/* ── Étape 3 : confirmation ── */}
      <div className={`dp-step${isDone ? ' dp-step--visible' : ''}`}>
        <p className="datepicker-eyebrow">C'est noté !</p>
        <h2 className="datepicker-title">
          {selected?.emoji} {selected?.label}
        </h2>
        <p className="datepicker-subtitle">
          Prépare-toi à passer un merveilleux moment 🤍
        </p>
      </div>

    </div>
  );
};

export default DatePicker;


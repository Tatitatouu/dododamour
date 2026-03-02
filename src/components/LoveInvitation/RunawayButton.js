import { useState } from 'react';

const BTN_W = 160;
const BTN_H = 60;
const PAD   = 30;

const getRandomPos = (curTop = -999, curLeft = -999) => {
  const maxLeft = window.innerWidth  - BTN_W - PAD;
  const maxTop  = window.innerHeight - BTN_H - PAD;
  let top, left;
  do {
    top  = Math.max(PAD, Math.min(Math.random() * (maxTop - PAD) + PAD, maxTop));
    left = Math.max(PAD, Math.min(Math.random() * (maxLeft - PAD) + PAD, maxLeft));
  } while (
    Math.abs(top - curTop) < 120 && Math.abs(left - curLeft) < 200
  );
  return { top, left };
};

const RunawayButton = () => {
  const [revealed, setRevealed] = useState(false);
  const [pos, setPos]           = useState({ top: 0, left: 0 });
  const [isShaking, setIsShaking] = useState(false);

  const reveal = () => {
    if (!revealed) {
      setPos(getRandomPos());
      setRevealed(true);
    }
  };

  const dodge = () => {
    setPos((p) => getRandomPos(p.top, p.left));
  };

  const shakeAndDodge = () => {
    if (revealed) {
      setIsShaking(true);
      setTimeout(() => {
        setIsShaking(false);
        dodge();
      }, 400);
    } else {
      reveal();
    }
  };

  return (
    <button
      type="button"
      className={`no-button${revealed ? ' no-button--out' : ''}${isShaking ? ' no-button--shaking' : ''}`}
      style={revealed ? { top: pos.top, left: pos.left } : {}}
      onMouseEnter={revealed ? dodge : reveal}
      onMouseDown={shakeAndDodge}
      onTouchStart={shakeAndDodge}
      onFocus={revealed ? dodge : reveal}
    >
      Non
    </button>
  );
};

export default RunawayButton;

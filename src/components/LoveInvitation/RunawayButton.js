import { useState, useRef, useEffect } from 'react';

const RunawayButton = () => {
  const btnRef = useRef(null);
  const [escaped, setEscaped] = useState(false);
  const [pos, setPos] = useState({ top: 0, left: 0 });
  const cooldownRef = useRef(false);

  const getNewPosition = () => {
    if (!btnRef.current) return { top: 100, left: 100 };
    
    const rect = btnRef.current.getBoundingClientRect();
    const btnWidth = rect.width;
    const btnHeight = rect.height;
    
    const MARGIN = 40;
    const maxX = window.innerWidth - btnWidth - MARGIN;
    const maxY = window.innerHeight - btnHeight - MARGIN;
    
    if (maxX <= MARGIN || maxY <= MARGIN) {
      return { left: MARGIN, top: MARGIN };
    }
    
    const newX = MARGIN + Math.random() * (maxX - MARGIN);
    const newY = MARGIN + Math.random() * (maxY - MARGIN);
    
    return {
      left: Math.max(MARGIN, Math.min(newX, maxX)),
      top: Math.max(MARGIN, Math.min(newY, maxY))
    };
  };

  useEffect(() => {
    if (!escaped) return;

    const handleMouseMove = (e) => {
      if (!btnRef.current || cooldownRef.current) return;
      
      const rect = btnRef.current.getBoundingClientRect();
      const btnCenterX = rect.left + rect.width / 2;
      const btnCenterY = rect.top + rect.height / 2;
      
      const distance = Math.sqrt(
        Math.pow(e.clientX - btnCenterX, 2) + 
        Math.pow(e.clientY - btnCenterY, 2)
      );
      
      if (distance < 150) {
        cooldownRef.current = true;
        setPos(getNewPosition());
        setTimeout(() => {
          cooldownRef.current = false;
        }, 350);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [escaped]);

  const handleEnter = () => {
    if (!escaped) {
      setEscaped(true);
      setPos(getNewPosition());
    }
  };

  return (
    <button
      ref={btnRef}
      type="button"
      className={`no-button${escaped ? ' no-button--out' : ''}`}
      style={escaped ? pos : {}}
      onMouseEnter={handleEnter}
      onTouchStart={handleEnter}
    >
      Non
    </button>
  );
};

export default RunawayButton;
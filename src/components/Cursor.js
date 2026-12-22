import React, { useEffect, useState } from 'react';
import customCursor from '../assets/CustomCursor.png'; // adjust path if needed

const Cursor = () => {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);

  return (
    <img
      src={customCursor}
      alt="Custom Cursor"
      className="fixed w-6 h-6 pointer-events-none"
      style={{
        left: `${pos.x}px`,
        top: `${pos.y}px`,
        transform: 'translate(-50%, -50%)',
        zIndex: 9999, // [EDIT] Keep custom cursor PNG above NavBar/drawer/modal (z-50)
        // [EDIT] Recolor cursor PNG from pink/purple to blue
        filter: 'grayscale(1) sepia(1) hue-rotate(165deg) saturate(5) brightness(1.15) drop-shadow(0 0 5px rgba(56, 189, 248, 0.8))',
      }}
    />
  );
};

export default Cursor;

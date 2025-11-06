import React, { useEffect } from 'react';

const ModalWrapper = ({ children }) => {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  return (
    <div className="fixed inset-0  bg-opacity-50 backdrop-brightness-50 flex items-center justify-center z-50">
      {children}
    </div>
  );
};

export default ModalWrapper;

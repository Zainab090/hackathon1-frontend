import React, { useState } from 'react';
import ChatbotWidget from '@site/src/components/ChatbotWidget';

const FloatingChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div style={{ position: 'fixed', bottom: '20px', right: '20px', zIndex: '1000' }}>
      {isOpen ? (
        <div style={{ marginBottom: '10px' }}>
          <ChatbotWidget />
        </div>
      ) : null}

      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          backgroundColor: '#4f46e5',
          color: 'white',
          border: 'none',
          fontSize: '24px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
          fontWeight: 'bold'
        }}
      >
        {isOpen ? '×' : '?'}
      </button>
    </div>
  );
};

export default FloatingChatbot;
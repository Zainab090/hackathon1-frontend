import React, { useState, useEffect } from 'react';

const TextSelectionHandler = ({ onTextSelected }) => {
  const [selectedText, setSelectedText] = useState('');

  useEffect(() => {
    const handleSelection = () => {
      const text = window.getSelection().toString().trim();
      setSelectedText(text);
      if (onTextSelected) {
        onTextSelected(text);
      }
    };

    document.addEventListener('mouseup', handleSelection);
    return () => {
      document.removeEventListener('mouseup', handleSelection);
    };
  }, [onTextSelected]);

  return (
    <div className="text-selection-handler">
      {selectedText && (
        <div className="selected-text-preview">
          Selected: "{selectedText.substring(0, 50)}{selectedText.length > 50 ? '...' : ''}"
        </div>
      )}
    </div>
  );
};

export default TextSelectionHandler;
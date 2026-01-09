import React from 'react';
import './MessageDisplay.css';

const MessageDisplay = ({ message, sender, citations, timestamp }) => {
  return (
    <div className={`message ${sender}`}>
      <div className="message-content">
        <p>{message}</p>
        {citations && citations.length > 0 && (
          <div className="citations">
            <h4>Sources:</h4>
            <ul>
              {citations.map((citation, index) => (
                <li key={index}>
                  <a href={citation.url} target="_blank" rel="noopener noreferrer">
                    {citation.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      {timestamp && (
        <div className="message-timestamp">
          {timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      )}
    </div>
  );
};

export default MessageDisplay;
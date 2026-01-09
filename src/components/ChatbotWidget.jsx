import React, { useState, useRef, useEffect } from 'react';
import './ChatbotWidget.css';

const ChatbotWidget = ({ apiEndpoint = 'http://localhost:8000' }) => {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedText, setSelectedText] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Function to get selected text from the page
  const getSelectedText = () => {
    const selectedText = window.getSelection().toString().trim();
    if (selectedText) {
      setSelectedText(selectedText);
      setMessages(prev => [
        ...prev,
        { 
          id: Date.now(), 
          text: `Selected text: "${selectedText}"`, 
          sender: 'system',
          timestamp: new Date()
        }
      ]);
    } else {
      alert('Please select some text on the page first.');
    }
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      let response;
      if (selectedText) {
        // Use the query-with-selection endpoint
        response = await fetch(`${apiEndpoint}/api/v1/query-with-selection`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            query: inputValue,
            selected_text: selectedText,
            max_results: 3,
            min_similarity: 0.75
          }),
        });
      } else {
        // Use the regular query endpoint
        response = await fetch(`${apiEndpoint}/api/v1/query`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            query: inputValue,
            max_results: 5,
            min_similarity: 0.7
          }),
        });
      }

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      const botMessage = {
        id: Date.now() + 1,
        text: data.answer,
        sender: 'bot',
        citations: data.citations,
        timestamp: new Date(),
        confidence: data.confidence
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage = {
        id: Date.now() + 1,
        text: 'Sorry, I encountered an error processing your request. Please try again.',
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const clearChat = () => {
    setMessages([]);
    setSelectedText('');
  };

  return (
    <div className="chatbot-widget">
      <div className="chatbot-header">
        <h3>Book Assistant</h3>
        <div className="header-actions">
          <button onClick={getSelectedText} className="btn-select-text" title="Use selected text">
            Use Selected Text
          </button>
          <button onClick={clearChat} className="btn-clear" title="Clear chat">
            Clear
          </button>
        </div>
      </div>
      
      <div className="chatbot-messages">
        {messages.map((message) => (
          <div key={message.id} className={`message ${message.sender}`}>
            <div className="message-content">
              <p>{message.text}</p>
              {message.sender === 'bot' && message.citations && message.citations.length > 0 && (
                <div className="citations">
                  <h4>Sources:</h4>
                  <ul>
                    {message.citations.map((citation, index) => (
                      <li key={index}>
                        <a href={citation.url} target="_blank" rel="noopener noreferrer">
                          {citation.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {message.sender === 'system' && (
                <button 
                  onClick={() => setSelectedText('')}
                  className="btn-clear-selection"
                >
                  Clear Selection
                </button>
              )}
            </div>
            <div className="message-timestamp">
              {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="message bot">
            <div className="message-content">
              <p>Thinking...</p>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      
      <div className="chatbot-input">
        {selectedText && (
          <div className="selected-text-preview">
            <span>Using selected text: "{selectedText.substring(0, 50)}{selectedText.length > 50 ? '...' : ''}"</span>
            <button onClick={() => setSelectedText('')} className="btn-clear-selection">Clear</button>
          </div>
        )}
        <div className="input-area">
          <textarea
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask a question about the book..."
            rows="1"
          />
          <button 
            onClick={handleSendMessage} 
            disabled={isLoading || !inputValue.trim()}
            className="send-button"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatbotWidget;
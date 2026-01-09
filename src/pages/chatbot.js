import React from 'react';
import Layout from '@theme/Layout';
import ChatbotWidget from '@site/src/components/ChatbotWidget';

export default function ChatbotPage() {
  return (
    <Layout
      title="Book Assistant"
      description="AI-powered chatbot to answer questions about the book content">
      <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ marginBottom: '2rem' }}>
          <h1>Book Assistant</h1>
          <p>Ask questions about the book content and get answers based on the provided material.</p>
        </div>
        
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center',
          position: 'relative'
        }}>
          <div style={{ 
            position: 'fixed', 
            top: '20px', 
            right: '20px', 
            zIndex: '1000' 
          }}>
            <ChatbotWidget />
          </div>
          
          <div style={{ maxWidth: '800px', width: '100%' }}>
            <h2>About this Assistant</h2>
            <p>
              This AI-powered assistant can answer questions about the book content. 
              It uses Retrieval-Augmented Generation (RAG) to provide accurate answers 
              based solely on the book's content.
            </p>
            
            <h3>How to use:</h3>
            <ul>
              <li>Type your question in the chat widget to get answers about the book</li>
              <li>Select text on the page and click "Use Selected Text" to ask questions about specific content</li>
              <li>All answers are cited with references to the original book content</li>
            </ul>
            
            <h3>Capabilities:</h3>
            <ul>
              <li>Answer general questions about book topics</li>
              <li>Provide detailed explanations of specific concepts</li>
              <li>Answer questions based on selected text</li>
              <li>Cite sources for all information provided</li>
            </ul>
          </div>
        </div>
      </div>
    </Layout>
  );
}
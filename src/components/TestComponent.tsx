import React, { useEffect, useState } from 'react';
import ChatBot from './ChatBot';

// Try to import ChatBot dynamically
let ChatBotComponent = ChatBot;

export const TestComponent: React.FC = () => {
  const [chatBotInDOM, setChatBotInDOM] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  
  useEffect(() => {
    // Check if user is logged in (you might need to adjust this based on your auth)
    const user = localStorage.getItem('user');
    setIsLoggedIn(!!user);
    
    // Check for ChatBot in the DOM
    const checkForChatBot = () => {
      const chatBotElement = document.querySelector('[class*="ChatBot"]');
      console.log('ChatBot in DOM:', !!chatBotElement);
      setChatBotInDOM(!!chatBotElement);
    };
    
    const timer = setInterval(checkForChatBot, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{
      position: 'fixed',
      bottom: '20px',
      right: '20px',
      backgroundColor: '#4CAF50',
      color: 'white',
      padding: '15px 25px',
      borderRadius: '8px',
      zIndex: 9999,
      boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
      fontSize: '14px',
      fontWeight: 'bold',
      maxWidth: '300px',
      textAlign: 'left'
    }}>
      <div style={{ marginBottom: '10px', fontSize: '16px', fontWeight: 'bold' }}>🔍 Debug Info</div>
      <div style={{ marginBottom: '5px' }}>✅ React is working</div>
      <div style={{ marginBottom: '5px' }}>
        {ChatBotComponent ? '✅' : '❌'} ChatBot component is imported
      </div>
      <div style={{ marginBottom: '5px' }}>
        {isLoggedIn ? '✅' : '❌'} User is logged in
      </div>
      <div style={{ marginBottom: '5px' }}>
        {chatBotInDOM ? '✅' : '❌'} ChatBot found in DOM
      </div>
      <div style={{ marginBottom: '5px' }}>
        {chatBotInDOM ? '✅' : '❌'} ChatBot is visible
      </div>
      {/* Temporary button to test ChatBot rendering */}
      <button 
        onClick={() => {
          console.log('Rendering ChatBot directly...');
          return <ChatBot />;
        }}
        style={{
          marginTop: '10px',
          padding: '8px 16px',
          backgroundColor: '#4CAF50',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        Test Render ChatBot
      </button>
      <div style={{ fontSize: '12px', marginTop: '10px', opacity: 0.8 }}>
        Check browser console for more details
      </div>
    </div>
  );
};

// Log debug info to console
console.log('=== Debug Info ===');
console.log('React version:', React.version);
console.log('User logged in:', !!localStorage.getItem('user'));
console.log('ChatBot component:', ChatBotComponent ? 'Found' : 'Not found');

// Check for ChatBot in the DOM every second
const checkInterval = setInterval(() => {
  const chatBotElement = document.querySelector('[class*="ChatBot"]');
  console.log('ChatBot in DOM:', !!chatBotElement);
  if (chatBotElement) {
    console.log('ChatBot styles:', window.getComputedStyle(chatBotElement));
    clearInterval(checkInterval);
  }
}, 1000);

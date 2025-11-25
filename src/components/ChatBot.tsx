import * as React from 'react';
import { Bot, X, Send } from 'lucide-react';

// Add JSX namespace declaration
declare global {
  namespace JSX {
    interface IntrinsicElements {
      [elemName: string]: any;
    }
  }
}

type Message = {
  id: string;
  text: string;
  sender: 'user' | 'bot' | 'system';
  timestamp: Date;
};

interface ChatBotProps {
  userRole?: 'admin' | 'user';
  userName?: string;
}

const ChatBot = ({ userRole = 'user', userName = 'User' }: ChatBotProps) => {
  const [isOpen, setIsOpen] = React.useState<boolean>(false);
  const [messages, setMessages] = React.useState<Message[]>([]);
  const [input, setInput] = React.useState<string>('');
  const messagesEndRef = React.useRef<HTMLDivElement | null>(null);
  const inputRef = React.useRef<HTMLInputElement | null>(null);

  // Initialize with welcome message
  React.useEffect(() => {
    if (messages.length === 0) {
      const welcomeMessages = [
        {
          id: '1',
          text: `Hello${userName ? ' ' + userName : ''}! I'm your SMR Energy Assistant.`,
          sender: 'bot',
          timestamp: new Date(),
        }
      ];

      if (userRole === 'admin') {
        welcomeMessages.push({
          id: '2',
          text: 'As an administrator, you can ask me about system status, user management, and more.',
          sender: 'bot',
          timestamp: new Date(),
        });
      } else {
        welcomeMessages.push({
          id: '2',
          text: 'I can help you with buying power, checking prices, managing your account, and more!',
          sender: 'bot',
          timestamp: new Date(),
        });
        welcomeMessages.push({
          id: '3',
          text: 'Try asking me things like:\n\n' +
                '• "How do I buy power?"\n' +
                '• "What are the current rates?"\n' +
                '• "What\'s my account balance?"\n' +
                '• "When is my next bill due?"',
          sender: 'bot',
          timestamp: new Date(),
        });
      }
      
      setMessages(welcomeMessages);
    }
  }, [userRole, userName]);

  // Auto-scroll to bottom when messages change
  React.useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (): void => {
    if (!input.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev: Message[]) => [...prev, userMessage]);
    setInput('');

    // Simulate bot response
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getBotResponse(input),
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages((prev: Message[]) => [...prev, botResponse]);
    }, 500);
  };
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setInput(e.target.value);
  };

  const getBotResponse = (userInput: string): string => {
    const input = userInput.toLowerCase();
    
    // Admin-specific commands
    if (userRole === 'admin') {
      if (input.includes('users') || input.includes('user list')) {
        return 'There are currently 42 active users in the system. 5 are administrators.';
      } else if (input.includes('logs') || input.includes('system logs')) {
        return 'System logs show normal operation. No critical errors in the last 24 hours.';
      } else if (input.includes('settings') || input.includes('configuration')) {
        return 'You can modify system settings from the Admin Dashboard. Would you like me to take you there?';
      } else if (input.includes('status') || input.includes('how is') || input.includes('reactor')) {
        return '🔵 REACTOR STATUS\n' +
               '• Power Output: 950 MW (95% capacity)\n' +
               '• Temperature: 285°C (Normal)\n' +
               '• Fuel Level: 78%\n' +
               '• All systems normal';
      }
    }

    // User-specific commands
    if (userRole === 'user') {
      // Buying and pricing
      if (input.includes('buy') || input.includes('purchase') || input.includes('order')) {
        return '💡 POWER PURCHASE OPTIONS\n\n' +
               '1. Standard Plan: $0.12/kWh\n' +
               '2. Green Energy Plan: $0.15/kWh (100% renewable)\n' +
               '3. Peak Hours Plan: $0.10/kWh (Off-peak hours only)\n\n' +
               'To proceed with a purchase, please visit the "Buy Power" section in your dashboard or type "Buy [Plan Number]" for more details.';
      } 
      
      else if (input.includes('price') || input.includes('cost') || input.includes('how much')) {
        return '💰 CURRENT PRICING\n\n' +
               '• Standard Rate: $0.12 per kWh\n' +
               '• Green Energy: $0.15 per kWh\n' +
               '• Off-peak Rate: $0.10 per kWh (10 PM - 6 AM)\n' +
               '• Peak Surcharge: +$0.05 per kWh (4 PM - 9 PM)\n\n' +
               'Prices are subject to change. Would you like to view our current promotions?';
      }
      
      // Account and billing
      else if (input.includes('balance') || input.includes('account')) {
        return '💳 ACCOUNT BALANCE\n\n' +
               'Current Balance: $125.75\n' +
               'Last Payment: $85.00 on Nov 20, 2025\n' +
               'Next Billing Date: Dec 5, 2025\n\n' +
               'Would you like to make a payment or view your billing history?';
      }
      
      // Support and help
      else if (input.includes('help') || input.includes('support')) {
        return '🆘 HOW CAN I HELP?\n\n' +
               'I can assist you with:\n' +
               '• Buying power and pricing\n' +
               '• Account balance and payments\n' +
               '• Billing questions\n' +
               '• Service issues\n' +
               '• And more!\n\n' +
               'What would you like to know more about?';
      }
      
      // General greeting
      else if (input.includes('hello') || input.includes('hi') || input === 'hey') {
        return `Hello${userName ? ' ' + userName : ''}! I'm your SMR Assistant. ` +
               'How can I help you today? You can ask me about:\n\n' +
               '• Buying power\n' +
               '• Current prices\n' +
               '• Your account balance\n' +
               '• Billing information';
      }
      
      // Fallback for unknown user queries
      else {
        return 'I\'m here to help with your power needs! You can ask me about:\n\n' +
               '• Buying power ("How do I buy power?")\n' +
               '• Pricing ("What are the current rates?")\n' +
               '• Your account ("What\'s my balance?")\n' +
               '• Billing ("When is my next payment due?")\n\n' +
               'Or type "help" for more options.';
      }
    }
    
    // Fallback for any other cases
    return `I'm here to help! Please let me know what you need assistance with, ${userName || 'User'}.`;
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!isOpen) {
    return (
      <div 
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          zIndex: 1000,
        }}
      >
        <button
          onClick={() => {
            setIsOpen(true);
            // Focus input when opening
            setTimeout(() => inputRef.current?.focus(), 100);
          }}
          style={{
            backgroundColor: '#1e40af',
            color: 'white',
            border: '2px solid rgba(255, 255, 255, 0.2)',
            borderRadius: '50%',
            width: '64px',
            height: '64px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 4px 20px rgba(30, 64, 175, 0.3)',
            position: 'relative',
            transition: 'all 0.3s ease',
            overflow: 'hidden',
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = 'scale(1.05)';
            e.currentTarget.style.boxShadow = '0 6px 24px rgba(30, 64, 175, 0.4)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.boxShadow = '0 4px 20px rgba(30, 64, 175, 0.3)';
          }}
        >
          <div style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%',
            height: '100%',
          }}>
            <div style={{
              position: 'absolute',
              width: '100%',
              height: '100%',
              background: 'radial-gradient(circle, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 70%)',
              borderRadius: '50%',
              transform: 'translateY(60%)',
            }} />
            <Bot size={28} style={{
              position: 'relative',
              filter: 'drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2))',
            }} />
          </div>
        </button>
      </div>
    );
  }

  return (
    <div 
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        width: '350px',
        height: '500px',
        backgroundColor: 'white',
        borderRadius: '12px',
        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)',
        zIndex: 1000,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <div style={{
        backgroundColor: '#1e40af',
        color: 'white',
        padding: '16px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.2)',
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <Bot size={18} style={{ color: 'white' }} />
          </div>
          <span style={{ 
            fontWeight: '600', 
            fontSize: '16px',
            background: 'linear-gradient(90deg, #ffffff, #e0e7ff)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textShadow: '0 1px 2px rgba(0, 0, 0, 0.1)'
          }}>
            SMR Assistant
          </span>
        </div>
        <button 
          onClick={() => setIsOpen(false)}
          style={{
            background: 'rgba(255, 255, 255, 0.2)',
            border: 'none',
            borderRadius: '50%',
            width: '32px',
            height: '32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: 'white',
          }}
        >
          <X size={18} />
        </button>
      </div>

      {/* Messages */}
      <div style={{ 
        flex: 1, 
        padding: '16px',
        overflowY: 'auto',
        backgroundColor: '#f9fafb',
      }}>
        {messages.map((message) => (
          <div 
            key={message.id}
            style={{
              display: 'flex',
              justifyContent: message.sender === 'user' ? 'flex-end' : 'flex-start',
              marginBottom: '12px',
            }}
          >
            <div
              style={{
                maxWidth: '80%',
                padding: '10px 14px',
                borderRadius: message.sender === 'user' 
                  ? '18px 18px 4px 18px' 
                  : '18px 18px 18px 4px',
                backgroundColor: message.sender === 'user' 
                  ? '#3b82f6' 
                  : 'white',
                color: message.sender === 'user' ? 'white' : '#1f2937',
                boxShadow: '0 1px 2px rgba(0, 0, 0, 0.1)',
                whiteSpace: 'pre-line',
                lineHeight: '1.4',
              }}
            >
              {message.text}
              <div style={{
                fontSize: '11px',
                opacity: 0.8,
                marginTop: '4px',
                textAlign: 'right',
              }}>
                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input area */}
      <div style={{ 
        padding: '16px',
        borderTop: '1px solid #e5e7eb',
        backgroundColor: 'white',
      }}>
        <div style={{ 
          display: 'flex',
          gap: '8px',
          alignItems: 'center',
        }}>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            placeholder="Type a message..."
            style={{
              flex: 1,
              padding: '10px 14px',
              borderRadius: '20px',
              border: '1px solid #d1d5db',
              outline: 'none',
              fontSize: '14px',
              backgroundColor: '#f9fafb',
            }}
          />
          <button
            onClick={handleSend}
            disabled={!input.trim()}
            style={{
              backgroundColor: '#3b82f6',
              color: 'white',
              border: 'none',
              borderRadius: '50%',
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              opacity: input.trim() ? 1 : 0.5,
              transition: 'all 0.2s',
            }}
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

// Set default props for the ChatBot component
ChatBot.defaultProps = {
  userRole: 'user',
  userName: 'User',
};

export default ChatBot;

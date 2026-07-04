import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';

const AIChatbot = () => {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    // Add welcome message
    setMessages([
      {
        role: 'assistant',
        content: 'Hello! I\'m MediVault AI, your medical records assistant. I can help you with questions about your health records, appointments, and general health information. How can I assist you today?',
        timestamp: new Date().toISOString()
      }
    ]);
  }, []);

  const sendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage = {
      role: 'user',
      content: inputMessage,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setLoading(true);

    try {
      const token = localStorage.getItem('token');
      const response = await axios.post(
        'http://localhost:5000/api/chatbot/chat',
        {
          message: inputMessage,
          conversationHistory: messages
        },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      const aiMessage = {
        role: 'assistant',
        content: response.data.message,
        timestamp: response.data.timestamp
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error('Chat error:', error);
      const errorMessage = {
        role: 'assistant',
        content: 'I apologize, but I\'m having trouble connecting right now. Please try again in a moment.',
        timestamp: new Date().toISOString()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const getHealthInsights = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(
        'http://localhost:5000/api/chatbot/insights',
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );
      
      const insightMessage = {
        role: 'assistant',
        content: `📊 Health Insights:\n\n${response.data.insights}`,
        timestamp: response.data.timestamp
      };
      
      setMessages(prev => [...prev, insightMessage]);
    } catch (error) {
      console.error('Insights error:', error);
      const errorMessage = {
        role: 'assistant',
        content: 'Unable to generate health insights at this time.',
        timestamp: new Date().toISOString()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #e0e7ff 0%, #f3e8ff 100%)',
      padding: '40px 20px'
    }}>
      <div className="container" style={{ maxWidth: '1000px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{
          background: 'white',
          borderRadius: '20px',
          padding: '30px',
          marginBottom: '20px',
          boxShadow: '0 10px 40px rgba(0, 0, 0, 0.08)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <h1 style={{ 
              fontSize: '32px', 
              fontWeight: 'bold', 
              color: '#1f2937',
              marginBottom: '10px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}>
              🤖 MediVault AI Assistant
            </h1>
            <p style={{ color: '#6b7280', fontSize: '16px' }}>
              Your personal health assistant powered by Google Gemini
            </p>
          </div>
          <button
            onClick={getHealthInsights}
            disabled={loading}
            style={{
              padding: '14px 28px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              border: 'none',
              borderRadius: '12px',
              color: 'white',
              fontSize: '16px',
              fontWeight: '600',
              cursor: loading ? 'not-allowed' : 'pointer',
              boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)',
              transition: 'all 0.3s',
              opacity: loading ? 0.7 : 1
            }}
          >
            📊 Get Health Insights
          </button>
        </div>

        {/* Chat Container */}
        <div style={{
          background: 'white',
          borderRadius: '20px',
          boxShadow: '0 10px 40px rgba(0, 0, 0, 0.08)',
          display: 'flex',
          flexDirection: 'column',
          height: '600px'
        }}>
          {/* Messages Area */}
          <div style={{
            flex: 1,
            padding: '30px',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px'
          }}>
            {messages.map((message, index) => (
              <div
                key={index}
                style={{
                  display: 'flex',
                  justifyContent: message.role === 'user' ? 'flex-end' : 'flex-start'
                }}
              >
                <div style={{
                  maxWidth: '70%',
                  padding: '15px 20px',
                  borderRadius: '15px',
                  background: message.role === 'user' 
                    ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                    : '#f3f4f6',
                  color: message.role === 'user' ? 'white' : '#1f2937',
                  boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
                  whiteSpace: 'pre-wrap',
                  lineHeight: '1.6'
                }}>
                  {message.content}
                </div>
              </div>
            ))}
            {loading && (
              <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                <div style={{
                  padding: '15px 20px',
                  borderRadius: '15px',
                  background: '#f3f4f6',
                  color: '#6b7280'
                }}>
                  <span className="typing-indicator">●●●</span> Thinking...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div style={{
            padding: '20px 30px',
            borderTop: '1px solid #e5e7eb',
            display: 'flex',
            gap: '15px'
          }}>
            <textarea
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message here..."
              disabled={loading}
              style={{
                flex: 1,
                padding: '15px',
                borderRadius: '12px',
                border: '2px solid #e5e7eb',
                fontSize: '16px',
                resize: 'none',
                height: '60px',
                fontFamily: 'inherit',
                outline: 'none',
                transition: 'border-color 0.3s'
              }}
              onFocus={(e) => e.target.style.borderColor = '#667eea'}
              onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
            />
            <button
              onClick={sendMessage}
              disabled={loading || !inputMessage.trim()}
              style={{
                padding: '15px 30px',
                background: loading || !inputMessage.trim() 
                  ? '#d1d5db' 
                  : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                border: 'none',
                borderRadius: '12px',
                color: 'white',
                fontSize: '16px',
                fontWeight: '600',
                cursor: loading || !inputMessage.trim() ? 'not-allowed' : 'pointer',
                boxShadow: loading || !inputMessage.trim() 
                  ? 'none' 
                  : '0 4px 15px rgba(102, 126, 234, 0.3)',
                transition: 'all 0.3s',
                whiteSpace: 'nowrap'
              }}
            >
              {loading ? 'Sending...' : 'Send 📤'}
            </button>
          </div>
        </div>

        {/* Quick Actions */}
        <div style={{
          marginTop: '20px',
          display: 'flex',
          gap: '10px',
          flexWrap: 'wrap',
          justifyContent: 'center'
        }}>
          {[
            'What are my recent appointments?',
            'Explain my medical records',
            'Health tips for today',
            'How do I book an appointment?'
          ].map((suggestion, index) => (
            <button
              key={index}
              onClick={() => setInputMessage(suggestion)}
              style={{
                padding: '10px 20px',
                background: 'white',
                border: '2px solid #e5e7eb',
                borderRadius: '20px',
                color: '#4b5563',
                fontSize: '14px',
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => {
                e.target.style.borderColor = '#667eea';
                e.target.style.color = '#667eea';
              }}
              onMouseLeave={(e) => {
                e.target.style.borderColor = '#e5e7eb';
                e.target.style.color = '#4b5563';
              }}
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes typing {
          0%, 20%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-5px); }
          60% { transform: translateY(-3px); }
        }
        .typing-indicator {
          animation: typing 1.5s infinite;
        }
      `}</style>
    </div>
  );
};

export default AIChatbot;

// src/components/chatbot/Chatbot.jsx
import { useState, useEffect, useRef } from 'react';
import { FaRobot, FaTimes, FaPaperPlane, FaSmile } from 'react-icons/fa';
import { GiPresent } from 'react-icons/gi';
import './chatbot.scss';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      text: "Hello! I'm HopeBot 🤖 How can I help with your donation today?",
      sender: 'bot',
      quickReplies: [
        { text: "💰 How do I donate?", value: "how to donate" },
        { text: "💳 Payment methods", value: "payment methods" },
        { text: "🧾 Get tax receipt", value: "tax receipt" }
      ]
    }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);
  const [isTyping, setIsTyping] = useState(false);

  // Enhanced responses with more personality
  const responses = {
    'hi|hello|hey': {
      text: "Hi there! 😊 I'm HopeBot, your donation assistant. How can I help you today?",
      quickReplies: [
        { text: "💳 I paid via Chapa", value: "chapa payment" },
        { text: "❓ Need donation help", value: "donation help" },
        { text: "🎁 Show donation options", value: "show donation options" }
      ]
    },
    'donate|how to donate|give': {
      text: "You can donate easily! Just click the 'Donate Now' button on any cause or visit our donation page. 💝 Would you like me to guide you through the process?",
      quickReplies: [
        { text: "✅ Yes, please!", value: "show donation options" },
        { text: "❌ Maybe later", value: "no thanks" }
      ]
    },
    'payment|card|methods': {
      text: "We accept all major payment methods securely: \n💳 Visa & Mastercard \n💰 PayPal \n🏦 Bank Transfer \n📱 Chapa Mobile Payment",
      quickReplies: [
        { text: "🔐 Is it secure?", value: "payment security" },
        { text: "🔄 Change payment method", value: "change payment" }
      ]
    },
    'tax|receipt': {
      text: "All donations are tax-deductible! 🧾\nYou'll receive an automatic receipt via email. Can't find it? Check your spam folder or contact us at support@givehope.org",
      quickReplies: [
        { text: "📧 Resend receipt", value: "resend receipt" },
        { text: "📞 Contact support", value: "contact support" }
      ]
    },
    'chapa|chapa payment': {
      text: "Thank you for using Chapa! 🙏\nYour payment is being processed. Usually takes 2-5 minutes. Still waiting? Try refreshing or contact support for immediate help.",
      quickReplies: [
        { text: "🔄 Refresh status", value: "refresh payment" },
        { text: "📞 Call support", value: "contact support" }
      ]
    },
    'donation help': {
      text: "I'd love to help! ❤️\nHere's what I can assist with:\n1. Finding causes\n2. Payment issues\n3. Receipt problems\nWhat do you need help with?",
      quickReplies: [
        { text: "🎯 Choose a cause", value: "donate to cause" },
        { text: "💸 Payment problem", value: "payment issue" },
        { text: "🧾 Missing receipt", value: "missing receipt" }
      ]
    },
    'default': {
      text: "I'm still learning! For immediate help:\n📧 Email: eyobeyoba926@gmail.com\n☎️ Call: +251 9(741) 080-03\nWe're happy to assist you!",
      quickReplies: [
        { text: "📞 Call now", value: "call support" },
        { text: "📧 Email support", value: "email support" }
      ]
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const getBotResponse = (userInput) => {
    const lowerInput = userInput.toLowerCase();
    for (const [pattern, response] of Object.entries(responses)) {
      if (new RegExp(pattern).test(lowerInput)) {
        return response;
      }
    }
    return responses['default'];
  };

  const handleSend = () => {
    if (!input.trim()) return;
    
    const userMessage = { text: input, sender: 'user' };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const botResponse = getBotResponse(input);
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1200); // Increased typing delay for better UX
  };

  const handleQuickReply = (value) => {
    const quickReplyMessage = { text: value, sender: 'user' };
    setMessages(prev => [...prev, quickReplyMessage]);
    setIsTyping(true);

    setTimeout(() => {
      const botResponse = getBotResponse(value);
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1200);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <div className={`chatbot-container ${isOpen ? 'open' : ''}`}>
      {isOpen ? (
        <div className="chatbot-window">
          <div className="chatbot-header">
            <div className="chatbot-title">
              <div className="chatbot-icon-container">
                <FaRobot className="chatbot-icon" />
                <div className="pulse-effect"></div>
              </div>
              <div>
                <h3>HopeBot Assistant</h3>
                <p className="subtitle">Donation Support Specialist</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="chatbot-close-btn">
              <FaTimes />
            </button>
          </div>

          <div className="chatbot-messages">
            <div className="welcome-banner">
              <GiPresent className="gift-icon" />
              <div>
                <h4>Welcome to Hope Foundation!</h4>
                <p>How can I assist with your donation today?</p>
              </div>
            </div>

            {messages.map((msg, index) => (
              <div key={index} className={`message ${msg.sender}`}>
                {msg.text.split('\n').map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
                {msg.quickReplies?.length > 0 && (
                  <div className="quick-replies">
                    {msg.quickReplies.map((reply, i) => (
                      <button
                        key={i}
                        onClick={() => handleQuickReply(reply.value)}
                        className="quick-reply-btn"
                      >
                        {reply.text}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            
            {isTyping && (
              <div className="message bot typing-indicator">
                <div className="typing-dots">
                  <div></div>
                  <div></div>
                  <div></div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          <div className="chatbot-input-area">
            <div className="chatbot-input">
              <button className="emoji-picker">
                <FaSmile />
              </button>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message here..."
              />
              <button 
                onClick={handleSend} 
                className="chatbot-send-btn"
                disabled={!input.trim()}
              >
                <FaPaperPlane />
              </button>
            </div>
            <p className="disclaimer">All conversations are secure and encrypted</p>
          </div>
        </div>
      ) : (
        <button onClick={() => setIsOpen(true)} className="chatbot-toggle-btn">
          <div className="chatbot-toggle-icon">
            <FaRobot className="chatbot-icon" />
            <div className="notification-badge">!</div>
          </div>
          <span>Donation Help</span>
        </button>
      )}
    </div>
  );
};

export default Chatbot;
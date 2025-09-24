import PropTypes from 'prop-types';
import QuickReplies from './QuickReplies';

const ChatMessage = ({ message, onQuickReply }) => {
  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className={`message ${message.sender}`}>
      <div className="message-header">
        <span className="message-time">{formatTime(message.timestamp)}</span>
      </div>
      <div className="message-content">{message.text}</div>
      {message.quickReplies && message.quickReplies.length > 0 && (
        <QuickReplies 
          replies={message.quickReplies} 
          onQuickReply={onQuickReply} 
        />
      )}
    </div>
  );
};

ChatMessage.propTypes = {
  message: PropTypes.shape({
    id: PropTypes.number.isRequired,
    text: PropTypes.string.isRequired,
    sender: PropTypes.oneOf(['user', 'bot']).isRequired,
    quickReplies: PropTypes.arrayOf(
      PropTypes.shape({
        text: PropTypes.string,
        value: PropTypes.string
      })
    ),
    timestamp: PropTypes.instanceOf(Date).isRequired
  }).isRequired,
  onQuickReply: PropTypes.func.isRequired
};

export default ChatMessage;
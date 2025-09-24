import PropTypes from 'prop-types';

const QuickReplies = ({ replies, onQuickReply }) => {
  return (
    <div className="quick-replies">
      {replies.map((reply, i) => (
        <button
          key={i}
          onClick={() => onQuickReply(reply.value)}
          className="quick-reply-btn"
          aria-label={reply.text}
        >
          {reply.text}
        </button>
      ))}
    </div>
  );
};

QuickReplies.propTypes = {
  replies: PropTypes.arrayOf(
    PropTypes.shape({
      text: PropTypes.string.isRequired,
      value: PropTypes.string.isRequired
    })
  ).isRequired,
  onQuickReply: PropTypes.func.isRequired
};

export default QuickReplies;
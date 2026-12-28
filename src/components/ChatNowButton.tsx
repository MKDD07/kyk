import './ChatNowButton.css';

export default function ChatNowButton() {
  return (
    <button
      type="button"
      className="kyk-chat-fab"
      data-open-modal="demo-modal"
      aria-label="Chat Now"
    >
      <i className="ph ph-chat-circle-dots" aria-hidden="true" />
      <span>Chat Now</span>
    </button>
  );
}

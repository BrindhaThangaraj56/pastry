
function MessagePopup({ message, onClose }) {
  if (!message) {
    return null;
  }

  return (
    <div className="popup-overlay">
      <div className="popup-box">
        <h3>Sweet Crumbs</h3>

        <p>{message}</p>

        <button onClick={onClose}>
          OK
        </button>
      </div>
    </div>
  );
}

export default MessagePopup;

import React from 'react';

const Popup = ({ popup, onClose, onConfirm }) => {
  if (!popup.show) return null;

  const getPopupIcon = () => {
    switch (popup.type) {
      case 'success':
        return '✓';
      case 'warning':
        return '⚠';
      case 'error':
        return '✕';
      case 'info':
        return 'ℹ';
      default:
        return '✓';
    }
  };

  return (
    <div className="popup-overlay">
      <div className={`popup ${popup.type}`}>
        <div className="popup-content">
          <button className="popup-close" onClick={onClose}>
            ×
          </button>
          <div className="popup-icon">{getPopupIcon()}</div>
          <h3>{popup.message}</h3>
          {popup.isConfirmation && (
            <div className="popup-buttons">
              <button className="btn btn-confirm" onClick={onConfirm}>
                Confirm
              </button>
              <button className="btn btn-cancel" onClick={onClose}>
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Popup;

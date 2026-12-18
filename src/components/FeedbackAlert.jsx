const ICON_BY_TYPE = {
  success: '✓',
  error: '!',
  warning: '!',
  info: 'i',
};

function FeedbackAlert({ type = 'info', title, message, onClose }) {
  return (
    <div className={`alert alert-${type}`} role="alert">
      <div className="alert-body">
        <span className="alert-icon" aria-hidden="true">
          {ICON_BY_TYPE[type] || 'i'}
        </span>
        <div>
          {title && <p className="alert-title">{title}</p>}
          {message && <p className="alert-message">{message}</p>}
        </div>
      </div>
      {onClose && (
        <button
          type="button"
          className="alert-close"
          onClick={onClose}
          aria-label="Fechar aviso"
        >
          ×
        </button>
      )}
    </div>
  );
}

export default FeedbackAlert;
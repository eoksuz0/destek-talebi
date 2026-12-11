function EmptyState({ title, text, buttonText, onButtonClick }) {
  return (
    <div className="empty">
      <p className="empty__icon">🔍</p>
      <h3 className="empty__title">{title}</h3>
      <p className="empty__text">{text}</p>

      {buttonText && (
        <button className="empty__button" type="button" onClick={onButtonClick}>
          {buttonText}
        </button>
      )}
    </div>
  );
}

export default EmptyState;
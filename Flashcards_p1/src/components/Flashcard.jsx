import './Flashcard.css';

/**
 * Displays one half of a card pair at a time. Click to flip between question and answer.
 */
function Flashcard({ question, answer, category, isFlipped, onFlip }) {
  return (
    <div
      className={`flashcard flashcard--${(category || '').toLowerCase().replace(/\s+/g, '-')}`}
      onClick={onFlip}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onFlip()}
      aria-label={isFlipped ? 'Show question' : 'Show answer'}
    >
      <div className={`flashcard-inner ${isFlipped ? 'flashcard-inner--flipped' : ''}`}>
        <div className="flashcard-face flashcard-face--front">
          <span className="flashcard-label">Question</span>
          <p className="flashcard-text">{question}</p>
        </div>
        <div className="flashcard-face flashcard-face--back">
          <span className="flashcard-label">Answer</span>
          <p className="flashcard-text">{answer}</p>
        </div>
      </div>
    </div>
  );
}

export default Flashcard;

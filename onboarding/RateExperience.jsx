const { useState, useEffect, useRef } = React;

function RateExperience() {
  const [rating, setRating]     = useState(0);
  const [hovered, setHovered]   = useState(0);
  const [chip, setChip]         = useState(null);
  const [comment, setComment]   = useState('');
  const [noteOpen, setNoteOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const noteRef = useRef(null);

  const isSomethingElse = chip === 'Something else';
  const showNote        = noteOpen || isSomethingElse;

  useEffect(() => {
    if (isSomethingElse && noteRef.current) noteRef.current.focus();
  }, [isSomethingElse]);

  const ratingLabels = ['', 'Not good', 'Okay', 'Good', 'Great', 'Loved it'];
  const isLow  = rating > 0 && rating <= 2;
  const isMid  = rating === 3;
  const isHigh = rating >= 4;

  const followup = isLow
    ? {
        title: 'Sorry about that. What was hardest?',
        chips: ["The questions were confusing", "It took too long", "I couldn't hear Marci", "Something else"],
      }
    : isMid
    ? {
        title: 'Thanks. What could we do better?',
        chips: ["Make it shorter", "Bigger text or buttons", "Clearer questions", "Something else"],
      }
    : isHigh
    ? {
        title: 'Wonderful. What helped the most?',
        chips: ["Marci was easy to follow", "The questions made sense", "It felt friendly", "Something else"],
      }
    : null;

  function handleSubmit() {
    if (!rating) return;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rate-page">
        <div className="thank-you-screen">
          <div className="ty-icon">
            <svg viewBox="0 0 24 24" fill="none" width="40" height="40">
              <path d="M5 12l5 5L20 7" stroke="currentColor" strokeWidth="3"
                strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h2 className="ty-heading">Thanks for your feedback!</h2>
          <p className="ty-sub">Your response helps us make Marci better for everyone.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="rate-page">
      {/* Completion banner */}
      <div className="completion-banner">
        <span className="completion-check">
          <svg viewBox="0 0 24 24" fill="none" width="16" height="16">
            <path d="M5 12l5 5L20 7" stroke="currentColor" strokeWidth="3"
              strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </span>
        <div className="completion-text">
          All done! We saved your class list. You'll get an email when classes are ready.
        </div>
      </div>

      <div className="rate-scroll-area">
        <div className="rate-content">

          {/* Heading */}
          <div className="rate-header">
            <h2 className="rate-heading">Thank you. How was that?</h2>
            <p className="rate-sub">Just one question – your answer helps us improve the experience.</p>
          </div>

          {/* Star rating card */}
          <div className="rate-card">
            <div className="card-title">How easy was that to do?</div>

            <div
              className="stars-row"
              role="radiogroup"
              aria-label="Rate your experience from 1 to 5 stars"
              onMouseLeave={() => setHovered(0)}
            >
              {[1, 2, 3, 4, 5].map((n) => {
                const active = (hovered || rating) >= n;
                return (
                  <button
                    key={n}
                    role="radio"
                    aria-checked={rating === n}
                    aria-label={`${n} star${n > 1 ? 's' : ''} — ${ratingLabels[n]}`}
                    className={"star-btn" + (active ? " star-active" : "")}
                    onMouseEnter={() => setHovered(n)}
                    onFocus={() => setHovered(n)}
                    onBlur={() => setHovered(0)}
                    onClick={() => { setRating(n); setChip(null); setNoteOpen(false); }}
                  >
                    <svg viewBox="0 0 24 24" width="40" height="40"
                      fill={active ? '#e6a90b' : '#d4d6cc'}>
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77 5.82 21.02 7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  </button>
                );
              })}

              <div className={"star-label" + ((hovered || rating) ? " star-label--active" : "")}>
                {(hovered || rating) ? ratingLabels[hovered || rating] : 'Tap a star'}
              </div>
            </div>
          </div>

          {/* Follow-up — revealed only once a rating is chosen */}
          {followup && (
            <div className="rate-card followup-card">
              <div className="card-title">{followup.title}</div>

              <div className="chip-row">
                {followup.chips.map((c) => {
                  const sel = chip === c;
                  return (
                    <button
                      key={c}
                      className={"chip-btn" + (sel ? " chip-selected" : "")}
                      onClick={() => setChip(sel ? null : c)}
                    >
                      {c}
                    </button>
                  );
                })}
              </div>

              {!showNote ? (
                <button className="add-note-link" onClick={() => setNoteOpen(true)}>
                  + Add a note in your own words (you can skip this)
                </button>
              ) : (
                <div className="note-area">
                  <label className="note-label">
                    {isSomethingElse ? 'Tell us what happened' : 'Add a note (optional)'}
                  </label>
                  <textarea
                    ref={noteRef}
                    className="note-textarea"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder={isSomethingElse
                      ? 'In a sentence or two, what happened?'
                      : '"It would help if the buttons were even bigger."'}
                    onFocus={(e) => e.currentTarget.style.borderColor = 'var(--teal-500)'}
                    onBlur={(e)  => e.currentTarget.style.borderColor = 'var(--line-strong)'}
                  />
                </div>
              )}
            </div>
          )}

          {/* Action row */}
          <div className="action-row">
            <button
              className={"submit-btn" + (!rating ? " submit-btn--disabled" : "")}
              disabled={!rating}
              onClick={handleSubmit}
            >
              <span>Send and finish</span>
              <span className="submit-arrow">→</span>
            </button>
            <button className="skip-btn" onClick={() => setSubmitted(true)}>
              Skip this
            </button>
          </div>

          {/* Privacy line */}
          <div className="privacy-line">
            <svg viewBox="0 0 24 24" fill="none" width="18" height="18" className="privacy-icon">
              <path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4z"
                stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
            </svg>
            Only Marci's team sees this. Your name is not attached.
          </div>

        </div>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<RateExperience />);

import { forwardRef } from "react";

/**
 * The response buttons (Week 9 "quick replies"). Locked options stay visible,
 * but disabled, with a written hint, so the meaning never depends on colour.
 * While a reply is loading, buttons use aria-disabled instead of disabled so
 * keyboard focus is not lost.
 * @param {{options: object[], busy: boolean, onChoose: Function}} props
 * @param {React.Ref} ref - lets the page move focus here after each reply
 */
const ChoiceButtons = forwardRef(function ChoiceButtons({ options, busy, onChoose }, ref) {
  return (
    <div className="choices" role="group" aria-label="Your reply options" tabIndex={-1} ref={ref}>
      {options.map((option) =>
        option.locked ? (
          <div className="choice-wrap" key={option.id}>
            <button className="choice locked" disabled aria-describedby={`hint-${option.id}`}>
              {option.label}
            </button>
            <p className="hint" id={`hint-${option.id}`}>
              Locked: {option.hint}
            </p>
          </div>
        ) : (
          <button
            className="choice"
            key={option.id}
            aria-disabled={busy}
            onClick={() => !busy && onChoose(option)}
          >
            {option.label}
          </button>
        )
      )}
    </div>
  );
});

export default ChoiceButtons;

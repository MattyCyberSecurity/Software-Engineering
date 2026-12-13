/**
 * Animated cartoon Alan Turing that sits in the corner of the chat page.
 * While Alan is "typing" he tilts his head, raises an eyebrow, looks up and a
 * "Hmm" thought bubble appears; otherwise he sits and listens.
 *
 * Design, drawing and animation by Mason Hood (his Turing-Chat prototype,
 * archive/mason-prototype). Ported into the React client with only small
 * changes: JSDoc, hidden from screen readers (the "Alan is typing" message
 * already tells them) and switched off for people who prefer reduced motion.
 * @param {{isThinking: boolean}} props - true while Alan's reply is loading
 */
export default function TuringAvatar({ isThinking }) {
  return (
    <div className={`turing-panel ${isThinking ? "thinking" : "idle"}`} aria-hidden="true">
      <div className="thought-bubble">
        <span>H</span>
        <span>m</span>
        <span>m</span>
      </div>

      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 220 260"
        className="turing-svg"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M 25 260 Q 30 190 110 190 Q 190 190 195 260 Z" fill="#2b3a42" />
        <polygon points="88,190 110,235 132,190" fill="#f0f4f8" />
        <polygon points="104,200 116,200 113,255 110,260 107,255" fill="#8c3b3b" />
        <polygon points="103,195 117,195 114,205 106,205" fill="#702c2c" />
        <rect x="95" y="160" width="30" height="36" rx="10" fill="#e0b394" />
        <g className="turing-head">
          <ellipse cx="56" cy="118" rx="9" ry="15" fill="#d4a07e" />
          <ellipse cx="164" cy="118" rx="9" ry="15" fill="#d4a07e" />
          <rect x="60" y="55" width="100" height="118" rx="46" fill="#e8be9e" />
          <path
            d="M 58 105 C 52 55, 80 35, 118 38 C 155 40, 170 65, 162 105 C 158 78, 145 68, 130 66 C 110 64, 92 75, 76 72 C 65 70, 62 85, 58 105 Z"
            fill="#4a3728"
          />
          <path
            className="eyebrow-left"
            d="M 78 96 Q 89 91 99 96"
            stroke="#4a3728"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            className="eyebrow-right"
            d="M 121 96 Q 131 91 142 96"
            stroke="#4a3728"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
          <ellipse cx="89" cy="110" rx="7" ry="6" fill="#ffffff" />
          <ellipse cx="131" cy="110" rx="7" ry="6" fill="#ffffff" />
          <circle className="pupil" cx="89" cy="110" r="3.5" fill="#1e2930" />
          <circle className="pupil" cx="131" cy="110" r="3.5" fill="#1e2930" />
          <path
            d="M 110 108 L 106 128 L 114 129"
            stroke="#c49272"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          {isThinking ? (
            <path
              d="M 98 148 Q 110 144 120 149"
              stroke="#8c5843"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
            />
          ) : (
            <path
              d="M 96 145 Q 110 155 124 145"
              stroke="#8c5843"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
            />
          )}
        </g>
      </svg>
    </div>
  );
}

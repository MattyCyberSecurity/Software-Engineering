/**
 * How much Alan trusts the user, 0 to 10, as a bar and as text.
 * @param {{trust: number, max?: number}} props
 */
export default function TrustMeter({ trust, max = 10 }) {
  return (
    <div className="trust">
      <small id="trust-label">ALAN'S TRUST</small>
      <div
        className="trust-bar"
        role="meter"
        aria-labelledby="trust-label"
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={trust}
        aria-valuetext={`${trust} out of ${max}`}
      >
        <div className="trust-fill" style={{ width: `${(trust / max) * 100}%` }} />
      </div>
      <p className="trust-text">
        {trust} / {max}
      </p>
      <p className="trust-hint">The more Alan trusts you, the more he will talk about.</p>
    </div>
  );
}

import { useState } from "react";
import { imageUrl } from "../services/api.js";

// Portrait: Elliott & Fry, 1951 (Wikimedia Commons). If it cannot load we fall
// back to the placeholder served by our own API, then to plain initials.
const PORTRAIT_URL = "https://upload.wikimedia.org/wikipedia/commons/f/f8/Alan_Turing_%281951%29.jpg";
const FALLBACK_PATH = "/images/turing-placeholder.svg";

/**
 * Alan's portrait, large in the side panel or small beside a message.
 * @param {{small?: boolean}} props
 */
export default function Portrait({ small = false }) {
  const [attempt, setAttempt] = useState(0); // 0 = Wikimedia, 1 = our server, 2 = initials
  const imageClass = small ? "avatar" : "portrait";

  if (attempt >= 2) {
    return <span className={imageClass}>AT</span>;
  }
  return (
    <span className={imageClass}>
      <img
        src={attempt === 0 ? PORTRAIT_URL : imageUrl(FALLBACK_PATH)}
        alt={small ? "" : "Alan Turing, 1951"}
        onError={() => setAttempt(attempt + 1)}
      />
    </span>
  );
}

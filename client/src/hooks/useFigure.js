import { useEffect, useState } from "react";
import { getFigure } from "../services/api.js";

/**
 * Load the facts about Alan Turing from /api/figure.
 * @returns {{figure: object | null, error: string | null}}
 */
export function useFigure() {
  const [figure, setFigure] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    getFigure()
      .then((data) => !cancelled && setFigure(data))
      .catch((err) => !cancelled && setError(err.message));
    return () => {
      cancelled = true;
    };
  }, []);

  return { figure, error };
}

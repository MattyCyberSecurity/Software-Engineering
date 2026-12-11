import { useEffect } from "react";

/**
 * Set the browser tab title for the current page. React never changes
 * <head>, and screen reader users rely on the title (Week 8).
 * @param {string} title
 */
export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}

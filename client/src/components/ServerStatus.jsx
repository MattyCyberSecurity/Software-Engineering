import { useServerStatus } from "../hooks/useServerStatus.js";

const LABELS = { checking: "checking…", online: "online", offline: "offline" };

/** "Alan is online / offline" indicator in the header (text as well as colour). */
export default function ServerStatus() {
  const status = useServerStatus();
  return (
    <span className={`status ${status}`} role="status">
      <span aria-hidden="true">● </span>
      Alan is {LABELS[status]}
    </span>
  );
}

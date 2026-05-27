import { useEffect, useState } from "react";
import "./InstagramVisitPopup.css";

const DEFAULT_URL = "https://codcraftstudio.labs";

export default function InstagramVisitPopup({
  url = DEFAULT_URL,
  storageKey = "codcraftstudio_visit_popup_shown_once",
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const already = window.localStorage.getItem(storageKey);
      if (!already) {
        const t = window.setTimeout(() => setOpen(true), 600);
        return () => window.clearTimeout(t);
      }
    } catch {
      // ignore
    }
  }, [storageKey]);

  const close = () => {
    setOpen(false);
    try {
      window.localStorage.setItem(storageKey, "1");
    } catch {
      // ignore
    }
  };

  if (!open) return null;

  return (
    <div className="ig-popup-overlay" role="dialog" aria-modal="true">
      <div className="ig-popup" role="document">
        <div className="ig-popup-header">
          <div>
            <div className="ig-popup-title">New here?</div>
            <div className="ig-popup-subtitle">Visit our site for updates</div>
          </div>
          <button className="ig-popup-close" onClick={close} aria-label="Close">
            ✕
          </button>
        </div>

        <div className="ig-popup-body">
          <a
            className="ig-popup-cta"
            href={url}
            target="_blank"
            rel="noreferrer"
            onClick={close}
          >
            Visit codcraftstudio.labs
          </a>
          <button className="ig-popup-secondary" onClick={close}>
            Not now
          </button>
        </div>
      </div>
    </div>
  );
}

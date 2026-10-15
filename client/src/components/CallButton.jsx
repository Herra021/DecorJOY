import React from "react";
import { usePublicSettings } from "../context/SettingsContext";

// Reusable Call Button Component
function CallButton({
  text = "Call Now",
  className = "btn btn-call",
  isFloating = false,
}) {
  const { cleanPhone } = usePublicSettings();
  const callUrl = `tel:+${cleanPhone}`;

  if (isFloating) {
    return (
      <a
        href={callUrl}
        className="call-floating"
        title="Call Decor Joy Gurgaon"
        aria-label="Call Decor Joy"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor"><path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1.003 1.003 0 011.11-.21c1.21.48 2.53.74 3.88.74a1 1 0 011 1v3.5a1 1 0 01-1 1C9.58 22 2 14.42 2 5a1 1 0 011-1h3.5a1 1 0 011 1c0 1.35.26 2.67.74 3.88a1 1 0 01-.21 1.11l-2.41 2.8z"/></svg>
      </a>
    );
  }

  return (
    <a href={callUrl} className={className}>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-label="call" role="img"><path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1.003 1.003 0 011.11-.21c1.21.48 2.53.74 3.88.74a1 1 0 011 1v3.5a1 1 0 01-1 1C9.58 22 2 14.42 2 5a1 1 0 011-1h3.5a1 1 0 011 1c0 1.35.26 2.67.74 3.88a1 1 0 01-.21 1.11l-2.41 2.8z"/></svg>
      <span>{text}</span>
    </a>
  );
}

export default CallButton;

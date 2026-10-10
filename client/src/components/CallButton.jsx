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
        📞
      </a>
    );
  }

  return (
    <a href={callUrl} className={className}>
      <span role="img" aria-label="call">📞</span>
      <span>{text}</span>
    </a>
  );
}

export default CallButton;

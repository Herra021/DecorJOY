import React from "react";
import { usePublicSettings } from "../context/SettingsContext";

// Reusable WhatsApp Button Component
function WhatsAppButton({
  text = "Chat on WhatsApp",
  message = "Hello Decor Joy Gurgaon, I would like to inquire about event decorations!",
  className = "btn btn-whatsapp",
  isFloating = false,
}) {
  const { cleanWhatsapp } = usePublicSettings();
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${cleanWhatsapp}?text=${encodedMessage}`;

  if (isFloating) {
    return (
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-floating"
        title="Chat with Decor Joy Gurgaon on WhatsApp"
        aria-label="Chat on WhatsApp"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor"><path d="M21.05 2.62A11.46 11.46 0 0012 0C5.37 0 .03 5.34.03 11.96c0 2.11.55 4.15 1.6 5.94L0 24l6.26-1.65a11.96 11.96 0 005.74 1.48h.01c6.63 0 11.97-5.34 11.97-11.96 0-3.19-1.23-6.2-3.53-8.45zM12 22c-1.94 0-3.84-.5-5.5-1.44l-.39-.22-3.71 1 1-3.62-.24-.4A9.45 9.45 0 012.5 11.96c0-5.21 4.24-9.45 9.45-9.45 2.53 0 4.9.99 6.68 2.78a9.38 9.38 0 012.78 6.68c0 5.21-4.24 9.45-9.45 9.45z"/></svg>
      </a>
    );
  }

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-label="whatsapp" role="img"><path d="M21.05 2.62A11.46 11.46 0 0012 0C5.37 0 .03 5.34.03 11.96c0 2.11.55 4.15 1.6 5.94L0 24l6.26-1.65a11.96 11.96 0 005.74 1.48h.01c6.63 0 11.97-5.34 11.97-11.96 0-3.19-1.23-6.2-3.53-8.45zM12 22c-1.94 0-3.84-.5-5.5-1.44l-.39-.22-3.71 1 1-3.62-.24-.4A9.45 9.45 0 012.5 11.96c0-5.21 4.24-9.45 9.45-9.45 2.53 0 4.9.99 6.68 2.78a9.38 9.38 0 012.78 6.68c0 5.21-4.24 9.45-9.45 9.45z"/></svg>
      <span>{text}</span>
    </a>
  );
}

export default WhatsAppButton;

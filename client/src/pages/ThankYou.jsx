import React, { useEffect, useRef } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import SEO from "../components/SEO";
import { usePublicSettings } from "../context/SettingsContext";
import { trackLeadConversion } from "../utils/analytics";
import "../styles/thankYou.css";

function ThankYou() {
  const { cleanWhatsapp } = usePublicSettings();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const conversionTrackedRef = useRef(false);

  const state = location.state || {};
  const rawRef = state.submissionId || searchParams.get("ref") || "";
  const refCode = rawRef ? String(rawRef).slice(-6).toUpperCase() : "";
  const purposeTitle = state.purposeTitle || searchParams.get("purpose") || "Event Decoration";
  const confirmationMessage =
    state.message ||
    "Thank you! We have received your celebration enquiry. Our Gurgaon styling coordinator will connect with you shortly to share themes, decor mockups, and pricing.";

  const fallbackWhatsappUrl = `https://wa.me/${cleanWhatsapp || "917015767715"}?text=${encodeURIComponent(
    `Hi Decor Joy Gurgaon! 🎉 I just submitted my event enquiry on your website.\n\n` +
      `• Purpose: ${purposeTitle}\n` +
      (refCode ? `• Ref ID: #${refCode}\n` : "") +
      `\nLooking forward to receiving your decor mockups, themes, and pricing quote!`
  )}`;

  const whatsappUrl = state.whatsappUrl || fallbackWhatsappUrl;

  useEffect(() => {
    if (conversionTrackedRef.current) return;
    conversionTrackedRef.current = true;

    // Avoid duplicate firing when /thank-you/index.html head snippet already fired on page load
    if (typeof window !== "undefined" && !window.__leadConversionHeadFired) {
      trackLeadConversion();
    }
  }, []);

  return (
    <div className="thank-you-page">
      <SEO
        title="Thank You for Your Enquiry | Decor Joy Gurgaon"
        description="Thank you for contacting Decor Joy Gurgaon. Our event styling team will connect with you shortly with custom decor themes and pricing."
        canonical="/thank-you"
        noindex={true}
      />

      <div className="thank-you-card">
        <div className="thank-you-badge" aria-hidden="true">✓</div>
        <span className="thank-you-tagline">Enquiry Confirmed</span>
        <h1 className="thank-you-title">Thank You! Your Event Enquiry Is Received</h1>
        <p className="thank-you-desc">{confirmationMessage}</p>

        {refCode && (
          <div className="thank-you-ref">
            <span>Enquiry Reference</span>
            <strong>#{refCode}</strong>
          </div>
        )}

        <div className="thank-you-whatsapp">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp thank-you-whatsapp-btn"
          >
            <span>💬</span>
            <span>Continue on WhatsApp</span>
          </a>
          <span className="thank-you-hint">
            Tap above to message our Gurgaon styling team directly for faster mockups and same-day availability.
          </span>
        </div>

        <div className="thank-you-links">
          <Link to="/gallery" className="btn btn-gold">
            Explore Decoration Gallery
          </Link>
          <Link to="/plan-my-event" className="btn btn-secondary">
            Plan Another Celebration
          </Link>
          <Link to="/" className="btn btn-secondary">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ThankYou;

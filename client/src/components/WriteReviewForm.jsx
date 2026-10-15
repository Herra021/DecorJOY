import React, { useState } from "react";
import { createTestimonial } from "../services/api";

const StarIcon = ({ filled }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    width="28"
    height="28"
    fill={filled ? "var(--gold)" : "none"}
    stroke={filled ? "var(--gold)" : "#d1d5db"}
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ transition: "transform 0.15s ease, fill 0.15s ease" }}
  >
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

function WriteReviewForm({ onSuccess, onCancel }) {
  const [name, setName] = useState("");
  const [eventType, setEventType] = useState("Birthday Party");
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [review, setReview] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!review.trim() || review.trim().length < 5) {
      setError("Please write at least a few words about your experience (minimum 5 characters).");
      return;
    }
    setError("");
    setIsSubmitting(true);

    try {
      await createTestimonial({
        name: name.trim() || "Delighted Client",
        location: "Gurgaon",
        eventType: eventType || "Celebration",
        review: review.trim(),
        rating: Number(rating) || 5,
      });
      setIsSubmitted(true);
      if (onSuccess) {
        setTimeout(() => onSuccess(), 2000);
      }
    } catch (err) {
      // If network or server error, provide graceful feedback
      const msg = err.response?.data?.message || "Could not submit review. Please try again.";
      setError(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div style={{ textAlign: "center", padding: "28px 16px" }}>
        <div style={{ fontSize: "3rem", marginBottom: "12px" }}>🎉</div>
        <h3 style={{ fontFamily: "var(--font-heading)", color: "var(--dark)", fontSize: "1.4rem", marginBottom: "8px" }}>
          Thank You for Your Review!
        </h3>
        <p style={{ color: "var(--text-light)", fontSize: "0.95rem", lineHeight: 1.5, marginBottom: "20px" }}>
          Your feedback helps other Gurgaon families find the perfect celebration decor.
        </p>
        <button
          type="button"
          className="btn btn-gold"
          onClick={() => onSuccess && onSuccess()}
          style={{ minHeight: "44px", padding: "10px 24px" }}
        >
          Close
        </button>
      </div>
    );
  }

  return (
    <div className="write-review-card">
      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <span style={{ fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "1.5px", color: "var(--gold)", fontWeight: 700 }}>
          Client Feedback
        </span>
        <h2 style={{ fontFamily: "var(--font-heading)", color: "var(--dark)", fontSize: "1.5rem", marginTop: "4px" }}>
          Share Your Celebration Experience
        </h2>
        <p style={{ fontSize: "0.88rem", color: "var(--text-light)", marginTop: "4px" }}>
          How did Decor Joy style your special event in Gurugram?
        </p>
      </div>

      {error && (
        <div
          role="alert"
          style={{
            background: "#fef2f2",
            borderLeft: "4px solid #ef4444",
            color: "#b91c1c",
            padding: "10px 14px",
            borderRadius: "6px",
            fontSize: "0.88rem",
            marginBottom: "16px",
          }}
        >
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        {/* Star Rating */}
        <div>
          <label style={{ display: "block", fontSize: "0.88rem", fontWeight: 600, color: "var(--dark)", marginBottom: "6px" }}>
            Rating <span style={{ color: "#ef4444" }}>*</span>
          </label>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                aria-label={`Rate ${star} star${star > 1 ? "s" : ""}`}
                style={{
                  background: "none",
                  border: "none",
                  padding: "8px",
                  minWidth: "44px",
                  minHeight: "44px",
                  cursor: "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <StarIcon filled={star <= (hoverRating || rating)} />
              </button>
            ))}
            <span style={{ fontSize: "0.88rem", fontWeight: 600, color: "var(--dark-gold)", marginLeft: "4px" }}>
              {(hoverRating || rating)} / 5
            </span>
          </div>
        </div>

        {/* Client Name */}
        <div>
          <label htmlFor="review-name" style={{ display: "block", fontSize: "0.88rem", fontWeight: 600, color: "var(--dark)", marginBottom: "6px" }}>
            Your Name <span style={{ fontSize: "0.8rem", color: "var(--text-light)", fontWeight: 400 }}>(e.g. Pooja S., Sector 57)</span>
          </label>
          <input
            id="review-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name or Society / Locality"
            style={{
              width: "100%",
              minHeight: "44px",
              padding: "10px 14px",
              fontSize: "16px",
              borderRadius: "var(--radius-md)",
              border: "1px solid var(--border)",
              background: "var(--cream-light)",
              color: "var(--text)",
              outline: "none",
              boxSizing: "border-box",
            }}
          />
        </div>

        {/* Occasion / Event Type */}
        <div>
          <label htmlFor="review-occasion" style={{ display: "block", fontSize: "0.88rem", fontWeight: 600, color: "var(--dark)", marginBottom: "6px" }}>
            Event Celebration
          </label>
          <select
            id="review-occasion"
            value={eventType}
            onChange={(e) => setEventType(e.target.value)}
            style={{
              width: "100%",
              minHeight: "44px",
              padding: "10px 14px",
              fontSize: "16px",
              borderRadius: "var(--radius-md)",
              border: "1px solid var(--border)",
              background: "var(--cream-light)",
              color: "var(--text)",
              outline: "none",
              boxSizing: "border-box",
            }}
          >
            <option value="Birthday Party">Birthday Party</option>
            <option value="Anniversary & Romantic Canopy">Anniversary & Romantic Canopy</option>
            <option value="Baby Shower / Welcome Baby">Baby Shower / Welcome Baby</option>
            <option value="Neon Proposal Setup">Neon Proposal Setup</option>
            <option value="Corporate Event / Launch">Corporate Event / Launch</option>
            <option value="Home Ring Backdrop">Home Ring Backdrop</option>
          </select>
        </div>

        {/* Review Comments */}
        <div>
          <label htmlFor="review-comment" style={{ display: "block", fontSize: "0.88rem", fontWeight: 600, color: "var(--dark)", marginBottom: "6px" }}>
            Your Review <span style={{ color: "#ef4444" }}>*</span>
          </label>
          <textarea
            id="review-comment"
            rows={4}
            value={review}
            onChange={(e) => setReview(e.target.value)}
            placeholder="Share what you loved about our decor,punctuality, balloon quality, or team..."
            required
            style={{
              width: "100%",
              padding: "12px 14px",
              fontSize: "16px",
              borderRadius: "var(--radius-md)",
              border: "1px solid var(--border)",
              background: "var(--cream-light)",
              color: "var(--text)",
              outline: "none",
              resize: "vertical",
              fontFamily: "inherit",
              boxSizing: "border-box",
            }}
          />
        </div>

        {/* Actions */}
        <div style={{ display: "flex", gap: "10px", marginTop: "8px" }}>
          {onCancel && (
            <button
              type="button"
              className="btn btn-outline"
              onClick={onCancel}
              style={{ flex: 1, minHeight: "44px" }}
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            className="btn btn-gold"
            disabled={isSubmitting}
            style={{
              flex: 2,
              minHeight: "44px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              opacity: isSubmitting ? 0.7 : 1,
              cursor: isSubmitting ? "not-allowed" : "pointer",
            }}
          >
            {isSubmitting ? "Submitting Review..." : "Submit Review ✨"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default WriteReviewForm;

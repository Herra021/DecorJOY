import React from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import { usePublicSettings } from "../context/SettingsContext";
import "../styles/customerBottomNav.css";

function CustomerBottomNav() {
  const location = useLocation();
  const { wishlist, setIsWishlistOpen } = useShop();
  const { cleanWhatsapp, cleanPhone } = usePublicSettings();

  // Hide general bottom nav on product detail pages because they have dedicated package-level sticky enquiry CTAs
  if (location.pathname.startsWith("/p/")) {
    return null;
  }

  const waMsg = encodeURIComponent("Hi Decor Joy Gurgaon! I am planning an event and would like to inquire about your decoration packages.");
  const waUrl = `https://wa.me/${cleanWhatsapp || "917015767715"}?text=${waMsg}`;
  const telUrl = `tel:+${(cleanPhone || "917015767715").replace(/^\+/, "")}`;

  return (
    <nav className="customer-bottom-nav" aria-label="Mobile Bottom Navigation">
      {/* Home Tab */}
      <NavLink
        to="/"
        end
        className={({ isActive }) =>
          isActive ? "bottom-tab-item active" : "bottom-tab-item"
        }
        aria-label="Home"
      >
        <span className="bottom-tab-icon">🏠</span>
        <span className="bottom-tab-label">Home</span>
      </NavLink>

      {/* Gallery Setups */}
      <NavLink
        to="/gallery"
        className={({ isActive }) =>
          isActive ? "bottom-tab-item active" : "bottom-tab-item"
        }
        aria-label="Decor Gallery"
      >
        <span className="bottom-tab-icon">🖼️</span>
        <span className="bottom-tab-label">Gallery</span>
      </NavLink>

      {/* Plan My Event / Purpose Forms */}
      <NavLink
        to="/plan-my-event"
        className={({ isActive }) =>
          isActive ? "bottom-tab-item active" : "bottom-tab-item"
        }
        aria-label="Plan My Event"
      >
        <span className="bottom-tab-icon">✨</span>
        <span className="bottom-tab-label">Plan</span>
      </NavLink>

      {/* Saved / Wishlist */}
      <button
        type="button"
        className="bottom-tab-item"
        onClick={() => setIsWishlistOpen(true)}
        aria-label={`Saved items (${wishlist.length})`}
      >
        <span className="bottom-tab-icon">
          ❤️
          {wishlist.length > 0 && (
            <span className="bottom-tab-badge">{wishlist.length}</span>
          )}
        </span>
        <span className="bottom-tab-label">Saved</span>
      </button>

      {/* 1-Tap Direct Phone Call CTA */}
      <a
        href={telUrl}
        className="bottom-tab-item bottom-tab-call"
        aria-label="Call Decor Joy Gurgaon"
      >
        <span className="bottom-tab-icon" aria-hidden="true">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
            <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1.003 1.003 0 011.11-.21c1.21.48 2.53.74 3.88.74a1 1 0 011 1v3.5a1 1 0 01-1 1C9.58 22 2 14.42 2 5a1 1 0 011-1h3.5a1 1 0 011 1c0 1.35.26 2.67.74 3.88a1 1 0 01-.21 1.11l-2.41 2.8z"/>
          </svg>
        </span>
        <span className="bottom-tab-label">Call</span>
      </a>

      {/* 1-Tap WhatsApp Inquire CTA */}
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="bottom-tab-item bottom-tab-whatsapp"
        aria-label="Inquire on WhatsApp"
      >
        <span className="bottom-tab-icon">💬</span>
        <span className="bottom-tab-label">WhatsApp</span>
      </a>
    </nav>
  );
}

export default CustomerBottomNav;

const { env } = require("../config/env");

const ACCESS_COOKIE_MAX_AGE_MS = 15 * 60 * 1000;
const REFRESH_COOKIE_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;

function getCookieOptions() {
  const isProduction = env?.NODE_ENV === "production";
  return {
    httpOnly: true,
    secure: isProduction,
    sameSite: "lax",
    path: "/",
  };
}

/**
 * Firebase Hosting only forwards the `__session` cookie to Cloud Functions.
 * Mirror both tokens into `__session` so admin auth works behind Firebase Hosting
 * as well as direct Express deployments.
 */
function setAuthCookies(res, accessToken, refreshToken) {
  const baseOptions = getCookieOptions();

  res.cookie("accessToken", accessToken, {
    ...baseOptions,
    maxAge: ACCESS_COOKIE_MAX_AGE_MS,
  });

  res.cookie("refreshToken", refreshToken, {
    ...baseOptions,
    maxAge: REFRESH_COOKIE_MAX_AGE_MS,
  });

  res.cookie("__session", JSON.stringify({ accessToken, refreshToken }), {
    ...baseOptions,
    maxAge: REFRESH_COOKIE_MAX_AGE_MS,
  });
}

function clearAuthCookies(res) {
  const baseOptions = getCookieOptions();
  res.clearCookie("accessToken", baseOptions);
  res.clearCookie("refreshToken", baseOptions);
  res.clearCookie("__session", baseOptions);
}

function parseSessionCookie(cookies) {
  if (!cookies || typeof cookies.__session !== "string" || !cookies.__session) {
    return {};
  }
  try {
    const parsed = JSON.parse(cookies.__session);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function getAccessTokenFromCookies(req) {
  if (req.cookies?.accessToken) {
    return req.cookies.accessToken;
  }
  return parseSessionCookie(req.cookies).accessToken || null;
}

function getRefreshTokenFromCookies(req) {
  if (req.cookies?.refreshToken) {
    return req.cookies.refreshToken;
  }
  return parseSessionCookie(req.cookies).refreshToken || null;
}

module.exports = {
  setAuthCookies,
  clearAuthCookies,
  getAccessTokenFromCookies,
  getRefreshTokenFromCookies,
};


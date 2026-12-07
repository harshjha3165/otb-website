/**
 * The PIN screen in front of the whole site.
 *
 * This is a velvet rope, not a lock: the site is static, so the PIN lives in
 * the page's code and a determined visitor could read it or skip the screen.
 * It keeps casual visitors out and makes entry feel exclusive. Anything truly
 * private needs protection at the hosting level instead.
 *
 * Nothing is remembered: every visit, reload or new tab asks for the PIN
 * again. Moving between pages inside the site does not.
 */

/** Change this to change the PIN. */
export const ACCESS_PIN = "0666";

const UNLOCKED_ATTRIBUTE = "data-unlocked";
const UNLOCK_EVENT = "otb:unlocked";

/** Browsers let in by an earlier version, which remembered visitors. */
const OLD_STORAGE_KEY = "otb-access";

export function isUnlocked() {
  return document.documentElement.hasAttribute(UNLOCKED_ATTRIBUTE);
}

/** Clears what the earlier version stored, so it isn't left behind. */
export function forgetOldAccess() {
  try {
    localStorage.removeItem(OLD_STORAGE_KEY);
  } catch {
    // Storage can be blocked; there is then nothing to clear.
  }
}

/** Shows the site, for this page load only. */
export function unlock() {
  document.documentElement.setAttribute(UNLOCKED_ATTRIBUTE, "");
  window.dispatchEvent(new Event(UNLOCK_EVENT));
}

/** Calls `callback` once the site is visible: now, or when the PIN is entered. */
export function whenUnlocked(callback: () => void) {
  if (isUnlocked()) {
    callback();
    return () => {};
  }
  window.addEventListener(UNLOCK_EVENT, callback, { once: true });
  return () => window.removeEventListener(UNLOCK_EVENT, callback);
}

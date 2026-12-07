/**
 * The PIN screen in front of the whole site.
 *
 * This is a velvet rope, not a lock: the site is static, so the PIN lives in
 * the page's code and a determined visitor could read it or skip the screen.
 * It keeps casual visitors out and makes entry feel exclusive. Anything truly
 * private needs protection at the hosting level instead.
 */

/** Change this to change the PIN. */
export const ACCESS_PIN = "0666";

/** How long a browser stays let in after the right PIN. */
const ACCESS_DAYS = 30;

const STORAGE_KEY = "otb-access";
const UNLOCKED_ATTRIBUTE = "data-unlocked";
const UNLOCK_EVENT = "otb:unlocked";

/**
 * Runs in <head> before the page paints: lets returning visitors straight in,
 * so neither the PIN screen nor the hidden site ever flashes.
 */
export const accessScript = `try{var t=+localStorage.getItem("${STORAGE_KEY}");if(t&&Date.now()-t<${
  ACCESS_DAYS * 864e5
})document.documentElement.setAttribute("${UNLOCKED_ATTRIBUTE}","")}catch(e){}`;

export function isUnlocked() {
  return document.documentElement.hasAttribute(UNLOCKED_ATTRIBUTE);
}

/** Shows the site and remembers this browser. */
export function unlock() {
  try {
    localStorage.setItem(STORAGE_KEY, String(Date.now()));
  } catch {
    // Private browsing can block storage; they will just be asked again.
  }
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

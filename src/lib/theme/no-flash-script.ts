import { APPEARANCES, DEFAULT_APPEARANCE, DEFAULT_MOOD, MOODS, STORAGE_KEYS, themeColorMap } from "./tokens";

/**
 * Inline script that runs in <head> before first paint. It resolves the stored
 * mood and appearance (falling back to the OS preference) and sets the
 * data attributes that the generated theme CSS keys off, so there is no flash.
 * It is generated from the token module so the two can never drift apart.
 */
export function noFlashScript(): string {
  const config = JSON.stringify({
    moods: MOODS,
    appearances: APPEARANCES,
    defaultMood: DEFAULT_MOOD,
    defaultAppearance: DEFAULT_APPEARANCE,
    keys: STORAGE_KEYS,
    colors: themeColorMap(),
  });
  return `(function(){try{var c=${config};var d=document.documentElement;var m=null,p=null;try{m=localStorage.getItem(c.keys.mood);p=localStorage.getItem(c.keys.appearance)}catch(e){}
if(c.moods.indexOf(m)<0)m=c.defaultMood;
var a=(p==="light"||p==="dark")?p:(window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":c.defaultAppearance);
d.dataset.mood=m;d.dataset.appearance=a;d.dataset.preference=(p==="light"||p==="dark")?p:"system";d.style.colorScheme=a;
var t=document.querySelector('meta[name="theme-color"]');if(t)t.setAttribute("content",c.colors[m+":"+a]);}catch(e){}})();`;
}

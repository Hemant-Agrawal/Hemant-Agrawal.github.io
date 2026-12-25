/** Runs before first paint, so a saved choice never flashes the other theme. "theme" is the key in lib/theme.ts. */
export const THEME_SCRIPT = 'try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}';

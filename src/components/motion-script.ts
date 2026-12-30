/**
 * Animations follow the system's "reduce motion" setting until the visitor chooses with the button.
 * The inline script sets html[data-motion] before the first paint.
 */
export const motionScript = `(function(){var c;try{c=localStorage.getItem("motion")}catch(e){}
document.documentElement.dataset.motion=c||(matchMedia("(prefers-reduced-motion: reduce)").matches?"off":"on")})()`;

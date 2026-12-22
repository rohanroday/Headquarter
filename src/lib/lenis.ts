import type Lenis from "lenis";

// The page's one smooth-scroll instance, shared so the phone menu can hold the page still.
let current: Lenis | null = null;

export const getLenis = () => current;
export const setLenis = (lenis: Lenis | null) => {
  current = lenis;
};

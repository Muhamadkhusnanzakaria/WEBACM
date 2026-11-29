import type Lenis from "lenis";

/** Penyimpanan instance Lenis agar komponen lain (mis. Navbar) bisa stop/start scroll. */
let instance: Lenis | null = null;

export const setLenis = (lenis: Lenis | null) => {
  instance = lenis;
};

export const getLenis = () => instance;
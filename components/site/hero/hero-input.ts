// Shared mouse position for the hero parallax, normalized to -1..1. Phones do not use it (HeroBackdrop).
// One window listener, ref-counted by the hero backdrop.
export const heroInput = { x: 0, y: 0 };

let users = 0;
const clamp = (v: number) => Math.max(-1, Math.min(1, v));

function onPointer(e: PointerEvent) {
  if (e.pointerType !== "mouse") return;
  heroInput.x = clamp((e.clientX / window.innerWidth) * 2 - 1);
  heroInput.y = clamp((e.clientY / window.innerHeight) * 2 - 1);
}

export function subscribeHeroInput(): () => void {
  if (users++ === 0) window.addEventListener("pointermove", onPointer, { passive: true });
  return () => {
    if (--users === 0) {
      window.removeEventListener("pointermove", onPointer);
      heroInput.x = heroInput.y = 0;
    }
  };
}

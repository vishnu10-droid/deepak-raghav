import { useEffect, type RefObject } from "react";

/**
 * Shared cinematic reveal layer for page components.
 *
 * Elements opt in with data attributes:
 *   data-gsap-hero     -> stagger the element's direct children on mount
 *   data-gsap-clip     -> clip-path image reveal on scroll
 *   data-counter       -> animated number (uses the rendered value as target)
 *   data-gsap-reveal   -> fade + rise on scroll
 *   data-gsap-stagger  -> stagger the element's children on scroll
 *
 * Everything is progressive: without JS (or with reduced motion) the content
 * stays fully visible, and gsap.context() reverts cleanly on unmount.
 */
export function useGsapReveal(pageRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const scope = pageRef.current;
    if (!scope) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let context: { revert: () => void } | undefined;

    void (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      context = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-gsap-hero]").forEach((hero) => {
          gsap.from(hero.children, {
            y: 30,
            autoAlpha: 0,
            duration: 1,
            ease: "power3.out",
            stagger: 0.1,
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-gsap-clip]").forEach((element) => {
          gsap.from(element, {
            clipPath: "inset(0 0 100% 0)",
            duration: 1.25,
            ease: "power4.out",
            scrollTrigger: { trigger: element, start: "top 88%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-counter]").forEach((counter) => {
          const target = Number(counter.dataset["counter"] ?? 0);
          const state = { value: 0 };
          counter.textContent = "0";
          gsap.to(state, {
            value: target,
            duration: 1.8,
            ease: "power2.out",
            scrollTrigger: { trigger: counter, start: "top 92%", once: true },
            onUpdate: () => {
              counter.textContent = String(Math.round(state.value));
            },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-gsap-reveal]").forEach((element) => {
          gsap.from(element, {
            y: 40,
            autoAlpha: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: element, start: "top 86%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-gsap-stagger]").forEach((group) => {
          gsap.from(group.children, {
            y: 28,
            autoAlpha: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.08,
            scrollTrigger: { trigger: group, start: "top 86%", once: true },
          });
        });
      }, scope);
    })();

    return () => {
      cancelled = true;
      context?.revert();
    };
  }, [pageRef]);
}

import { useEffect, useState } from "react";
import { gsap } from "gsap";
import iconMark from "@/assets/onxt-icon-mark.png.asset.json";

/** Animated brand loader — spinning ONXT symbol, then lifts away. */
export function Loader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const tl = gsap.timeline({ onComplete: () => setDone(true) });

    // Continuous spin on the mark
    gsap.to(".onxt-loader-mark", {
      rotate: 360,
      duration: 1.6,
      repeat: -1,
      ease: "none",
      transformOrigin: "50% 50%",
    });

    tl.fromTo(
      ".onxt-loader-mark",
      { scale: 0.6, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.7, ease: "power3.out" },
    )
      .to({}, { duration: 1.6 })
      .to(
        ".onxt-loader-inner",
        { opacity: 0, y: -24, duration: 0.5, ease: "power2.in" },
      )
      .to(
        ".onxt-loader",
        { yPercent: -100, duration: 0.8, ease: "power4.inOut" },
        "-=0.1",
      );

    return () => {
      tl.kill();
    };
  }, []);

  if (done) return null;

  return (
    <div className="onxt-loader" aria-hidden="true">
      <div className="onxt-loader-inner text-center">
        <img
          src={iconMark.url}
          alt=""
          className="onxt-loader-mark mx-auto h-24 w-24 md:h-28 md:w-28"
        />
      </div>
    </div>
  );
}

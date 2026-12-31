
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function LandingSubtitle() {
  const paragraphRef = useRef(null);

  useEffect(() => {
    const context = gsap.context(() => {
      gsap.to(paragraphRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
        delay: 0.2,
        scrollTrigger: {
          trigger: paragraphRef.current,
          start: "top 90%",
        },
      });
    }, paragraphRef);

    return () => context.revert();
  }, []);

  return (
    <p
      ref={paragraphRef}
      className="mt-6 text-slate-500 text-lg max-w-2xl mx-auto leading-relaxed opacity-0 translate-y-4"
    >
      Welcome to micro-link, the social media platform that brings the thrill
      of achievement, the power of connection, and the freedom to create.
    </p>
  );
}

"use client";

import { useEffect, useState } from "react";

const roles = [
  "Software Developer",
  "Next.js & React Specialist",
  "Automation & API Integrations",
] as const;

export function HeroRoleRotator() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [visibleText, setVisibleText] = useState<string>(roles[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let currentRole = 0;
    let characterCount = roles[currentRole].length;
    let deleting = true;
    let timer: number;

    const animate = () => {
      const role = roles[currentRole];
      characterCount += deleting ? -1 : 1;
      setVisibleText(role.slice(0, characterCount));

      let delay = deleting ? 52 : 88;
      if (characterCount === 0) {
        deleting = false;
        currentRole = (currentRole + 1) % roles.length;
        setRoleIndex(currentRole);
        delay = 320;
      } else if (characterCount === role.length) {
        deleting = true;
        delay = 1450;
      }

      timer = window.setTimeout(animate, delay);
    };

    timer = window.setTimeout(animate, 1450);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <p className="hero-role hero-role-rotator" aria-label={roles[roleIndex]} aria-live="off">
      <span>{visibleText}</span>
      <span className="hero-typewriter-cursor" aria-hidden="true" />
    </p>
  );
}

"use client";

import { useEffect, useRef } from "react";

interface Props {
  id?: string;
  children: React.ReactNode;
}

export default function AnimatedSection({ id, children }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) el.classList.add("visible");
        });
      },
      { threshold: 0.1 }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className="section" id={id}>
      {children}
    </div>
  );
}

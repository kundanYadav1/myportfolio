"use client";

import { useEffect, useRef } from "react";

// Fixed-height scroll panel for the timeline. The bright fill grows down the line as the
// visitor scrolls: inside the panel when it overflows, otherwise with the page itself.
export default function TimelineScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const scroller = scrollerRef.current;
    const fill = fillRef.current;
    if (!scroller || !fill) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const { scrollTop, scrollHeight, clientHeight } = scroller;
      const overflow = scrollHeight - clientHeight;
      let head: number; // px from the top of the content to the tip of the fill
      if (overflow > 1) {
        const progress = Math.min(1, Math.max(0, scrollTop / overflow));
        head = scrollTop + progress * clientHeight;
      } else {
        const rect = scroller.getBoundingClientRect();
        const vh = window.innerHeight;
        const progress = Math.min(
          1,
          Math.max(0, (vh * 0.75 - rect.top) / (rect.height || 1)),
        );
        head = progress * scrollHeight;
      }
      fill.style.height = `${head}px`;
      scroller.querySelectorAll<HTMLElement>("li").forEach((li) => {
        li.dataset.active = String(li.offsetTop + 10 <= head);
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    scroller.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      scroller.removeEventListener("scroll", schedule);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <div
      ref={scrollerRef}
      role="region"
      aria-label="Experience and education timeline, scrollable"
      tabIndex={0}
      className="metal-scroll max-h-[min(70vh,34rem)] overflow-y-auto overscroll-contain pr-3"
    >
      <div className="relative ml-2">
        <span
          aria-hidden
          className="absolute bottom-0 left-0 top-0 w-px bg-line-strong/60"
        />
        <span
          ref={fillRef}
          aria-hidden
          className="timeline-fill absolute left-0 top-0 -ml-px w-[3px] rounded-full bg-gradient-to-b from-brand/40 to-brand"
        />
        {children}
      </div>
    </div>
  );
}

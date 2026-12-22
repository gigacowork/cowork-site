"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { CarouselControl } from "@/components/ui/CarouselControl";

const DELAY = 5000;

function advance(track: HTMLDivElement, direction: number) {
  const step = track.children[1] instanceof HTMLElement
    ? track.children[1].offsetLeft - (track.firstElementChild as HTMLElement).offsetLeft
    : 0;
  const end = track.scrollWidth - track.clientWidth;
  if (end <= 1 || !step) return;
  const wrap = direction > 0 ? track.scrollLeft >= end - 1 : track.scrollLeft <= 1;
  const left = wrap ? (direction > 0 ? 0 : end) : (Math.round(track.scrollLeft / step) + direction) * step;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  track.scrollTo({ left, behavior: wrap || reduced ? "instant" : "smooth" });
}

export default function PressCarousel({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = ref.current!;
    const region = track.parentElement!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let touching = false;
    let timer: number;
    const schedule = () => {
      clearTimeout(timer);
      if (!visible || touching || reduced.matches || document.hidden) return;
      timer = window.setTimeout(() => {
        if (region.querySelector(":focus-visible")) return;
        if (matchMedia("(hover: hover)").matches && track.matches(":hover")) return;
        advance(track, 1);
      }, DELAY);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.5;
      schedule();
    }, { threshold: 0.5 });
    const touchStart = () => { touching = true; schedule(); };
    const touchEnd = () => { touching = false; schedule(); };
    observer.observe(track);
    const controller = new AbortController();
    const options = { signal: controller.signal, passive: true };
    region.addEventListener("focusin", schedule, options);
    region.addEventListener("focusout", schedule, options);
    track.addEventListener("mouseleave", schedule, options);
    track.addEventListener("touchstart", touchStart, options);
    track.addEventListener("touchend", touchEnd, options);
    track.addEventListener("touchcancel", touchEnd, options);
    track.addEventListener("scroll", schedule, options);
    document.addEventListener("visibilitychange", schedule, options);
    reduced.addEventListener("change", schedule, options);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
      controller.abort();
    };
  }, []);

  return (
    <div role="region" aria-label="Публикации в СМИ" aria-roledescription="карусель">
      <div
        ref={ref}
        className="relative grid snap-x snap-mandatory auto-cols-[100%] grid-flow-col gap-16 overflow-x-auto [scrollbar-width:none] md:auto-cols-[calc((100%_-_24px)/2)] md:gap-24 lg:auto-cols-[calc((100%_-_48px)/3)] [&>article]:snap-start [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>
      <div className="mt-24 flex justify-center gap-8 md:justify-end">
        <CarouselControl direction="previous" label="Предыдущая публикация" onClick={() => advance(ref.current!, -1)} />
        <CarouselControl direction="next" label="Следующая публикация" onClick={() => advance(ref.current!, 1)} />
      </div>
    </div>
  );
}

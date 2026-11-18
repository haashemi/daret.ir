"use client";

import type { ReactNode } from "react";

import { cn } from "cn";
import { useEffect, useRef } from "react";

/**
 * A masonry `<ol>` in reading order: each item takes the next free spot in whichever column frees up first, so rows
 * read across (01 02, 03 04, …) while every item keeps its own height. The grid's rows are 1px tall and each item
 * spans its measured height, so CSS grid's auto-placement does the packing; a `ResizeObserver` re-measures on resize,
 * font swaps and image loads. Until it has measured (no JS yet), it is a plain grid with aligned rows.
 *
 * Each `<li>` must wrap exactly one element, whose height is measured; set the columns with `className`.
 */
export function MasonryList({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = ref.current;
    if (!list) return;
    const items = [...list.children] as HTMLElement[];

    const measure = () => {
      for (const item of items) {
        const content = item.firstElementChild;
        if (!content) continue;
        // The item's own border sits outside its content.
        const border = item.offsetHeight - item.clientHeight;
        item.style.gridRowEnd = `span ${Math.ceil(content.getBoundingClientRect().height) + border}`;
      }

      list.setAttribute("data-ready", "");
    };

    // Measured now, not on the observer's first callback: that waits for the next rendered frame.
    measure();
    const observer = new ResizeObserver(measure);
    for (const item of items) if (item.firstElementChild) observer.observe(item.firstElementChild);

    return () => observer.disconnect();
  }, [children]);

  return (
    <ol ref={ref} className={cn("grid data-ready:auto-rows-[1px]", className)}>
      {children}
    </ol>
  );
}

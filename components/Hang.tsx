"use client";
import { Fragment, useRef, type CSSProperties } from "react";
import { useReveal } from "@/lib/useReveal";

/** Headline whose words drop from a bar. `intro` plays at once, otherwise when scrolled into view. */
export default function Hang({ as: Tag = "h2", lines, className = "display-lg", intro = false }: {
  as?: "h1" | "h2" | "p"; lines: string[]; className?: string; intro?: boolean;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  useReveal(ref, intro);
  const words = lines.map((l) => l.split(" "));
  const before = words.map((_, i) => words.slice(0, i).reduce((n, w) => n + w.length, 0));
  return (
    <Tag ref={ref} data-play={intro ? "" : undefined} className={`hang ${intro ? "is-intro" : ""} ${className}`}>
      {words.map((line, i) => (
        <span key={i} className="hang-line">
          {line.map((w, j) => (
            <Fragment key={j}>
              <span className="hang-word" style={{ "--i": before[i] + j } as CSSProperties}>
                <span className="hang-bar" aria-hidden="true" />
                <span className="hang-clip"><span className="hang-text">{w}</span></span>
              </span>{" "}
            </Fragment>
          ))}
        </span>
      ))}
    </Tag>
  );
}

"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);
ScrollTrigger.config({ ignoreMobileResize: true });
gsap.defaults({ ease: "power3.out", duration: 1 });

export const MOTION = "(prefers-reduced-motion: no-preference)";
export const DESKTOP = "(min-width: 60rem) and (prefers-reduced-motion: no-preference)";
export { gsap, ScrollTrigger, useGSAP };

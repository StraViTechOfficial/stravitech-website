"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Scroll-driven drawings on service pages. With reduced motion nothing runs and the finished markup stays. */
export const moving = "(prefers-reduced-motion: no-preference)";
export { gsap, ScrollTrigger, useGSAP };

"use client";

import { MotionConfig, motion } from "framer-motion";

export const ease = [0.22, 1, 0.36, 1] as const;

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

const tags = { div: motion.div, li: motion.li };

/** Slides content in the first time it scrolls into view. */
export function Reveal({ as = "div", delay = 0, className, children }: {
  as?: keyof typeof tags; delay?: number; className?: string; children: React.ReactNode;
}) {
  const Tag = tags[as];
  return (
    <Tag className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6, delay, ease }}>
      {children}
    </Tag>
  );
}

// lib/motion.ts — single source of truth
export const ease = [0.16, 1, 0.3, 1] as const; // expo-out
export const dur = { fast: 0.3, base: 0.6, slow: 0.9 };
export const stagger = 0.06;
export const reveal = { y: 24, opacity: 0 }; // slide-up distance

export const viewport = { once: true, amount: 0.2 } as const;

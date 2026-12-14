import { motion, useScroll, useTransform } from 'motion/react';
import { TAPE_WORDS } from '../data/portfolioData';

export function MarqueeTape() {
  const repeatedGroups = [0, 1, 2, 3];
  const { scrollY } = useScroll();
  const scrollShift = useTransform(scrollY, [0, 1600], [0, -180]);

  return (
    <div className="overflow-x-clip relative z-[2] -my-8 py-3.5">
      <div
        aria-hidden="true"
        className="bg-gold text-obsidian overflow-hidden whitespace-nowrap py-3.5 -rotate-2 scale-[1.03] border-y border-obsidian/20"
      >
        <motion.div style={{ x: scrollShift }}>
          <div className="inline-block animate-marquee font-display font-extrabold tape-stretched uppercase text-[clamp(1.4rem,4vw,2.6rem)]">
            {repeatedGroups.map((group) =>
              TAPE_WORDS.map((word) => (
                <span key={`${group}-${word}`}>
                  {word}
                  <span className="mx-7">✦</span>
                </span>
              ))
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

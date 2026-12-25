import { motion, useScroll, useSpring } from 'motion/react';

const NAV_LINKS = [
  { href: '#profile', label: 'Profile' },
  { href: '#work', label: 'Experience' },
  { href: '#videos', label: 'Videos' },
  { href: '#services', label: 'Services' },
  { href: '#packages', label: 'Packages' },
];

export function Navbar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <nav
      aria-label="Primary navigation"
      className="sticky top-[env(safe-area-inset-top,0px)] z-20 bg-obsidian/95 backdrop-blur-md border-b border-gold/25"
    >
      <div className="max-w-[1180px] mx-auto px-5 py-3 flex justify-between items-center gap-8">
        <a
          href="#top"
          className="font-display font-black text-[1.15rem] logo-stretched text-ivory no-underline whitespace-nowrap shrink-0"
        >
          BROOK BK
        </a>

        <div className="hidden md:flex items-center gap-6 text-[0.9rem] font-medium text-sand">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative no-underline whitespace-nowrap shrink-0 transition-colors hover:text-ivory after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-[3px] after:h-[2px] after:bg-gold-bright after:scale-x-0 after:origin-left after:transition-transform after:duration-250 hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="#book"
          className="inline-flex items-center gap-2 font-body font-semibold text-[0.85rem] px-4 py-[7px] rounded-full border-2 border-gold bg-gold text-obsidian no-underline whitespace-nowrap shrink-0 transition-all duration-200 hover:-translate-y-[3px] hover:-rotate-[1.5deg] hover:bg-gold-bright hover:border-gold-bright"
        >
          Book Brook
        </a>
      </div>

      <motion.div
        aria-hidden="true"
        className="absolute left-0 -bottom-[1px] h-[3px] w-full bg-gold-bright origin-left will-change-transform"
        style={{ scaleX }}
      />
    </nav>
  );
}

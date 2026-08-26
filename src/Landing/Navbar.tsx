import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Magnet from '../../@/components/Magnet';
import {
  ArrowRight,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";

import { useTheme } from "../theme/themeContext";
import { fadeDown } from "../animations/variants";
import GooeyNav from "../../@/components/GooeyNav";

const navLinks = [
  { label: "What We Do", href: "#what-we-do" },
  { label: "Industries", href: "#industries" },
  { label: "Services", href: "#services" },
  { label: "Why DevCore", href: "#why-devcore" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
];

function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <motion.header
      variants={fadeDown}
      initial="hidden"
      animate="visible"
      className="fixed left-0 right-0 top-0 z-50"
    >
      <div className="mx-auto mt-4 w-[calc(100%-2rem)] max-w-7xl">
        <nav
          className="
            flex items-center justify-between
            rounded-2xl
            border border-[var(--color-border)]
            bg-[var(--color-surface)]/90
            px-5 py-3
            shadow-lg
            backdrop-blur-xl
          "
        >
          {/* LOGO */}
          <a
            href="#home"
            onClick={closeMobileMenu}
            className="group flex items-center gap-2 cursor-target"
          >
            <div
              className="
                flex h-9 w-9
                items-center justify-center
                rounded-xl
                bg-[var(--color-primary)]
                text-sm font-bold
                text-[var(--color-primary-text)]
                transition-transform duration-300
                group-hover:scale-105
              "
            >
              D
            </div>
            <span
              className="
                text-xl font-bold
                tracking-tight
                text-[var(--color-text)]
              "
            >
              Dev<span className="text-[var(--color-primary)]">Core</span>
            </span>
          </a>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden items-center relative py-1 lg:flex">
            <GooeyNav
              items={navLinks}
              particleCount={14}
              initialActiveIndex={0}
              animationTime={500}
            />
          </div>

          {/* DESKTOP ACTIONS */}
          <div className="hidden items-center gap-3 lg:flex">
            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
              className="
                flex h-10 w-10
                items-center justify-center
                rounded-full
                border border-[var(--color-border)]
                text-[var(--color-text-secondary)]
                transition-all duration-300
                hover:border-[var(--color-primary)]
                hover:text-[var(--color-primary)]
                cursor-target
              "
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
                  transition={{ duration: 0.2 }}
                >
                  {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
                </motion.span>
              </AnimatePresence>
            </button>

            {/* CTA with Magnet Wrapper */}
            <Magnet padding={50} disabled={false} magnetStrength={10} wrapperClassName="inline-flex items-center">
              <a
                href="#contact"
                className="
      group
      inline-flex
      items-center
      justify-center
      gap-2
      rounded-full
      bg-[var(--color-primary)]
      px-7
      py-3.5
      text-sm
      font-semibold
      text-[var(--color-primary-text)]
      transition-all
      duration-300
      hover:bg-[var(--color-primary-hover)]
      shadow-lg
      cursor-target
    "
              >
                <span>Lets talk !</span>
                <ArrowRight
                  size={17}
                  className="
        transition-transform
        duration-300
        group-hover:translate-x-1
      "
                />
              </a>
            </Magnet>
          </div>

          {/* MOBILE ACTIONS */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
              className="
                flex h-10 w-10
                items-center justify-center
                rounded-full
                border border-[var(--color-border)]
                text-[var(--color-text-secondary)]
                transition-all
                hover:border-[var(--color-primary)]
                hover:text-[var(--color-primary)]
                cursor-target
              "
            >
              {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="
                flex h-10 w-10
                items-center justify-center
                rounded-full
                border border-[var(--color-border)]
                text-[var(--color-text)]
                transition-all
                hover:border-[var(--color-primary)]
                hover:text-[var(--color-primary)]
                cursor-target
              "
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>

        {/* MOBILE MENU */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -10, height: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="
                mt-2
                overflow-hidden
                rounded-2xl
                border border-[var(--color-border)]
                bg-[var(--color-surface)]/95
                p-4
                shadow-xl
                backdrop-blur-xl
                lg:hidden
              "
            >
              <div className="flex flex-col gap-1">
                {navLinks.map((link, index) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    onClick={closeMobileMenu}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="
                      rounded-xl
                      px-4 py-3
                      text-sm font-medium
                      text-[var(--color-text-secondary)]
                      transition-all duration-200
                      hover:bg-[var(--color-surface-secondary)]
                      hover:text-[var(--color-primary)]
                      cursor-target
                    "
                  >
                    {link.label}
                  </motion.a>
                ))}

                <a
                  href="#contact"
                  onClick={closeMobileMenu}
                  className="
                    mt-2
                    flex items-center
                    justify-center gap-2
                    rounded-xl
                    bg-[var(--color-primary)]
                    px-4 py-3
                    text-sm font-semibold
                    text-[var(--color-primary-text)]
                    transition-all duration-300
                    hover:bg-[var(--color-primary-hover)]
                    cursor-target
                  "
                >
                  Let's Talk
                  <ArrowRight size={16} />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}

export default Navbar;
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";

import { useTheme } from "../../theme/themeProvider";
import { fadeDown } from "../../animations/variants";

const navLinks = [
  {
    label: "What We Do",
    href: "#what-we-do",
  },
  {
    label: "Industries",
    href: "#industries",
  },
  {
    label: "Services",
    href: "#services",
  },
  {
    label: "Why DevCore",
    href: "#why-devcore",
  },
  {
    label: "Process",
    href: "#process",
  },
  {
    label: "FAQ",
    href: "#faq",
  },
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
          {/* ========================= */}
          {/* LOGO */}
          {/* ========================= */}

          <a
            href="#home"
            onClick={closeMobileMenu}
            className="group flex items-center gap-2"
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

          {/* ========================= */}
          {/* DESKTOP NAVIGATION */}
          {/* ========================= */}

          <div className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="
                  relative
                  text-sm font-medium
                  text-[var(--color-text-secondary)]
                  transition-colors duration-200
                  hover:text-[var(--color-primary)]
                "
              >
                {link.label}

                {/* Hover underline */}
                <span
                  className="
                    absolute
                    -bottom-1
                    left-0
                    h-px
                    w-0
                    bg-[var(--color-primary)]
                    transition-all duration-300
                    hover:w-full
                  "
                />
              </a>
            ))}
          </div>

          {/* ========================= */}
          {/* DESKTOP ACTIONS */}
          {/* ========================= */}

          <div className="hidden items-center gap-3 lg:flex">
            {/* Theme Toggle */}

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${
                theme === "light" ? "dark" : "light"
              } mode`}
              className="
                flex h-10 w-10
                items-center justify-center
                rounded-full
                border border-[var(--color-border)]
                text-[var(--color-text-secondary)]
                transition-all duration-300
                hover:border-[var(--color-primary)]
                hover:text-[var(--color-primary)]
              "
            >
              <AnimatePresence
                mode="wait"
                initial={false}
              >
                <motion.span
                  key={theme}
                  initial={{
                    opacity: 0,
                    rotate: -90,
                    scale: 0.7,
                  }}
                  animate={{
                    opacity: 1,
                    rotate: 0,
                    scale: 1,
                  }}
                  exit={{
                    opacity: 0,
                    rotate: 90,
                    scale: 0.7,
                  }}
                  transition={{
                    duration: 0.2,
                  }}
                >
                  {theme === "light" ? (
                    <Moon size={18} />
                  ) : (
                    <Sun size={18} />
                  )}
                </motion.span>
              </AnimatePresence>
            </button>

            {/* CTA */}

            <a
              href="#contact"
              className="
                group
                flex items-center gap-2
                rounded-full
                bg-[var(--color-primary)]
                px-5 py-2.5
                text-sm font-semibold
                text-[var(--color-primary-text)]
                transition-all duration-300
                hover:-translate-y-0.5
                hover:bg-[var(--color-primary-hover)]
                hover:shadow-lg
              "
            >
              Let's Talk

              <ArrowRight
                size={16}
                className="
                  transition-transform duration-300
                  group-hover:translate-x-1
                "
              />
            </a>
          </div>

          {/* ========================= */}
          {/* MOBILE ACTIONS */}
          {/* ========================= */}

          <div className="flex items-center gap-2 lg:hidden">
            {/* Mobile Theme Toggle */}

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${
                theme === "light" ? "dark" : "light"
              } mode`}
              className="
                flex h-10 w-10
                items-center justify-center
                rounded-full
                border border-[var(--color-border)]
                text-[var(--color-text-secondary)]
                transition-all
                hover:border-[var(--color-primary)]
                hover:text-[var(--color-primary)]
              "
            >
              {theme === "light" ? (
                <Moon size={18} />
              ) : (
                <Sun size={18} />
              )}
            </button>

            {/* Mobile Menu Button */}

            <button
              type="button"
              onClick={() =>
                setMobileMenuOpen((open) => !open)
              }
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
              "
            >
              {mobileMenuOpen ? (
                <X size={20} />
              ) : (
                <Menu size={20} />
              )}
            </button>
          </div>
        </nav>

        {/* ========================= */}
        {/* MOBILE MENU */}
        {/* ========================= */}

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{
                opacity: 0,
                y: -10,
                height: 0,
              }}
              animate={{
                opacity: 1,
                y: 0,
                height: "auto",
              }}
              exit={{
                opacity: 0,
                y: -10,
                height: 0,
              }}
              transition={{
                duration: 0.25,
                ease: "easeInOut",
              }}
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
                    initial={{
                      opacity: 0,
                      x: -10,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                    }}
                    transition={{
                      delay: index * 0.05,
                    }}
                    className="
                      rounded-xl
                      px-4 py-3
                      text-sm font-medium
                      text-[var(--color-text-secondary)]
                      transition-all duration-200
                      hover:bg-[var(--color-surface-secondary)]
                      hover:text-[var(--color-primary)]
                    "
                  >
                    {link.label}
                  </motion.a>
                ))}

                {/* Mobile CTA */}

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
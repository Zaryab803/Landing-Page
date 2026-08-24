import { motion } from "framer-motion";
import {
  ArrowUp,
  Mail,
} from "lucide-react";

import { fadeUp } from "../../animations/variants";

const footerLinks = {
  company: [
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
  ],

  services: [
    {
      label: "Web Applications",
      href: "#services",
    },
    {
      label: "Mobile Applications",
      href: "#services",
    },
    {
      label: "AI Solutions",
      href: "#services",
    },
    {
      label: "Business Automation",
      href: "#services",
    },
    {
      label: "Cloud & Integrations",
      href: "#services",
    },
  ],
};

function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer
      className="
        relative overflow-hidden
        border-t border-[var(--color-border)]
        bg-[var(--color-surface)]
      "
    >
      {/* Background Decoration */}

      <div
        className="
          pointer-events-none
          absolute right-[-150px] top-[-150px]
          h-[400px] w-[400px]
          rounded-full
          bg-[var(--color-primary)]
          opacity-[0.025]
          blur-[120px]
        "
      />

      <div
        className="
          relative mx-auto
          max-w-7xl
          px-6
          lg:px-8
        "
      >
        {/* ========================= */}
        {/* MAIN FOOTER */}
        {/* ========================= */}

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.1,
          }}
          className="
            grid
            gap-12
            py-16
            md:grid-cols-2
            lg:grid-cols-[1.5fr_1fr_1fr]
            lg:py-20
          "
        >
          {/* ========================= */}
          {/* BRAND */}
          {/* ========================= */}

          <div className="max-w-md">
            <a
              href="#home"
              className="
                group
                inline-flex
                items-center
                gap-2
              "
            >
              <div
                className="
                  flex h-10 w-10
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
                  text-2xl font-bold
                  tracking-tight
                  text-[var(--color-text)]
                "
              >
                Dev
                <span className="text-[var(--color-primary)]">
                  Core
                </span>
              </span>
            </a>

            <h2
              className="
                mt-6
                text-2xl font-bold
                leading-tight
                text-[var(--color-text)]
                sm:text-3xl
              "
            >
              Software built around

              <span className="text-[var(--color-primary)]">
                {" "}your business.
              </span>
            </h2>

            <p
              className="
                mt-5
                text-sm leading-7
                text-[var(--color-text-secondary)]
              "
            >
              We help businesses replace manual processes, connect
              their systems, and build custom software that makes
              everyday work simpler and more efficient.
            </p>

            {/* Email */}

            <a
              href="mailto:hello@devcore.com"
              className="
                mt-6
                inline-flex
                items-center
                gap-2
                text-sm font-medium
                text-[var(--color-text-secondary)]
                transition-colors
                hover:text-[var(--color-primary)]
              "
            >
              <Mail size={16} />

              hello@devcore.com
            </a>
          </div>

          {/* ========================= */}
          {/* COMPANY LINKS */}
          {/* ========================= */}

          <div>
            <h3
              className="
                text-sm font-semibold
                text-[var(--color-text)]
              "
            >
              Company
            </h3>

            <ul className="mt-5 space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="
                      text-sm
                      text-[var(--color-text-secondary)]
                      transition-colors
                      hover:text-[var(--color-primary)]
                    "
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ========================= */}
          {/* SERVICES LINKS */}
          {/* ========================= */}

          <div>
            <h3
              className="
                text-sm font-semibold
                text-[var(--color-text)]
              "
            >
              Solutions
            </h3>

            <ul className="mt-5 space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="
                      text-sm
                      text-[var(--color-text-secondary)]
                      transition-colors
                      hover:text-[var(--color-primary)]
                    "
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* ========================= */}
        {/* CTA */}
        {/* ========================= */}

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.2,
          }}
          className="
            mb-12
            flex flex-col
            gap-6
            rounded-2xl
            border border-[var(--color-border)]
            bg-[var(--color-background)]
            p-6
            sm:flex-row
            sm:items-center
            sm:justify-between
            sm:p-8
          "
        >
          <div>
            <h3
              className="
                text-lg font-semibold
                text-[var(--color-text)]
              "
            >
              Have a project in mind?
            </h3>

            <p
              className="
                mt-1
                text-sm
                text-[var(--color-text-secondary)]
              "
            >
              Let's talk about what you want to build.
            </p>
          </div>

          <a
            href="#contact"
            className="
              inline-flex
              shrink-0
              items-center
              justify-center
              gap-2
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
            Start a Conversation
          </a>
        </motion.div>

        {/* ========================= */}
        {/* BOTTOM FOOTER */}
        {/* ========================= */}

        <div
          className="
            flex flex-col
            gap-5
            border-t border-[var(--color-border)]
            py-6
            sm:flex-row
            sm:items-center
            sm:justify-between
          "
        >
          {/* Copyright */}

          <p
            className="
              text-xs
              text-[var(--color-text-muted)]
            "
          >
            © {currentYear} DevCore. All rights reserved.
          </p>

          {/* Social Links */}

          <div className="flex items-center gap-2">
            {/* GitHub */}

            <a
              href="#"
              aria-label="DevCore GitHub"
              className="
                flex h-9 w-9
                items-center justify-center
                rounded-full
                border border-[var(--color-border)]
                text-xs font-bold
                text-[var(--color-text-secondary)]
                transition-all duration-300
                hover:border-[var(--color-primary)]
                hover:bg-[var(--color-primary)]
                hover:text-[var(--color-primary-text)]
              "
            >
              GH
            </a>

            {/* LinkedIn */}

            <a
              href="#"
              aria-label="DevCore LinkedIn"
              className="
                flex h-9 w-9
                items-center justify-center
                rounded-full
                border border-[var(--color-border)]
                text-xs font-bold
                text-[var(--color-text-secondary)]
                transition-all duration-300
                hover:border-[var(--color-primary)]
                hover:bg-[var(--color-primary)]
                hover:text-[var(--color-primary-text)]
              "
            >
              in
            </a>

            {/* X */}

            <a
              href="#"
              aria-label="DevCore X"
              className="
                flex h-9 w-9
                items-center justify-center
                rounded-full
                border border-[var(--color-border)]
                text-xs font-bold
                text-[var(--color-text-secondary)]
                transition-all duration-300
                hover:border-[var(--color-primary)]
                hover:bg-[var(--color-primary)]
                hover:text-[var(--color-primary-text)]
              "
            >
              X
            </a>
          </div>

          {/* Back To Top */}

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="
              flex h-9 w-9
              items-center justify-center
              rounded-full
              border border-[var(--color-border)]
              text-[var(--color-text-secondary)]
              transition-all duration-300
              hover:border-[var(--color-primary)]
              hover:bg-[var(--color-primary)]
              hover:text-[var(--color-primary-text)]
            "
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
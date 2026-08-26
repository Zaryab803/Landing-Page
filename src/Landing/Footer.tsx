import { motion } from "framer-motion";
import LineSidebar from '../../@/components/LineSidebar';
import {
    ArrowUp,
    Mail,
} from "lucide-react";

import { fadeUp } from "../animations/variants";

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
            gap-10
            py-12
            md:grid-cols-2
            lg:grid-cols-[1.5fr_1fr_1fr]
            lg:py-16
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
                    {/* COMPANY LINKS WITH LineSidebar */}
                    {/* ========================= */}

                    <div>
                        <h3
                            className="
                text-sm font-semibold
                text-[var(--color-text)]
                mb-5
              "
                        >
                            Company
                        </h3>

                        <div className="mt-2">
                            <LineSidebar
                                items={footerLinks.company.map((link) => link.label)}
                                accentColor="var(--color-primary)"
                                textColor="var(--color-text-secondary)"
                                markerColor="var(--color-border)"
                                showIndex
                                showMarker
                                proximityRadius={100}
                                maxShift={30}
                                falloff="smooth"
                                markerLength={60}
                                markerGap={0}
                                tickScale={0.5}
                                scaleTick
                                itemGap={20}
                                fontSize={1.1}
                                smoothing={100}
                                onItemClick={(index, label) => {
                                    const targetHref = footerLinks.company[index]?.href;
                                    if (targetHref) {
                                        const element = document.querySelector(targetHref);
                                        if (element) {
                                            element.scrollIntoView({ behavior: "smooth" });
                                        }
                                    }
                                    console.log(index, label);
                                }}
                            />
                        </div>
                    </div>

                    {/* ========================= */}
                    {/* SOLUTIONS LINKS WITH LineSidebar */}
                    {/* ========================= */}

                    <div>
                        <h3
                            className="
                text-sm font-semibold
                text-[var(--color-text)]
                mb-5
              "
                        >
                            Solutions
                        </h3>

                        <div className="mt-2">
                            <LineSidebar
                                items={footerLinks.services.map((link) => link.label)}
                                accentColor="var(--color-primary)"
                                textColor="var(--color-text-secondary)"
                                markerColor="var(--color-border)"
                                showIndex
                                showMarker
                                proximityRadius={100}
                                maxShift={30}
                                falloff="smooth"
                                markerLength={60}
                                markerGap={0}
                                tickScale={0.5}
                                scaleTick
                                itemGap={20}
                                fontSize={1.1}
                                smoothing={100}
                                onItemClick={(index, label) => {
                                    const targetHref = footerLinks.services[index]?.href;
                                    if (targetHref) {
                                        const element = document.querySelector(targetHref);
                                        if (element) {
                                            element.scrollIntoView({ behavior: "smooth" });
                                        }
                                    }
                                    console.log(index, label);
                                }}
                            />
                        </div>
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
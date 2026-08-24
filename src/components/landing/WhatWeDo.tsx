import { motion } from "framer-motion";
import {
  Bot,
  Cloud,
  Code2,
  Database,
  LayoutDashboard,
  Smartphone,
} from "lucide-react";

import {
  fadeUp,
  staggerContainer,
} from "../../animations/variants";

const solutions = [
  {
    icon: Code2,
    title: "Custom Web Applications",
    description:
      "Business software built around your workflows, teams, customers, and goals.",
  },
  {
    icon: Smartphone,
    title: "Mobile Applications",
    description:
      "Custom iOS and Android apps that keep your employees and customers connected.",
  },
  {
    icon: Bot,
    title: "AI Solutions",
    description:
      "Practical AI that automates tasks, analyzes information, and helps your business work smarter.",
  },
  {
    icon: LayoutDashboard,
    title: "Business Dashboards",
    description:
      "Centralized dashboards that give you a clear view of your operations and performance.",
  },
  {
    icon: Database,
    title: "Business Systems",
    description:
      "CRM, inventory, employee management, scheduling, and other systems designed for your workflow.",
  },
  {
    icon: Cloud,
    title: "Cloud & Integrations",
    description:
      "Connect your existing tools and build secure, scalable cloud-based solutions.",
  },
];

function WhatWeDo() {
  return (
    <section
      id="what-we-do"
      className="
        relative overflow-hidden
        bg-[var(--color-background)]
        py-24 sm:py-32
      "
    >
      {/* Background decoration */}
      <div
        className="
          pointer-events-none
          absolute right-[-200px] top-1/4
          h-[400px] w-[400px]
          rounded-full
          bg-[var(--color-primary)]
          opacity-[0.04]
          blur-[120px]
        "
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section heading */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span
            className="
              inline-flex items-center
              rounded-full
              border border-[var(--color-border)]
              bg-[var(--color-surface)]
              px-4 py-2
              text-sm font-semibold
              text-[var(--color-primary)]
            "
          >
            What We Do
          </span>

          <h2
            className="
              mt-6
              text-4xl font-bold
              tracking-[-0.03em]
              text-[var(--color-text)]
              sm:text-5xl
            "
          >
            Technology That Solves
            <span className="text-[var(--color-primary)]">
              {" "}Real Business Problems.
            </span>
          </h2>

          <p
            className="
              mx-auto mt-6 max-w-2xl
              text-lg leading-8
              text-[var(--color-text-secondary)]
            "
          >
            From custom applications to AI-powered automation, we create
            software that helps businesses work faster, smarter, and more
            efficiently.
          </p>
        </motion.div>

        {/* Solution cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="
            mt-16
            grid gap-5
            sm:grid-cols-2
            lg:grid-cols-3
          "
        >
          {solutions.map((solution) => {
            const Icon = solution.icon;

            return (
              <motion.div
                key={solution.title}
                variants={fadeUp}
                whileHover={{
                  y: -6,
                  transition: { duration: 0.2 },
                }}
                className="
                  group
                  rounded-2xl
                  border border-[var(--color-border)]
                  bg-[var(--color-surface)]
                  p-7
                  shadow-sm
                  transition-shadow duration-300
                  hover:shadow-xl
                "
              >
                {/* Icon */}
                <div
                  className="
                    flex h-12 w-12
                    items-center justify-center
                    rounded-xl
                    bg-[var(--color-primary)]/10
                    text-[var(--color-primary)]
                    transition-all duration-300
                    group-hover:bg-[var(--color-primary)]
                    group-hover:text-[var(--color-primary-text)]
                  "
                >
                  <Icon size={23} />
                </div>

                {/* Content */}
                <h3
                  className="
                    mt-6
                    text-xl font-semibold
                    text-[var(--color-text)]
                  "
                >
                  {solution.title}
                </h3>

                <p
                  className="
                    mt-3
                    text-sm leading-7
                    text-[var(--color-text-secondary)]
                  "
                >
                  {solution.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom message */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="
            mx-auto mt-14 max-w-3xl
            text-center
          "
        >
          <p className="text-base text-[var(--color-text-muted)]">
            Don't see exactly what you need?
            <span className="ml-1 font-medium text-[var(--color-text)]">
              That's the point of custom software.
            </span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default WhatWeDo;
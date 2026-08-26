import { motion } from "framer-motion";
import StrokeText from "../../@/components/StrokeText";
import {
  BriefcaseBusiness,
  Building2,
  Car,
  Factory,
  Gavel,
  HardHat,
  HeartPulse,
  Home,
  Package,
  Plug,
  Utensils,
  Wrench,
} from "lucide-react";

import {
  fadeUp,
  staggerContainer,
} from "../animations/variants";

const industries = [
  {
    icon: Wrench,
    title: "Plumbing",
    description:
      "Manage service calls, technicians, scheduling, customers, and job tracking.",
  },
  {
    icon: Home,
    title: "HVAC",
    description:
      "Coordinate technicians, appointments, maintenance, service history, and customers.",
  },
  {
    icon: Plug,
    title: "Electrical",
    description:
      "Manage projects, workers, schedules, materials, and field operations.",
  },
  {
    icon: HardHat,
    title: "Construction",
    description:
      "Track projects, teams, materials, deadlines, estimates, and job progress.",
  },
  {
    icon: Package,
    title: "Warehousing",
    description:
      "Manage inventory, orders, employees, warehouses, and stock movement.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Retail",
    description:
      "Connect inventory, customers, sales, employees, and business reporting.",
  },
  {
    icon: HeartPulse,
    title: "Medical",
    description:
      "Improve scheduling, staff workflows, records, and administrative processes.",
  },
  {
    icon: Gavel,
    title: "Law Firms",
    description:
      "Organize clients, cases, documents, deadlines, billing, and workflows.",
  },
  {
    icon: Car,
    title: "Logistics",
    description:
      "Manage shipments, drivers, routes, customers, schedules, and operations.",
  },
  {
    icon: Utensils,
    title: "Restaurants",
    description:
      "Simplify orders, staff management, inventory, scheduling, and reporting.",
  },
  {
    icon: Factory,
    title: "Manufacturing",
    description:
      "Manage production, inventory, employees, orders, and operational workflows.",
  },
  {
    icon: Building2,
    title: "Professional Services",
    description:
      "Build custom systems around your team's unique processes and client workflows.",
  },
];

function Industries() {
  return (
    <section
      id="industries"
      className="
        relative overflow-hidden
        bg-[var(--color-surface-secondary)]
        py-16 sm:py-24
      "
    >
      <div
        className="
          pointer-events-none
          absolute left-[-200px] top-1/4
          h-[400px] w-[400px]
          rounded-full
          bg-[var(--color-primary)]
          opacity-[0.04]
          blur-[120px]
        "
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Heading */}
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
              px-4 py-1.5
              text-xs sm:text-sm font-semibold
              text-[var(--color-primary)]
              shadow-sm
            "
          >
            Industries We Serve
          </span>

          <h2 className="mt-4 flex flex-col items-center">
            <StrokeText
              text="Software That Understands"
              strokeColor="#A78BFA"
              fillColor="var(--color-text)"
              strokeWidth={1.4}
              drawDuration={1.6}
              fillDelay={0.2}
              stagger={0.05}
              ease="power2.out"
              trigger="scroll"
              fillMode="wipe"
              fontSize={100}
              fontWeight={800}
              letterSpacing={-3}
              reverse={false}
            />
            <span className="-mt-2 sm:-mt-3">
              <StrokeText
                text="Your Industry."
                strokeColor="#A78BFA"
                fillColor="var(--color-primary)"
                strokeWidth={1.4}
                drawDuration={1.6}
                fillDelay={0.2}
                stagger={0.05}
                ease="power2.out"
                trigger="scroll"
                fillMode="wipe"
                fontSize={100}
                fontWeight={800}
                letterSpacing={-3}
                reverse={false}
              />
            </span>
          </h2>

          <p
            className="
              mx-auto mt-4 max-w-2xl
              text-base sm:text-lg leading-relaxed
              text-[var(--color-text-secondary)]
            "
          >
            Every business has different workflows. We build technology
            around the way your industry actually operates.
          </p>
        </motion.div>

        {/* Industry grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
          className="
            mt-12 sm:mt-16
            grid gap-4
            sm:grid-cols-2
            lg:grid-cols-3
            xl:grid-cols-4
          "
        >
          {industries.map((industry) => {
            const Icon = industry.icon;

            return (
              <motion.div
                key={industry.title}
                variants={fadeUp}
                whileHover={{
                  y: -5,
                  transition: { duration: 0.2 },
                }}
                className="
                  group
                  rounded-2xl
                  border border-[var(--color-border)]
                  bg-[var(--color-surface)]
                  p-6
                  transition-all duration-300
                  hover:border-[var(--color-primary)]/40
                  hover:shadow-lg
                "
              >
                <div
                  className="
                    flex h-11 w-11
                    items-center justify-center
                    rounded-xl
                    bg-[var(--color-primary)]/10
                    text-[var(--color-primary)]
                    transition-all duration-300
                    group-hover:bg-[var(--color-primary)]
                    group-hover:text-[var(--color-primary-text)]
                  "
                >
                  <Icon size={21} />
                </div>

                <h3
                  className="
                    mt-5
                    text-lg font-semibold
                    text-[var(--color-text)]
                  "
                >
                  {industry.title}
                </h3>

                <p
                  className="
                    mt-2
                    text-sm leading-6
                    text-[var(--color-text-secondary)]
                  "
                >
                  {industry.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="
            mx-auto mt-14
            max-w-2xl
            text-center
          "
        >
          <p className="text-base text-[var(--color-text-muted)]">
            Don't see your industry?
          </p>

          <p className="mt-2 text-lg font-medium text-[var(--color-text)]">
            We build around your business, not a predefined industry template.
          </p>
        </motion.div>
      </div>
    </section >
  );
}

export default Industries;
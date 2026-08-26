import { motion } from "framer-motion";
import StrokeText from "../../@/components/StrokeText";
import {
  Bot,
  BarChart3,
  Cloud,
  Code2,
  Database,
  Gauge,
  Headphones,
  LayoutDashboard,
  Link2,
  Monitor,
  Smartphone,
  Users,
  Package,
  CalendarDays,
} from "lucide-react";

import {
  fadeUp,
  staggerContainer,
} from "../animations/variants";

const services = [
  {
    icon: Code2,
    title: "Custom Web Applications",
    description:
      "Powerful web applications designed around your business processes, teams, customers, and goals.",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description:
      "Custom iOS and Android applications that help your employees and customers stay connected.",
  },
  {
    icon: Monitor,
    title: "Desktop Applications",
    description:
      "Windows desktop applications built for businesses that need specialized workflows and reliable local software.",
  },
  {
    icon: Bot,
    title: "AI Solutions",
    description:
      "Practical AI solutions that automate tasks, analyze information, and help your business make better decisions.",
  },
  {
    icon: Gauge,
    title: "Business Automation",
    description:
      "Automate repetitive processes and reduce manual work so your team can focus on higher-value tasks.",
  },
  {
    icon: Link2,
    title: "API Integrations",
    description:
      "Connect your existing software and systems so information can move between them automatically.",
  },
  {
    icon: LayoutDashboard,
    title: "Internal Dashboards",
    description:
      "Centralized dashboards that give your team real-time visibility into important business operations.",
  },
  {
    icon: Users,
    title: "Customer Portals",
    description:
      "Give your customers a convenient digital space to access information, requests, updates, and services.",
  },
  {
    icon: Users,
    title: "Employee Management",
    description:
      "Manage employees, attendance, tasks, performance, schedules, and internal operations in one system.",
  },
  {
    icon: Package,
    title: "Inventory Systems",
    description:
      "Track products, stock levels, purchases, sales, warehouses, and inventory movement.",
  },
  {
    icon: Database,
    title: "CRM Systems",
    description:
      "Manage leads, customers, communication, sales pipelines, and customer relationships in one place.",
  },
  {
    icon: CalendarDays,
    title: "Scheduling Software",
    description:
      "Simplify appointments, employee schedules, jobs, service calls, and resource management.",
  },
  {
    icon: BarChart3,
    title: "Reporting & Analytics",
    description:
      "Turn your business data into useful reports and insights that support better decisions.",
  },
  {
    icon: Cloud,
    title: "Cloud Solutions",
    description:
      "Secure and scalable cloud-based software that your team can access wherever they work.",
  },
  {
    icon: Headphones,
    title: "Maintenance & Support",
    description:
      "Ongoing maintenance, improvements, monitoring, updates, and technical support after launch.",
  },
];

function Services() {
  return (
    <section
      id="services"
      className="
        relative overflow-hidden
        bg-[var(--color-background)]
        py-16 sm:py-24
      "
    >
      {/* Background decoration */}
      <div
        className="
          pointer-events-none
          absolute right-[-180px] top-1/3
          h-[450px] w-[450px]
          rounded-full
          bg-[var(--color-primary)]
          opacity-[0.04]
          blur-[130px]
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
            Our Services
          </span>

          <h2 className="mt-4 flex flex-col items-center">
            <StrokeText
              text="Everything You Need to"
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
                text="Build Better."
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
            From a single business application to a complete digital
            platform, we build the technology your business needs to operate
            more efficiently.
          </p>
        </motion.div>

        {/* Services */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          className="
            mt-12 sm:mt-16
            grid gap-6
            sm:grid-cols-2
            lg:grid-cols-3
          "
        >
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
                variants={fadeUp}
                whileHover={{
                  y: -6,
                  transition: { duration: 0.2 },
                }}
                className="
                  group relative
                  overflow-hidden
                  rounded-2xl
                  border border-[var(--color-border)]
                  bg-[var(--color-surface)]
                  p-7
                  transition-all duration-300
                  hover:border-[var(--color-primary)]/40
                  hover:shadow-xl
                "
              >
                {/* Number */}
                <span
                  className="
                    absolute right-5 top-5
                    text-xs font-semibold
                    text-[var(--color-text-muted)]
                    opacity-50
                  "
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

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
                    pr-8
                    text-xl font-semibold
                    text-[var(--color-text)]
                  "
                >
                  {service.title}
                </h3>

                <p
                  className="
                    mt-3
                    text-sm leading-7
                    text-[var(--color-text-secondary)]
                  "
                >
                  {service.description}
                </p>

                {/* Hover line */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                  className="
                    absolute bottom-0 left-0 right-0
                    h-0.5
                    origin-left
                    bg-[var(--color-primary)]
                  "
                />
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-16 text-center"
        >
          <p className="text-[var(--color-text-secondary)]">
            Have a different software requirement?
          </p>

          <a
            href="#contact"
            className="
              mt-3 inline-flex
              font-semibold
              text-[var(--color-primary)]
              transition-colors
              hover:text-[var(--color-primary-hover)]
            "
          >
            Tell us what you need →
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default Services;
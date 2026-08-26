import { motion } from "framer-motion";
import StrokeText from "../../@/components/StrokeText";
import {
  CheckCircle2,
  Lightbulb,
  MessageSquareText,
  Rocket,
  Search,
  Wrench,
} from "lucide-react";

import {
  fadeUp,
  staggerContainer,
} from "../animations/variants";

const steps = [
  {
    number: "01",
    icon: MessageSquareText,
    title: "Tell Us About Your Business",
    description:
      "We start by understanding your business, current workflow, challenges, and what you want to improve.",
  },
  {
    number: "02",
    icon: Search,
    title: "Understand & Plan",
    description:
      "We analyze your requirements and create a clear plan for the right software solution.",
  },
  {
    number: "03",
    icon: Lightbulb,
    title: "Design the Solution",
    description:
      "We turn your requirements into an intuitive experience designed around your team and customers.",
  },
  {
    number: "04",
    icon: Wrench,
    title: "Build & Test",
    description:
      "Our team develops, tests, and refines the software while keeping you involved throughout the process.",
  },
  {
    number: "05",
    icon: Rocket,
    title: "Launch & Grow",
    description:
      "Once everything is ready, we launch your solution and continue supporting improvements as your business grows.",
  },
];

function Process() {
  return (
    <section
      id="process"
      className="
        relative overflow-hidden
        bg-[var(--color-surface-secondary)]
        py-16 sm:py-24
      "
    >
      {/* Background decoration */}
      <div
        className="
          pointer-events-none
          absolute left-[-200px] top-1/3
          h-[450px] w-[450px]
          rounded-full
          bg-[var(--color-primary)]
          opacity-[0.035]
          blur-[130px]
        "
      />

      <div
        className="
          pointer-events-none
          absolute right-[-200px] bottom-0
          h-[350px] w-[350px]
          rounded-full
          bg-[var(--color-primary)]
          opacity-[0.03]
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
            Our Process
          </span>

          <h2 className="mt-4 flex flex-col items-center">
            <StrokeText
              text="From Business Problem"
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
                text="to Working Solution."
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
            A simple, transparent process designed to turn your idea or
            business challenge into software that delivers real results.
          </p>
        </motion.div>

        {/* Desktop process */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="
            relative mt-12 sm:mt-16
            hidden
            lg:block
          "
        >
          {/* Connecting line */}
          <div
            className="
              absolute left-[10%] right-[10%] top-[30px]
              h-px
              bg-[var(--color-border)]
            "
          />

          <div className="grid grid-cols-5 gap-6">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.number}
                  variants={fadeUp}
                  className="relative text-center"
                >
                  {/* Number circle */}
                  <motion.div
                    whileHover={{
                      scale: 1.08,
                      transition: { duration: 0.2 },
                    }}
                    className="
                      relative z-10
                      mx-auto
                      flex h-[60px] w-[60px]
                      items-center justify-center
                      rounded-full
                      border-4
                      border-[var(--color-background)]
                      bg-[var(--color-primary)]
                      text-[var(--color-primary-text)]
                      shadow-lg
                    "
                  >
                    <Icon size={22} />
                  </motion.div>

                  {/* Step number */}
                  <p
                    className="
                      mt-5
                      text-xs font-bold
                      tracking-widest
                      text-[var(--color-primary)]
                    "
                  >
                    {step.number}
                  </p>

                  {/* Title */}
                  <h3
                    className="
                      mt-2
                      text-base font-semibold
                      text-[var(--color-text)]
                    "
                  >
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p
                    className="
                      mt-3
                      text-sm leading-6
                      text-[var(--color-text-secondary)]
                    "
                  >
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Mobile / Tablet process */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="
            relative mt-16
            lg:hidden
          "
        >
          {/* Vertical line */}
          <div
            className="
              absolute bottom-10 left-[25px] top-10
              w-px
              bg-[var(--color-border)]
            "
          />

          <div className="space-y-10">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.number}
                  variants={fadeUp}
                  className="relative flex gap-6"
                >
                  {/* Icon */}
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="
                      relative z-10
                      flex h-[52px] w-[52px]
                      shrink-0
                      items-center justify-center
                      rounded-full
                      border-4
                      border-[var(--color-background)]
                      bg-[var(--color-primary)]
                      text-[var(--color-primary-text)]
                      shadow-md
                    "
                  >
                    <Icon size={20} />
                  </motion.div>

                  {/* Content */}
                  <div className="pb-2">
                    <p
                      className="
                        text-xs font-bold
                        tracking-widest
                        text-[var(--color-primary)]
                      "
                    >
                      STEP {step.number}
                    </p>

                    <h3
                      className="
                        mt-2
                        text-lg font-semibold
                        text-[var(--color-text)]
                      "
                    >
                      {step.title}
                    </h3>

                    <p
                      className="
                        mt-2
                        text-sm leading-6
                        text-[var(--color-text-secondary)]
                      "
                    >
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Bottom trust message */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="
            mx-auto mt-20
            flex max-w-2xl
            items-center justify-center
            gap-3
            text-center
          "
        >
          <CheckCircle2
            size={20}
            className="shrink-0 text-[var(--color-primary)]"
          />

          <p className="text-sm text-[var(--color-text-secondary)]">
            Clear communication, transparent progress, and no unnecessary
            technical complexity.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default Process;
import { motion } from "framer-motion";
import StrokeText from "../../@/components/StrokeText";
import {
  ArrowUpRight,
  Check,
  Handshake,
  Lightbulb,
  ShieldCheck,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import ScrollStack, { ScrollStackItem } from "../../@/components/ScrollStack";

import {
  fadeUp,
} from "../animations/variants";

const reasons = [
  {
    icon: Target,
    title: "Business-First Approach",
    description:
      "We focus on your business problems and goals before thinking about technology.",
  },
  {
    icon: Lightbulb,
    title: "Built Around Your Workflow",
    description:
      "Your software adapts to the way your team works instead of forcing your business into a rigid system.",
  },
  {
    icon: TrendingUp,
    title: "Built to Scale",
    description:
      "We create solutions that can grow with your business, customers, and future requirements.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable & Secure",
    description:
      "We build with reliability, security, and maintainability in mind from the beginning.",
  },
  {
    icon: Users,
    title: "Easy for Your Team",
    description:
      "We create intuitive software that your employees can actually use without unnecessary complexity.",
  },
  {
    icon: Handshake,
    title: "Long-Term Partnership",
    description:
      "Our relationship doesn't have to end when the software launches. We can continue improving and supporting it.",
  },
];

const benefits = [
  "Clear communication throughout the project",
  "Custom solutions instead of generic templates",
  "Modern and scalable technology",
  "Responsive and user-friendly interfaces",
  "Ongoing maintenance and support",
];

function WhyChooseUs() {
  return (
    <section
      id="why-devcore"
      className="
        relative
        bg-[var(--color-background)]
        py-16 sm:py-24
      "
    >
      {/* Background decoration */}
      <div
        className="
          pointer-events-none
          absolute left-[-160px] top-1/4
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
            Why DevCore
          </span>

          <h2 className="mt-4 flex flex-col items-center">
            <StrokeText
              text="We Build Software."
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
                text="We Solve Problems."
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
            Your business doesn't need more complicated technology. It needs
            software that makes work easier, faster, and more productive.
          </p>
        </motion.div>

        {/* Main content */}
        <div className="mt-12 sm:mt-16 grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left - visual (pins in place beside the scroll stack) */}
          <div className="relative lg:sticky lg:top-28 self-start z-10 w-full">
            <div
              className="
                relative overflow-hidden
                rounded-3xl
                border border-[var(--color-border)]
                bg-[var(--color-surface)]
                p-8
                shadow-xl
                sm:p-10
              "
            >
              {/* Top label */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-[var(--color-text-muted)]">
                    Your Business
                  </p>

                  <p className="mt-1 text-xl font-bold text-[var(--color-text)]">
                    Your Workflow
                  </p>
                </div>

                <div
                  className="
                    flex h-11 w-11
                    items-center justify-center
                    rounded-xl
                    bg-[var(--color-primary)]/10
                    text-[var(--color-primary)]
                  "
                >
                  <Target size={22} />
                </div>
              </div>

              {/* Workflow */}
              <div className="mt-10 space-y-4">
                {[
                  "Understand your process",
                  "Identify bottlenecks",
                  "Design the right solution",
                  "Build your software",
                  "Improve as you grow",
                ].map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.1,
                    }}
                    className="flex items-center gap-4"
                  >
                    <div
                      className="
                        flex h-9 w-9 shrink-0
                        items-center justify-center
                        rounded-full
                        bg-[var(--color-primary)]
                        text-xs font-bold
                        text-[var(--color-primary-text)]
                      "
                    >
                      {index + 1}
                    </div>

                    <div className="h-px flex-1 bg-[var(--color-border)]" />

                    <span className="text-sm font-medium text-[var(--color-text)]">
                      {item}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* Result */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="
                  mt-10
                  rounded-2xl
                  bg-[var(--color-primary)]
                  p-6
                  text-[var(--color-primary-text)]
                "
              >
                <p className="text-sm opacity-80">The result</p>

                <p className="mt-2 text-2xl font-bold">
                  Software that works the way you work.
                </p>
              </motion.div>

              {/* Decorative circle */}
              <div
                className="
                  pointer-events-none
                  absolute -bottom-20 -right-20
                  h-48 w-48
                  rounded-full
                  border-[20px]
                  border-[var(--color-primary)]
                  opacity-[0.06]
                "
              />
            </div>
          </div>

          {/* Right - reasons, as a page-scroll-driven stack */}
          <div className="relative w-full">
            <ScrollStack
              useWindowScroll
              itemDistance={120}
              itemStackDistance={20}
              stackPosition="112px"
              scaleEndPosition="60px"
              baseScale={0.92}
              itemScale={0.018}
              rotationAmount={0}
              blurAmount={0}
            >
            {reasons.map((reason, index) => {
              const Icon = reason.icon;
              // Vary the accent strength slightly per card so the stack
              // reads with a bit of depth/rhythm rather than looking identical.
              const accentOpacity = 0.9 - (index % 3) * 0.18;

              return (
                <ScrollStackItem
                  key={reason.title}
                  itemClassName="
                    relative overflow-hidden
                    min-h-[200px] p-7 pt-9 sm:p-8 sm:pt-10
                    rounded-2xl
                    border border-[var(--color-border)]
                    bg-[var(--color-surface)]
                    shadow-[0_20px_50px_-15px_rgba(0,0,0,0.45)]
                    ring-1 ring-black/[0.04]
                  "
                >
                  {/* Colored top edge — keeps cards readable against light
                      backgrounds where surface/page colors are close */}
                  <div
                    className="absolute inset-x-0 top-0 h-2 bg-[var(--color-primary)]"
                    style={{ opacity: accentOpacity }}
                  />
                  <div
                    className="
                      flex h-11 w-11
                      items-center justify-center
                      rounded-xl
                      bg-[var(--color-primary)]/10
                      text-[var(--color-primary)]
                    "
                  >
                    <Icon size={22} />
                  </div>

                  <h3
                    className="
                      mt-5
                      text-lg font-semibold
                      text-[var(--color-text)]
                    "
                  >
                    {reason.title}
                  </h3>

                  <p
                    className="
                      mt-2
                      text-sm leading-6
                      text-[var(--color-text-secondary)]
                    "
                  >
                    {reason.description}
                  </p>
                </ScrollStackItem>
              );
            })}
            </ScrollStack>
          </div>
        </div>

        {/* Benefits */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="
            mx-auto mt-20
            max-w-4xl
            rounded-3xl
            border border-[var(--color-border)]
            bg-[var(--color-surface)]
            p-8
            shadow-sm
            sm:p-10
          "
        >
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-semibold text-[var(--color-primary)]">
                THE DEVCORE DIFFERENCE
              </p>

              <h3 className="mt-2 text-2xl font-bold text-[var(--color-text)]">
                Built for your business today.
                <br />
                Ready for tomorrow.
              </h3>
            </div>

            <div className="space-y-3">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-center gap-3">
                  <div
                    className="
                      flex h-5 w-5 shrink-0
                      items-center justify-center
                      rounded-full
                      bg-[var(--color-primary)]/10
                      text-[var(--color-primary)]
                    "
                  >
                    <Check size={13} />
                  </div>

                  <span className="text-sm text-[var(--color-text-secondary)]">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <a
            href="#contact"
            className="
              group mt-8
              inline-flex items-center gap-2
              text-sm font-semibold
              text-[var(--color-primary)]
              transition-colors
              hover:text-[var(--color-primary-hover)]
            "
          >
            Let's discuss your business
            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
import { motion } from "framer-motion";

import {
  ArrowRight,
  Sparkles,
} from "lucide-react";

import Magnet from "../../@/components/Magnet";
import StrokeText from "../../@/components/StrokeText";
import TextLoop from "../../@/components/LogoLoop";

import {
  fadeUp,
  fadeRight,
  staggerContainer,
} from "../animations/variants";

/* ========================================================= */
/* Business Solutions */
/* ========================================================= */

const businessSolutions = [
  { text: "Custom Software" },
  { text: "Web Applications" },
  { text: "Mobile Applications" },
  { text: "AI Solutions" },
  { text: "Business Automation" },
  { text: "Business Dashboards" },
  { text: "API Integrations" },
  { text: "Cloud Solutions" },
  { text: "CRM Systems" },
  { text: "Inventory Systems" },
  { text: "Customer Portals" },
  { text: "Employee Management" },
];

/* ========================================================= */
/* Hero */
/* ========================================================= */

function Hero() {
  return (
    <section
      id="home"
      className="
        relative
        min-h-screen
        overflow-hidden
        bg-[var(--color-background)]
        pt-28 sm:pt-32
        pb-8
      "
    >
      {/* ================================================= */}
      {/* Background Decoration */}
      {/* ================================================= */}

      <div
        className="
          pointer-events-none
          absolute
          inset-0
          overflow-hidden
        "
      >
        <div
          className="
            absolute
            left-1/2
            top-[-20%]
            h-125
            w-125
            -translate-x-1/2
            rounded-full
            bg-[var(--color-primary)]
            opacity-[0.08]
            blur-[120px]
          "
        />

        <div
          className="
            absolute
            -right-40
            top-1/3
            h-[350px]
            w-[350px]
            rounded-full
            bg-[var(--color-primary)]
            opacity-[0.05]
            blur-[100px]
          "
        />

        <div
          className="
            absolute
            -left-40
            bottom-0
            h-[300px]
            w-[300px]
            rounded-full
            bg-[var(--color-primary)]
            opacity-[0.05]
            blur-[100px]
          "
        />
      </div>

      {/* ================================================= */}
      {/* Background Grid */}
      {/* ================================================= */}

      <div
        className="
          pointer-events-none
          absolute
          inset-0
          opacity-[0.025]
          [background-image:linear-gradient(var(--color-text)_1px,transparent_1px),linear-gradient(90deg,var(--color-text)_1px,transparent_1px)]
          [background-size:60px_60px]
        "
      />

      {/* ================================================= */}
      {/* Main Container */}
      {/* ================================================= */}

      <div
        className="
          relative
          mx-auto
          max-w-7xl
          px-6
          pt-4
          pb-4
          lg:pt-6
          lg:pb-6
          lg:px-8
        "
      >
        <div
          className="
            grid
            w-full
            items-center
            gap-10 lg:gap-14
            lg:grid-cols-2
          "
        >
          {/* ================================================= */}
          {/* LEFT SIDE */}
          {/* ================================================= */}

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="max-w-3xl"
          >
            {/* ================================================= */}
            {/* Badge */}
            {/* ================================================= */}

            <motion.div
              variants={fadeUp}
              className="mb-4"
            >
              <div
                className="
                  inline-flex
                  items-center
                  gap-2
                  rounded-full
                  border
                  border-[var(--color-border)]
                  bg-[var(--color-surface)]
                  px-4
                  py-1.5
                  text-xs sm:text-sm
                  font-medium
                  text-[var(--color-text-secondary)]
                  shadow-sm
                "
              >
                <Sparkles
                  size={14}
                  className="
                    text-[var(--color-primary)]
                  "
                />

                Custom Software for Growing Businesses
              </div>
            </motion.div>

            {/* ================================================= */}
            {/* Heading */}
            {/* ================================================= */}

            <motion.h1
              variants={fadeUp}
              className="max-w-4xl text-left"
            >
              <StrokeText
                text="Software Built"
                strokeColor="#A78BFA"
                fillColor="var(--color-text)"
                strokeWidth={1.4}
                drawDuration={1.6}
                fillDelay={0.2}
                stagger={0.05}
                ease="power2.out"
                trigger="mount"
                fillMode="wipe"
                fontSize={100}
                fontWeight={800}
                letterSpacing={-3}
                reverse={false}
              />

              <div className="-mt-2 sm:-mt-3">
                <StrokeText
                  text="Around Your Business."
                  strokeColor="#A78BFA"
                  fillColor="var(--color-primary)"
                  strokeWidth={1.4}
                  drawDuration={1.6}
                  fillDelay={0.2}
                  stagger={0.05}
                  ease="power2.out"
                  trigger="mount"
                  fillMode="wipe"
                  fontSize={100}
                  fontWeight={800}
                  letterSpacing={-3}
                  reverse={false}
                />
              </div>
            </motion.h1>

            {/* ================================================= */}
            {/* Description */}
            {/* ================================================= */}

            <motion.p
              variants={fadeUp}
              className="
                mt-5
                max-w-xl
                text-base
                leading-relaxed
                text-[var(--color-text-secondary)]
                sm:text-lg
              "
            >
              We build custom software, AI solutions, and business automation
              that help you save time, reduce costs, eliminate repetitive work,
              and scale your operations.
            </motion.p>

            {/* ================================================= */}
            {/* Buttons */}
            {/* ================================================= */}

            <motion.div
              variants={fadeUp}
              className="
                mt-7
                flex
                flex-wrap
                items-center
                gap-4
              "
            >
              {/* Magnet Wrapped CTA Button */}
              {/* Magnet Wrapped CTA Button */}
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
                  <span>Get a Free Consultation</span>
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

              <a
                href="#services"
                className="
                  inline-flex
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-[var(--color-border)]
                  bg-[var(--color-surface)]
                  px-7
                  py-3.5
                  text-sm
                  font-semibold
                  text-[var(--color-text)]
                  transition-all
                  duration-300
                  hover:-translate-y-0.5
                  hover:border-[var(--color-primary)]
                  hover:text-[var(--color-primary)]
                "
              >
                Explore Our Services
              </a>
            </motion.div>

          </motion.div>

          {/* ================================================= */}
          {/* RIGHT SIDE */}
          {/* ================================================= */}

          <motion.div
            variants={fadeRight}
            initial="hidden"
            animate="visible"
            className="
              relative
              hidden
              lg:block
            "
          >
            <div
              className="
                relative
                mx-auto
                aspect-square
                max-w-[560px]
              "
            >
              {/* ================================================= */}
              {/* Glow */}
              {/* ================================================= */}

              <motion.div
                animate={{
                  scale: [
                    1,
                    1.05,
                    1,
                  ],
                  opacity: [
                    0.12,
                    0.2,
                    0.12,
                  ],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="
                  absolute
                  inset-10
                  rounded-full
                  bg-[var(--color-primary)]
                  blur-[80px]
                "
              />

              {/* ================================================= */}
              {/* Dashboard */}
              {/* ================================================= */}

              <motion.div
                animate={{
                  y: [
                    0,
                    -10,
                    0,
                  ],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="
                  absolute
                  left-[8%]
                  top-[10%]
                  w-[84%]
                  rounded-3xl
                  border
                  border-[var(--color-border)]
                  bg-[var(--color-surface)]
                  p-6
                  shadow-2xl
                "
              >
                {/* Browser header */}

                <div
                  className="
                    flex
                    items-center
                    justify-between
                    border-b
                    border-[var(--color-border)]
                    pb-4
                  "
                >
                  <div className="flex gap-1.5">
                    <span
                      className="
                        h-2.5
                        w-2.5
                        rounded-full
                        bg-[var(--color-text-muted)]
                        opacity-40
                      "
                    />

                    <span
                      className="
                        h-2.5
                        w-2.5
                        rounded-full
                        bg-[var(--color-text-muted)]
                        opacity-40
                      "
                    />

                    <span
                      className="
                        h-2.5
                        w-2.5
                        rounded-full
                        bg-[var(--color-text-muted)]
                        opacity-40
                      "
                    />
                  </div>

                  <span
                    className="
                      text-xs
                      text-[var(--color-text-muted)]
                    "
                  >
                    Business Dashboard
                  </span>
                </div>

                {/* Stats */}

                <div
                  className="
                    mt-6
                    grid
                    grid-cols-3
                    gap-3
                  "
                >
                  {[
                    [
                      "Revenue",
                      "$48.2K",
                    ],
                    [
                      "Projects",
                      "124",
                    ],
                    [
                      "Growth",
                      "+24%",
                    ],
                  ].map(
                    ([label, value]) => (
                      <div
                        key={label}
                        className="
                          rounded-xl
                          bg-[var(--color-surface-secondary)]
                          p-4
                        "
                      >
                        <p
                          className="
                            text-xs
                            text-[var(--color-text-muted)]
                          "
                        >
                          {label}
                        </p>

                        <p
                          className="
                            mt-2
                            text-lg
                            font-bold
                            text-[var(--color-text)]
                          "
                        >
                          {value}
                        </p>
                      </div>
                    )
                  )}
                </div>

                {/* Chart */}

                <div
                  className="
                    mt-4
                    rounded-xl
                    bg-[var(--color-surface-secondary)]
                    p-5
                  "
                >
                  <div
                    className="
                      mb-5
                      flex
                      items-center
                      justify-between
                    "
                  >
                    <div>
                      <p
                        className="
                          text-xs
                          text-[var(--color-text-muted)]
                        "
                      >
                        Business Performance
                      </p>

                      <p
                        className="
                          mt-1
                          text-xl
                          font-bold
                          text-[var(--color-text)]
                        "
                      >
                        Growing Strong
                      </p>
                    </div>

                    <span
                      className="
                        rounded-full
                        bg-[var(--color-primary)]/10
                        px-3
                        py-1
                        text-xs
                        font-semibold
                        text-[var(--color-primary)]
                      "
                    >
                      +18.4%
                    </span>
                  </div>

                  <div
                    className="
                      flex
                      h-28
                      items-end
                      gap-2
                    "
                  >
                    {[
                      35,
                      48,
                      42,
                      65,
                      55,
                      75,
                      68,
                      88,
                      82,
                      100,
                    ].map(
                      (
                        height,
                        index
                      ) => (
                        <motion.div
                          key={index}
                          initial={{
                            height: 0,
                          }}
                          animate={{
                            height: `${height}%`,
                          }}
                          transition={{
                            duration: 0.8,
                            delay:
                              0.7 +
                              index *
                              0.08,
                            ease: "easeOut",
                          }}
                          className="
                            flex-1
                            rounded-t-md
                            bg-[var(--color-primary)]
                            opacity-80
                          "
                        />
                      )
                    )}
                  </div>
                </div>
              </motion.div>

              {/* ================================================= */}
              {/* Floating Card - Time Saved */}
              {/* ================================================= */}

              <motion.div
                animate={{
                  y: [
                    0,
                    -12,
                    0,
                  ],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="
                  absolute
                  right-0
                  top-[18%]
                  rounded-2xl
                  border
                  border-[var(--color-border)]
                  bg-[var(--color-surface)]
                  px-5
                  py-4
                  shadow-xl
                "
              >
                <p
                  className="
                    text-xs
                    text-[var(--color-text-muted)]
                  "
                >
                  Time Saved
                </p>

                <p
                  className="
                    mt-1
                    text-2xl
                    font-bold
                    text-[var(--color-primary)]
                  "
                >
                  32 hrs
                </p>

                <p
                  className="
                    mt-1
                    text-xs
                    text-[var(--color-text-muted)]
                  "
                >
                  every week
                </p>
              </motion.div>

              {/* ================================================= */}
              {/* Floating Card - Productivity */}
              {/* ================================================= */}

              <motion.div
                animate={{
                  y: [
                    0,
                    10,
                    0,
                  ],
                }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="
                  absolute
                  bottom-[13%]
                  left-0
                  rounded-2xl
                  border
                  border-[var(--color-border)]
                  bg-[var(--color-surface)]
                  px-5
                  py-4
                  shadow-xl
                "
              >
                <p
                  className="
                    text-xs
                    text-[var(--color-text-muted)]
                  "
                >
                  Productivity
                </p>

                <p
                  className="
                    mt-1
                    text-2xl
                    font-bold
                    text-[var(--color-text)]
                  "
                >
                  +42%
                </p>

                <div
                  className="
                    mt-2
                    h-1.5
                    w-24
                    overflow-hidden
                    rounded-full
                    bg-[var(--color-surface-secondary)]
                  "
                >
                  <motion.div
                    initial={{
                      width: 0,
                    }}
                    animate={{
                      width: "78%",
                    }}
                    transition={{
                      duration: 1.2,
                      delay: 1,
                    }}
                    className="
                      h-full
                      rounded-full
                      bg-[var(--color-primary)]
                    "
                  />
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="relative mt-6 sm:mt-8 w-full"
      >
        {/* Section Label */}
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <p
            className="
        mb-5
        text-xs
        font-semibold
        uppercase
        tracking-[0.2em]
        text-[var(--color-text-muted)]
      "
          >
            What We Build
          </p>
        </div>

        {/* Full Width Loop */}
        <div
          className="
      relative
      w-full
      overflow-hidden
      border-y
      border-[var(--color-border)]
      py-5
    "
        >
          <TextLoop
            items={businessSolutions}
            speed={55}
            direction="left"
            width="100%"
            fontSize={16}
            gap={52}
            pauseOnHover
            fadeOut
            fadeOutColor="var(--color-background)"
            ariaLabel="DevCore business solutions"
          />
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;
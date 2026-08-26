import { motion } from "framer-motion";
import StrokeText from "../../@/components/StrokeText";
import {
  ArrowRight,
  Mail,
  MessageSquare,
  Phone,
} from "lucide-react";

import {
  fadeLeft,
  fadeRight,
  fadeUp,
} from "../animations/variants";

function Contact() {
  return (
    <section
      id="contact"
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
          absolute left-1/2 top-1/2
          h-[600px] w-[600px]
          -translate-x-1/2 -translate-y-1/2
          rounded-full
          bg-[var(--color-primary)]
          opacity-[0.035]
          blur-[150px]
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
            Let's Work Together
          </span>

          <h2 className="mt-4 flex flex-col items-center">
            <StrokeText
              text="Have a Business Problem?"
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
                text="Let's Solve It."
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
            Tell us what you're trying to improve, automate, or build.
            You don't need to know the technology. We'll help you find
            the right solution.
          </p>
        </motion.div>

        {/* Main Contact Area */}
        <div
          className="
            mt-12 sm:mt-16
            grid
            gap-8
            lg:grid-cols-[0.85fr_1.15fr]
          "
        >
          {/* Left Information */}
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="
              rounded-3xl
              border border-[var(--color-border)]
              bg-[var(--color-surface)]
              p-8
              sm:p-10
            "
          >
            <p
              className="
                text-sm font-semibold
                uppercase tracking-wider
                text-[var(--color-primary)]
              "
            >
              Start a Conversation
            </p>

            <h3
              className="
                mt-4
                text-2xl font-bold
                text-[var(--color-text)]
              "
            >
              Let's understand your business first.
            </h3>

            <p
              className="
                mt-4
                text-sm leading-7
                text-[var(--color-text-secondary)]
              "
            >
              Whether you need to replace spreadsheets, automate
              repetitive tasks, connect multiple systems, or build
              something completely new, we'd like to hear about it.
            </p>

            {/* Contact information */}
            <div className="mt-10 space-y-5">
              <div className="flex items-start gap-4">
                <div
                  className="
                    flex h-10 w-10
                    shrink-0
                    items-center justify-center
                    rounded-xl
                    bg-[var(--color-primary)]/10
                    text-[var(--color-primary)]
                  "
                >
                  <Mail size={19} />
                </div>

                <div>
                  <p className="text-xs text-[var(--color-text-muted)]">
                    Email
                  </p>

                  <a
                    href="mailto:hello@devcore.com"
                    className="
                      mt-1 block
                      text-sm font-medium
                      text-[var(--color-text)]
                      hover:text-[var(--color-primary)]
                    "
                  >
                    hello@devcore.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div
                  className="
                    flex h-10 w-10
                    shrink-0
                    items-center justify-center
                    rounded-xl
                    bg-[var(--color-primary)]/10
                    text-[var(--color-primary)]
                  "
                >
                  <Phone size={19} />
                </div>

                <div>
                  <p className="text-xs text-[var(--color-text-muted)]">
                    Phone
                  </p>

                  <a
                    href="tel:+10000000000"
                    className="
                      mt-1 block
                      text-sm font-medium
                      text-[var(--color-text)]
                      hover:text-[var(--color-primary)]
                    "
                  >
                    +1 (000) 000-0000
                  </a>
                </div>
              </div>
            </div>

            {/* Message */}
            <div
              className="
                mt-10
                rounded-2xl
                bg-[var(--color-primary)]
                p-6
                text-[var(--color-primary-text)]
              "
            >
              <MessageSquare size={22} />

              <p className="mt-4 text-sm leading-6 opacity-90">
                Not sure exactly what you need?
              </p>

              <p className="mt-1 text-lg font-semibold">
                That's okay. Start with the problem.
              </p>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="
              rounded-3xl
              border border-[var(--color-border)]
              bg-[var(--color-surface)]
              p-8
              shadow-sm
              sm:p-10
            "
          >
            <form className="space-y-6">
              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="
                    mb-2 block
                    text-sm font-medium
                    text-[var(--color-text)]
                  "
                >
                  Your Name
                </label>

                <input
                  id="name"
                  type="text"
                  placeholder="John Smith"
                  className="
                    w-full
                    rounded-xl
                    border border-[var(--color-border)]
                    bg-[var(--color-background)]
                    px-4 py-3
                    text-sm
                    text-[var(--color-text)]
                    outline-none
                    placeholder:text-[var(--color-text-muted)]
                    transition-all duration-200
                    focus:border-[var(--color-primary)]
                    focus:ring-2
                    focus:ring-[var(--color-primary)]/10
                  "
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="
                    mb-2 block
                    text-sm font-medium
                    text-[var(--color-text)]
                  "
                >
                  Business Email
                </label>

                <input
                  id="email"
                  type="email"
                  placeholder="john@company.com"
                  className="
                    w-full
                    rounded-xl
                    border border-[var(--color-border)]
                    bg-[var(--color-background)]
                    px-4 py-3
                    text-sm
                    text-[var(--color-text)]
                    outline-none
                    placeholder:text-[var(--color-text-muted)]
                    transition-all duration-200
                    focus:border-[var(--color-primary)]
                    focus:ring-2
                    focus:ring-[var(--color-primary)]/10
                  "
                />
              </div>

              {/* Company */}
              <div>
                <label
                  htmlFor="company"
                  className="
                    mb-2 block
                    text-sm font-medium
                    text-[var(--color-text)]
                  "
                >
                  Company Name
                </label>

                <input
                  id="company"
                  type="text"
                  placeholder="Your Company"
                  className="
                    w-full
                    rounded-xl
                    border border-[var(--color-border)]
                    bg-[var(--color-background)]
                    px-4 py-3
                    text-sm
                    text-[var(--color-text)]
                    outline-none
                    placeholder:text-[var(--color-text-muted)]
                    transition-all duration-200
                    focus:border-[var(--color-primary)]
                    focus:ring-2
                    focus:ring-[var(--color-primary)]/10
                  "
                />
              </div>

              {/* Project Type */}
              <div>
                <label
                  htmlFor="project"
                  className="
                    mb-2 block
                    text-sm font-medium
                    text-[var(--color-text)]
                  "
                >
                  What do you need help with?
                </label>

                <select
                  id="project"
                  defaultValue=""
                  className="
                    w-full
                    rounded-xl
                    border border-[var(--color-border)]
                    bg-[var(--color-background)]
                    px-4 py-3
                    text-sm
                    text-[var(--color-text)]
                    outline-none
                    transition-all duration-200
                    focus:border-[var(--color-primary)]
                    focus:ring-2
                    focus:ring-[var(--color-primary)]/10
                  "
                >
                  <option value="" disabled>
                    Select an option
                  </option>

                  <option value="web">
                    Custom Web Application
                  </option>

                  <option value="mobile">
                    Mobile Application
                  </option>

                  <option value="desktop">
                    Desktop Application
                  </option>

                  <option value="ai">
                    AI Solution
                  </option>

                  <option value="automation">
                    Business Automation
                  </option>

                  <option value="integration">
                    API / Software Integration
                  </option>

                  <option value="dashboard">
                    Dashboard / Internal System
                  </option>

                  <option value="other">
                    Something Else
                  </option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="
                    mb-2 block
                    text-sm font-medium
                    text-[var(--color-text)]
                  "
                >
                  Tell us about your project
                </label>

                <textarea
                  id="message"
                  rows={5}
                  placeholder="Tell us about your business, the problem you're trying to solve, or the software you need..."
                  className="
                    w-full
                    resize-none
                    rounded-xl
                    border border-[var(--color-border)]
                    bg-[var(--color-background)]
                    px-4 py-3
                    text-sm
                    leading-6
                    text-[var(--color-text)]
                    outline-none
                    placeholder:text-[var(--color-text-muted)]
                    transition-all duration-200
                    focus:border-[var(--color-primary)]
                    focus:ring-2
                    focus:ring-[var(--color-primary)]/10
                  "
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="
                  group
                  cursor-target
                  flex w-full
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  bg-[var(--color-primary)]
                  px-6 py-3.5
                  text-sm font-semibold
                  text-[var(--color-primary-text)]
                  transition-all duration-300
                  hover:-translate-y-0.5
                  hover:bg-[var(--color-primary-hover)]
                  hover:shadow-lg
                "
              >
                Send Project Inquiry

                <ArrowRight
                  size={17}
                  className="
                    transition-transform duration-300
                    group-hover:translate-x-1
                  "
                />
              </button>

              <p
                className="
                  text-center
                  text-xs
                  text-[var(--color-text-muted)]
                "
              >
                We'll review your message and get back to you.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
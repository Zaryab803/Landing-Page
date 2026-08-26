import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import { fadeUp, staggerContainer } from "../animations/variants";
import StrokeText from "../../@/components/StrokeText";
const faqs = [
  {
    question: "What kind of software does DevCore build?",
    answer:
      "We build custom software based on your business needs, including web applications, mobile apps, desktop applications, dashboards, CRM systems, inventory systems, employee management systems, scheduling platforms, customer portals, and AI-powered solutions.",
  },
  {
    question: "Why should I build custom software instead of using existing software?",
    answer:
      "Off-the-shelf software is designed for a broad audience. Custom software is designed around your specific workflow. If existing tools require workarounds, spreadsheets, or repetitive manual tasks, a custom solution can help your team work more efficiently.",
  },
  {
    question: "How do I know if custom software is right for my business?",
    answer:
      "If your team spends significant time on repetitive tasks, manages information across multiple systems, relies heavily on spreadsheets, or struggles with software that does not match your workflow, custom software may be a good fit.",
  },
  {
    question: "How long does it take to build a software solution?",
    answer:
      "The timeline depends on the complexity and scope of the project. After understanding your requirements, we can provide a clearer development plan and estimated timeline.",
  },
  {
    question: "How much does custom software development cost?",
    answer:
      "There is no single price because every business has different requirements. We first understand your goals, workflow, and required features before providing a project estimate.",
  },
  {
    question: "Can you integrate our existing software?",
    answer:
      "Yes. We can connect your existing systems through APIs and integrations where supported. The goal is to reduce duplicate data entry and make your business tools work together.",
  },
  {
    question: "Can you add AI to our existing business processes?",
    answer:
      "Yes. AI can be integrated into existing workflows where it provides real business value, such as document processing, data analysis, predictions, recommendations, automation, or intelligent customer support.",
  },
  {
    question: "Do you provide support after the software is launched?",
    answer:
      "Yes. We can provide ongoing maintenance, bug fixes, improvements, monitoring, updates, and additional features as your business evolves.",
  },
  {
    question: "Do we need to know anything about programming?",
    answer:
      "No. You do not need to understand programming. Our job is to understand your business and translate your requirements into a practical software solution.",
  },
];

function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <section
      id="faq"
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
          absolute left-[-180px] top-1/4
          h-[400px] w-[400px]
          rounded-full
          bg-[var(--color-primary)]
          opacity-[0.035]
          blur-[130px]
        "
      />

      <div
        className="
          pointer-events-none
          absolute bottom-[-180px] right-[-180px]
          h-[400px] w-[400px]
          rounded-full
          bg-[var(--color-primary)]
          opacity-[0.035]
          blur-[130px]
        "
      />

      <div className="relative mx-auto max-w-5xl px-6 lg:px-8">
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
              inline-flex items-center gap-2
              rounded-full
              border border-[var(--color-border)]
              bg-[var(--color-surface)]
              px-4 py-1.5
              text-xs sm:text-sm font-semibold
              text-[var(--color-primary)]
              shadow-sm
            "
          >
            <HelpCircle size={15} />

            FAQ
          </span>

          <h2 className="mt-4 flex flex-col items-center">
            <StrokeText
              text="Questions?"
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
                text="We've Got Answers."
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
            Here are some common questions businesses ask before starting
            a custom software project with DevCore.
          </p>
        </motion.div>

        {/* FAQ List */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-12 sm:mt-16 space-y-4"
        >
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <motion.div
                key={faq.question}
                variants={fadeUp}
                className="
                  overflow-hidden
                  rounded-2xl
                  border border-[var(--color-border)]
                  bg-[var(--color-surface)]
                "
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  className="
                  cursor-target
                    flex w-full
                    items-center justify-between
                    gap-6
                    px-6 py-5
                    text-left
                    transition-colors duration-200
                    hover:bg-[var(--color-surface-secondary)]
                    sm:px-7 sm:py-6
                  "
                >
                  <div className="flex items-center gap-4">
                    <span
                      className="
                        hidden
                        text-xs font-bold
                        text-[var(--color-primary)]
                        sm:block
                      "
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span
                      className="
                        text-base font-semibold
                        text-[var(--color-text)]
                        sm:text-lg
                      "
                    >
                      {faq.question}
                    </span>
                  </div>

                  <motion.div
                    animate={{
                      rotate: isOpen ? 180 : 0,
                    }}
                    transition={{
                      duration: 0.2,
                    }}
                    className="
                      flex h-8 w-8
                      shrink-0
                      items-center justify-center
                      rounded-full
                      bg-[var(--color-primary)]/10
                      text-[var(--color-primary)]
                    "
                  >
                    <ChevronDown size={18} />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{
                        height: 0,
                        opacity: 0,
                      }}
                      animate={{
                        height: "auto",
                        opacity: 1,
                      }}
                      exit={{
                        height: 0,
                        opacity: 0,
                      }}
                      transition={{
                        duration: 0.25,
                        ease: "easeInOut",
                      }}
                    >
                      <div
                        className="
                          border-t
                          border-[var(--color-border)]
                          px-6 pb-6 pt-5
                          sm:px-7 sm:pb-7
                        "
                      >
                        <p
                          className="
                            max-w-3xl
                            text-sm leading-7
                            text-[var(--color-text-secondary)]
                            sm:text-base
                          "
                        >
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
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
            mt-14
            text-center
          "
        >
          

        
        </motion.div>
      </div>
    </section>
  );
}

export default FAQ;
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiPlus, FiMinus } from "react-icons/fi";
import styles from "./FAQ.module.css";

const faqData = [
  {
    question: "What is Reiki healing and how does it work?",
    answer: "Reiki is a Japanese technique for stress reduction and relaxation that also promotes healing. It is administered by 'laying on hands' and is based on the idea that an unseen 'life force energy' flows through us. It helps restore physical, mental, and emotional balance."
  },
  {
    question: "How long is a typical Tarot reading session?",
    answer: "A standard Tarot reading session lasts about 45 to 60 minutes. During this time, we will explore your specific questions and lay out the cards to gain insight into your life's path, relationships, and current situations."
  },
  {
    question: "Do I need to prepare anything before a session?",
    answer: "No special preparation is required! Just come with an open mind and a comfortable, relaxed attitude. For Tarot sessions, it helps to have a few questions or areas of focus in mind beforehand so we can dive deep right away."
  },
  {
    question: "Is Spiritual Mentorship right for me?",
    answer: "Spiritual Mentorship is perfect if you feel stuck, are going through a major life transition, or simply want to deepen your connection to your higher self. It is a personalized journey tailored to your unique spiritual needs and awakening."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className={styles.section}>


      <div className={styles.contentWrapper}>
        <div className={styles.gridContainer}>
          <div className={styles.header}>
            <h2 className={`${styles.subtitle} font-serif`}>Common Questions</h2>
            <h3 className={`${styles.title} font-serif`}>Frequently Asked Questions</h3>
          </div>

          <div className={styles.faqList}>
          {faqData.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div 
                key={index} 
                className={styles.faqItem}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className={styles.faqButton}
                  aria-expanded={isOpen}
                >
                  <span className={`${styles.faqQuestion} font-serif`}>{faq.question}</span>
                  <div className={styles.faqIcon}>
                    {isOpen ? <FiMinus size={24} /> : <FiPlus size={24} />}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className={`${styles.faqAnswerWrapper} font-serif`}>
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

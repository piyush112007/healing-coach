"use client";

import { motion } from "framer-motion";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import styles from "./Contact.module.css";

export default function Contact() {
  return (
    <section className={styles.section} id="contact">


      <div className={styles.contentWrapper}>
        <div className={styles.gridContainer}>
          
          {/* Left - Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className={styles.header}>
              <h2 className={`${styles.subtitle} font-serif`}>Get in Touch</h2>
              <h3 className={`${styles.title} font-serif`}>Begin Your Healing Journey</h3>
              <p className={styles.desc}>
                Whether you have a question about our services, want to book a session, or just want to say hello, we are here to support you.
              </p>
            </div>

            <div className={styles.infoList}>
              <div className={styles.infoItem}>
                <div className={styles.iconWrapper}>
                  <FiMapPin size={24} />
                </div>
                <div className={styles.infoText}>
                  <span className={`${styles.infoLabel} font-serif`}>Location</span>
                  <span className={styles.infoValue}>123 Serenity Lane, Spiritual City, CA</span>
                </div>
              </div>
              
              <div className={styles.infoItem}>
                <div className={styles.iconWrapper}>
                  <FiMail size={24} />
                </div>
                <div className={styles.infoText}>
                  <span className={`${styles.infoLabel} font-serif`}>Email</span>
                  <span className={styles.infoValue}>hello@healingcoach.com</span>
                </div>
              </div>

              <div className={styles.infoItem}>
                <div className={styles.iconWrapper}>
                  <FiPhone size={24} />
                </div>
                <div className={styles.infoText}>
                  <span className={`${styles.infoLabel} font-serif`}>Phone</span>
                  <span className={styles.infoValue}>+1 (555) 123-4567</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right - Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={styles.formContainer}
          >
            <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
              <div className={styles.inputGroup}>
                <label htmlFor="name" className={styles.label}>Name</label>
                <input type="text" id="name" placeholder="Your name" className={styles.input} />
              </div>
              
              <div className={styles.inputGroup}>
                <label htmlFor="email" className={styles.label}>Email</label>
                <input type="email" id="email" placeholder="Your email address" className={styles.input} />
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="message" className={styles.label}>Message</label>
                <textarea id="message" placeholder="How can we help you?" className={styles.textarea}></textarea>
              </div>

              <button type="submit" className={styles.submitBtn}>
                Send Message
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

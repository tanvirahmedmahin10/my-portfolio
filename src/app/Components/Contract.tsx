"use client";

import { Mail, ArrowUpRight, Phone } from "lucide-react";
import { motion } from "motion/react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { Reveal, StaggerGrid, StaggerItem } from "./MotionPrimitives";

const Contact = () => {
  return (
    <section
      id="contact"
      className="bg-[#090b0e] px-4 py-16 text-white sm:px-7 sm:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="mb-2 text-xs font-bold uppercase tracking-widest text-orange-500 sm:text-sm">
            Get In Touch
          </p>

          <h2 className="mb-3 text-2xl font-bold sm:text-3xl md:text-4xl">
            Let&apos;s Connect
          </h2>

          <p className="mb-10 max-w-2xl text-sm leading-7 text-gray-400">
            Have an opportunity, a project idea, or just want to connect? Feel
            free to reach out. I&apos;m always open to learning and
            collaborating.
          </p>
        </Reveal>

        <StaggerGrid
          staggerDelay={0.08}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          <StaggerItem>
            <motion.a
              href="mailto:tanvirahmedmahinsarker@gmail.com"
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 340, damping: 24 }}
              className="group flex items-center gap-4 rounded-xl border border-gray-800 bg-[#11151b] p-5 transition-colors duration-300 hover:border-orange-500/50 hover:shadow-[0_10px_30px_-12px_rgba(255,138,0,0.16)]"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-orange-500/10 text-orange-500 transition-transform duration-300 group-hover:scale-110">
                <Mail size={22} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="mb-1 text-sm text-gray-400">Email</p>
                <p className="truncate text-sm font-medium">
                  tanvirahmedmahinsarker@gmail.com
                </p>
              </div>

              <ArrowUpRight
                size={18}
                className="shrink-0 text-gray-500 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-orange-500"
              />
            </motion.a>
          </StaggerItem>

          <StaggerItem>
            <motion.a
              href="https://github.com/tanvirahmedmahin10"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 340, damping: 24 }}
              className="group flex items-center gap-4 rounded-xl border border-gray-800 bg-[#11151b] p-5 transition-colors duration-300 hover:border-orange-500/50 hover:shadow-[0_10px_30px_-12px_rgba(255,138,0,0.16)]"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-orange-500/10 text-orange-500 transition-transform duration-300 group-hover:scale-110">
                <FaGithub size={22} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="mb-1 text-sm text-gray-400">GitHub</p>
                <p className="text-sm font-medium">Explore my projects</p>
              </div>

              <ArrowUpRight
                size={18}
                className="shrink-0 text-gray-500 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-orange-500"
              />
            </motion.a>
          </StaggerItem>

          <StaggerItem>
            <motion.a
              href="https://www.linkedin.com/in/tanvir-ahmed-mahin-720255289/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 340, damping: 24 }}
              className="group flex items-center gap-4 rounded-xl border border-gray-800 bg-[#11151b] p-5 transition-colors duration-300 hover:border-orange-500/50 hover:shadow-[0_10px_30px_-12px_rgba(255,138,0,0.16)]"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-orange-500/10 text-orange-500 transition-transform duration-300 group-hover:scale-110">
                <FaLinkedinIn size={22} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="mb-1 text-sm text-gray-400">LinkedIn</p>
                <p className="text-sm font-medium">Connect professionally</p>
              </div>

              <ArrowUpRight
                size={18}
                className="shrink-0 text-gray-500 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-orange-500"
              />
            </motion.a>
          </StaggerItem>

          <StaggerItem>
            <motion.a
              href="tel:+8801996091143"
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 340, damping: 24 }}
              className="group flex items-center gap-4 rounded-xl border border-gray-800 bg-[#11151b] p-5 transition-colors duration-300 hover:border-orange-500/50 hover:shadow-[0_10px_30px_-12px_rgba(255,138,0,0.16)]"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-orange-500/10 text-orange-500 transition-transform duration-300 group-hover:scale-110">
                <Phone size={22} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="mb-1 text-sm text-gray-400">Phone</p>
                <p className="text-sm font-medium">+880 1996091143</p>
              </div>

              <ArrowUpRight
                size={18}
                className="shrink-0 text-gray-500 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-orange-500"
              />
            </motion.a>
          </StaggerItem>
        </StaggerGrid>

        <Reveal delay={0.18}>
          <div className="mt-8 rounded-xl border border-gray-800 bg-[#11151b] p-5 transition-colors duration-300 hover:border-orange-500/30 sm:flex sm:items-center sm:justify-between">
            <div>
              <h3 className="mb-1 font-semibold">Open to opportunities</h3>
              <p className="text-sm text-gray-400">
                Interested in web development roles and collaborative projects.
              </p>
            </div>

            <span className="mt-4 inline-flex items-center gap-2 text-sm text-orange-500 sm:mt-0">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-orange-500" />
              </span>
              Available to connect
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;

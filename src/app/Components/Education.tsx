"use client";

import { GraduationCap } from "lucide-react";
import { motion } from "motion/react";
import { Reveal } from "./MotionPrimitives";

const education = [
  {
    degree: "Bachelor of Science in Computer Science and Engineering",
    period: "2022–2026",
    institution: "Mymensingh Engineering College, Bangladesh",
    status: "Final result pending",
  },
];

const Education = () => {
  return (
    <section
      id="education"
      className="bg-[#090b0e] px-4 py-16 text-white sm:px-7 sm:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="mb-2 text-xs font-bold uppercase tracking-widest text-orange-500 sm:text-sm">
            My Education
          </p>

          <h2 className="mb-3 text-2xl font-bold sm:text-3xl md:text-4xl">
            Academic Background
          </h2>

          <p className="mb-10 max-w-2xl text-sm leading-7 text-gray-400">
            My academic journey in computer science and engineering, where I
            built the foundation for my development skills.
          </p>
        </Reveal>

        <div className="space-y-5">
          {education.map((item, index) => (
            <Reveal key={item.degree} delay={0.1 + index * 0.08}>
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className="group rounded-xl border border-gray-800 bg-[#11151b] p-5 transition-colors duration-300 hover:border-orange-500/50 hover:shadow-[0_10px_30px_-12px_rgba(255,138,0,0.16)] sm:p-6"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-orange-500/10 text-orange-500 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                    <GraduationCap size={23} />
                  </div>

                  <div className="min-w-0">
                    <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-2">
                      <h3 className="text-base font-semibold transition-colors duration-200 group-hover:text-orange-400 sm:text-lg">
                        {item.degree}
                      </h3>

                      <span className="rounded-md bg-orange-500/10 px-2.5 py-1 text-xs text-orange-400">
                        {item.period}
                      </span>
                    </div>

                    <p className="text-sm leading-6 text-gray-400">
                      {item.institution}
                    </p>

                    <p className="mt-2 text-xs font-medium uppercase tracking-wider text-gray-500">
                      {item.status}
                    </p>
                  </div>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;

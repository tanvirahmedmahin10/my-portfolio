"use client";

import { Code2, Palette, Database, GitBranch } from "lucide-react";
import { motion } from "motion/react";
import { Reveal, StaggerGrid, StaggerItem } from "./MotionPrimitives";

const skills = [
  {
    title: "Frontend Development",
    description: "Building responsive and interactive user interfaces.",
    icon: Code2,
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
    ],
  },
  {
    title: "UI & Styling",
    description: "Creating clean layouts and mobile-friendly designs.",
    icon: Palette,
    technologies: ["Tailwind CSS", "Responsive Design", "DaisyUI"],
  },
  {
    title: "Backend & APIs",
    description: "Exploring server-side development and data integration.",
    icon: Database,
    technologies: ["REST APIs", "Authentication", "MongoDB"],
  },
  {
    title: "Tools & Workflow",
    description: "Managing code and deploying web projects.",
    icon: GitBranch,
    technologies: ["Git", "GitHub", "VS Code", "Vercel"],
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="bg-[#090b0e] px-4 py-16 text-white sm:px-7 sm:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="mb-2 text-xs font-bold uppercase tracking-widest text-orange-500 sm:text-sm">
            My Skills
          </p>

          <h2 className="mb-3 text-2xl font-bold sm:text-3xl md:text-4xl">
            Technologies I Work With
          </h2>

          <p className="mb-10 max-w-2xl text-sm leading-7 text-gray-400">
            Tools and technologies I use to build responsive, modern web
            applications and continue growing as a developer.
          </p>
        </Reveal>

        <StaggerGrid
          staggerDelay={0.09}
          className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4"
        >
          {skills.map((skill) => {
            const Icon = skill.icon;

            return (
              <StaggerItem key={skill.title} className="flex">
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                  className="group flex w-full flex-col rounded-xl border border-gray-800 bg-[#11151b] p-5 transition-colors duration-300 hover:border-orange-500/50 hover:shadow-[0_10px_30px_-12px_rgba(255,138,0,0.16)]"
                >
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg bg-orange-500/10 text-orange-500 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <Icon size={23} />
                  </div>

                  <h3 className="mb-2 text-lg font-semibold transition-colors duration-200 group-hover:text-orange-400">
                    {skill.title}
                  </h3>

                  <p className="mb-5 text-sm leading-6 text-gray-400">
                    {skill.description}
                  </p>

                  <div className="mt-auto flex flex-wrap gap-2">
                    {skill.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md bg-gray-800/80 px-2 py-1 text-xs text-gray-300 transition-colors duration-200 group-hover:bg-gray-800 group-hover:text-white"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>

        <Reveal delay={0.18}>
          <div className="mt-8 flex items-center gap-3 text-sm text-gray-400">
            <motion.span
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="h-1 w-7 origin-left rounded-full bg-orange-500"
            />
            Always learning. Always building.
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Skills;

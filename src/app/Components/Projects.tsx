"use client";

import { ExternalLink } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { FaGithub } from "react-icons/fa";
import { Reveal, StaggerGrid, StaggerItem } from "./MotionPrimitives";

const projects = [
  {
    title: "MentorLagbe",
    category: "Tuition & Mentorship Platform",
    description:
      "A full-stack tuition and mentorship platform connecting students with tutors across Bangladesh, featuring role-based dashboards, batch applications, and Stripe Pro subscriptions.",
    image: "/asset/MentorLagbe.png",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "MongoDB",
      "Better Auth",
      "Stripe",
      "Shadcn UI",
    ],
    liveLink: "https://mentorlagbefrontend-pied.vercel.app",
    githubLink: "https://github.com/tanvirahmedmahin10/mentorlagbe_frontend",
  },
  {
    title: "BookNook",
    category: "Library Management App",
    description:
      "A full-stack library management web application where users can explore books, manage personal collections, and borrow or return books with seamless authentication.",
    image: "/asset/BookNook.png",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "MongoDB",
      "Better Auth",
      "Shadcn UI",
    ],
    liveLink: "https://booknook-frontend-seven.vercel.app",
    githubLink: "https://github.com/tanvirahmedmahin10/booknook_frontend",
  },
  {
    title: "FitLog",
    category: "Fitness Web App",
    description:
      "A fitness workout app where users can explore exercises, save workouts, and manage their daily workout plans.",
    image: "/asset/FitLog.png",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "React",
      "JavaScript",
    ],
    liveLink: "https://fitlog-mahin.vercel.app",
    githubLink: "https://github.com/tanvirahmedmahin10/FitLog",
  },
  {
    title: "BazarDor",
    category: "Market Price App",
    description:
      "A Bangla-language web application for browsing market prices of everyday essentials with filtering and sorting features.",
    image: "/asset/BazarDorFinal.png",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "API Integration",
      "Better Auth",
      "JavaScript",
    ],
    liveLink: "https://bazardor-uwv1.vercel.app",
    githubLink:
      "https://github.com/tanvirahmedmahin10/BazarDor",
  },

];

const Projects = () => {
  return (
    <section
      id="projects"
      className="bg-[#090b0e] px-4 py-16 text-white sm:px-7 sm:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="mb-2 text-xs font-bold uppercase tracking-widest text-orange-500 sm:text-sm">
            My Projects
          </p>

          <h2 className="mb-3 text-2xl font-bold sm:text-3xl md:text-4xl">
            Things I&apos;ve Built
          </h2>

          <p className="mb-10 max-w-2xl text-sm leading-7 text-gray-400">
            A selection of projects where I turn ideas into functional,
            responsive web experiences.
          </p>
        </Reveal>

        <StaggerGrid
          staggerDelay={0.1}
          className="grid gap-6 sm:grid-cols-1 md:grid-cols-2"
        >
          {projects.map((project) => (
            <StaggerItem key={project.title} className="flex">
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className="group relative flex w-full flex-col overflow-hidden rounded-xl border border-gray-800 bg-[#11151b] transition-colors duration-300 hover:border-orange-500/50 hover:shadow-[0_12px_36px_-12px_rgba(255,138,0,0.18)]"
              >
                <div className="relative aspect-video overflow-hidden bg-gray-900">
                  <Image
                    src={project.image}
                    alt={`${project.title} project screenshot`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#11151b]/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </div>

                <div className="flex flex-1 flex-col p-4 sm:p-6">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                    <h3 className="text-lg font-bold transition-colors duration-200 group-hover:text-orange-400 sm:text-xl">
                      {project.title}
                    </h3>

                    <span className="rounded-md bg-orange-500/10 px-2.5 py-1 text-xs text-orange-400">
                      {project.category}
                    </span>
                  </div>

                  <p className="mb-5 break-words text-sm leading-7 text-gray-400">
                    {project.description}
                  </p>

                  <div className="mb-6 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md bg-gray-800 px-2.5 py-1.5 text-xs text-gray-300 transition-colors duration-200 group-hover:bg-gray-800/90 group-hover:text-white"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex flex-wrap items-center gap-3">
                    {project.liveLink !== "#" && (
                      <motion.a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-medium text-black transition-colors hover:bg-orange-400"
                      >
                        Live Demo
                        <ExternalLink size={16} />
                      </motion.a>
                    )}

                    <motion.div
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <Link
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#161821] px-4 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:border-orange-500/40 hover:bg-slate-800/80"
                      >
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-orange-500/10 text-orange-500">
                          <FaGithub size={16} />
                        </span>
                        GitHub
                      </Link>
                    </motion.div>
                  </div>
                </div>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerGrid>

        <Reveal delay={0.15}>
          <p className="mt-8 text-center text-sm text-gray-500">
            More projects coming soon.
          </p>
        </Reveal>
      </div>
    </section>
  );
};

export default Projects;

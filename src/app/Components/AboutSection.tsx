"use client";

import { Reveal, StaggerGrid, StaggerItem } from "./MotionPrimitives";

export default function About() {
  return (
    <section id="about" className="px-4 py-10 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-widest text-orange-500">
            About me
          </p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl">
            Building things to learn them
          </h2>
        </Reveal>

        <StaggerGrid
          staggerDelay={0.07}
          className="mt-8 space-y-5 text-sm leading-7 text-slate-400 sm:text-base sm:leading-8"
        >
          <StaggerItem>
            <p>
              Hi, I&apos;m{" "}
              <span className="font-semibold text-white">
                Tanvir Ahmed Mahin
              </span>
              , a Computer Science and Engineering graduate from Bangladesh with
              a growing passion for web development.
            </p>
          </StaggerItem>

          <StaggerItem>
            <p>
              Over the past few months, I&apos;ve been focusing on learning and
              building projects in frontend development. I&apos;ve worked with
              technologies such as HTML, CSS, JavaScript, React, Next.js, and
              Tailwind CSS, and I&apos;ve also explored concepts like user
              authentication, login/logout systems, API integration, and
              responsive web design.
            </p>
          </StaggerItem>

          <StaggerItem>
            <p>
              I enjoy learning by building things. Whenever I come across
              something I don&apos;t understand, I try to learn it, practice it,
              and apply it to a project. This hands-on approach has helped me
              improve my problem-solving skills and become more comfortable with
              web development.
            </p>
          </StaggerItem>

          <StaggerItem>
            <p>
              I&apos;m currently expanding my knowledge into backend development
              with the goal of becoming a full-stack web developer. I&apos;m
              always looking for opportunities to learn new technologies, work
              on meaningful projects, and grow as a developer.
            </p>
          </StaggerItem>

          <StaggerItem>
            <p>
              When I&apos;m not coding, I enjoy gaming, exploring technology,
              and learning about computers and new software.
            </p>
          </StaggerItem>
        </StaggerGrid>
      </div>
    </section>
  );
}

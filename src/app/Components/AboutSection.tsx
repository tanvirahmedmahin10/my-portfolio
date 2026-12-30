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
            How I work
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
              , a full-stack developer and Computer Science and Engineering
              graduate from Bangladesh. I like working on both sides of a
              feature, from the first screen a user sees to the data checks
              behind it.
            </p>
          </StaggerItem>

          <StaggerItem>
            <p>
              For CaterPro, I built a booking flow where customers pay only
              after the event. The dashboard shows when payment is due, and
              the Express API checks the booking status and verifies the
              transaction before marking it paid.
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

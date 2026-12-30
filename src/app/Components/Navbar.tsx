'use client';

import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';
import React, { useEffect, useRef, useState } from 'react';

const links = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
];

const Navbar = () => {
  const [active, setActive] = useState('#home');
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const closeMenu = () => {
    document.body.style.overflow = '';
    document.body.style.paddingRight = '';
    setOpen(false);
  };

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;

      const offset = 140;
      let current = links[0].href;

      for (const { href } of links) {
        const section = document.querySelector<HTMLElement>(href);
        if (!section) continue;

        if (section.getBoundingClientRect().top - offset <= 0) {
          current = href;
        }
      }
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      if (atBottom) current = links[links.length - 1].href;

      setActive(current);
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)');
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };

    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!open) return;

    const { body } = document;
    const previousOverflow = body.style.overflow;
    const previousPaddingRight = body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      body.style.overflow = previousOverflow;
      body.style.paddingRight = previousPaddingRight;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const panel = panelRef.current;
    const firstFocusable = panel?.querySelector<HTMLElement>(
      'a[href], button:not([disabled])',
    );
    firstFocusable?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMenu();
        toggleRef.current?.focus();
        return;
      }

      if (event.key !== 'Tab' || !panel) return;

      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      ).filter((element) => element.offsetParent !== null);

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const desktopLinks = links.map(({ href, label }) => {
    const isActive = active === href;

    return (
      <li key={href} className="relative">
        <a
          href={href}
          aria-current={isActive ? 'page' : undefined}
          className={`relative z-10 block cursor-pointer rounded-lg px-2.5 py-2 text-sm transition-colors duration-200 xl:px-3.5 xl:text-base ${
            isActive
              ? 'font-semibold text-[#ff8a00]'
              : 'text-white/80 hover:text-white'
          }`}
        >
          {isActive && (
            <motion.span
              layoutId="navbar-active-pill"
              transition={{ type: 'spring', stiffness: 380, damping: 32 }}
              className="absolute inset-0 -z-10 rounded-lg bg-[#ff8a00]/15 ring-1 ring-[#ff8a00]/25"
            />
          )}
          {label}
        </a>
      </li>
    );
  });

  return (
    <motion.div
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-50 w-full rounded-md border-b border-white/5 bg-[#171B21]/90 shadow-sm backdrop-blur-md lg:mb-10"
    >
      <nav className="container relative z-50 mx-auto flex items-center justify-between gap-2 p-2 sm:px-4">
        <div className="my-2 flex min-w-0 items-center gap-1 sm:gap-2">
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-md text-white hover:bg-white/10 lg:hidden"
          >
            {open ? (
              <svg
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            )}
          </button>

          <Link href="/" className="min-w-0">
            <h2 className="truncate text-base font-semibold text-white transition-colors duration-200 hover:text-[#ff8a00] sm:text-xl">
              Tanvir Ahmed Mahin
            </h2>
          </Link>
        </div>

        <ul className="hidden lg:absolute lg:left-1/2 lg:top-1/2 lg:flex lg:-translate-x-1/2 lg:-translate-y-1/2 lg:items-center lg:gap-0.5 xl:gap-1">
          {desktopLinks}
        </ul>

        <div className="hidden shrink-0 lg:block">
          <motion.a
            href="#home"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="inline-block whitespace-nowrap rounded-lg bg-[#ff8a00] px-4 py-2.5 text-sm font-semibold text-black shadow-lg transition-colors duration-200 hover:bg-[#ff9f24] xl:px-6 xl:py-3 xl:text-base"
          >
            Resume
          </motion.a>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto overscroll-contain bg-[#0b0d11]/95 px-5 pb-8 pt-20 backdrop-blur-lg sm:px-8 lg:hidden"
          >
            <ul className="mx-auto flex w-full max-w-md flex-col gap-2">
              {links.map(({ href, label }, index) => {
                const isActive = active === href;

                return (
                  <motion.li
                    key={href}
                    initial={{ opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: index * 0.045,
                      duration: 0.25,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <a
                      href={href}
                      onClick={closeMenu}
                      aria-current={isActive ? 'page' : undefined}
                      className={`block rounded-xl border px-5 py-4 text-lg font-medium transition-colors duration-200 ${
                        isActive
                          ? 'border-[#ff8a00]/40 bg-[#ff8a00]/10 text-[#ff8a00]'
                          : 'border-gray-800 bg-[#11151b] text-white/85 hover:border-gray-700 hover:text-white'
                      }`}
                    >
                      {label}
                    </a>
                  </motion.li>
                );
              })}

              <motion.li
                className="mt-4"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.28, duration: 0.25 }}
              >
                <a
                  href="#home"
                  onClick={closeMenu}
                  className="block rounded-xl bg-[#ff8a00] px-5 py-4 text-center text-lg font-semibold text-black transition-colors duration-200 hover:bg-[#ff9f24]"
                >
                  Resume
                </a>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Navbar;

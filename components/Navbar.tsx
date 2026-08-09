"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { Heart, Menu, X, ChefHat, ArrowRight } from "lucide-react";
import { getFavoriteIds } from "@/lib/favorites";

const links = [
  { href: "/", label: "Home" },
  { href: "/recipes", label: "Recipes" },
  { href: "/favorites", label: "Favorites" },
  { href: "/about", label: "About" },
];

const navContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const navItem: Variants = {
  hidden: {
    opacity: 0,
    y: -10,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut",
    },
  },
};

const mobileMenu: Variants = {
  hidden: {
    opacity: 0,
    height: 0,
  },
  visible: {
    opacity: 1,
    height: "auto",
    transition: {
      duration: 0.3,
      ease: "easeOut",
    },
  },
  exit: {
    opacity: 0,
    height: 0,
    transition: {
      duration: 0.2,
      ease: "easeIn",
    },
  },
};

const mobileItem: Variants = {
  hidden: {
    opacity: 0,
    x: -20,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.3,
      ease: "easeOut",
    },
  },
};

export default function Navbar() {
  const pathname = usePathname();

  const [favCount, setFavCount] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const update = () => {
      setFavCount(getFavoriteIds().length);
    };

    update();

    window.addEventListener("favorites-changed", update);
    window.addEventListener("storage", update);

    return () => {
      window.removeEventListener("favorites-changed", update);
      window.removeEventListener("storage", update);
    };
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50">
      {/* Background */}
      <div className="absolute inset-0 border-b border-stone-200/70 bg-white/75 backdrop-blur-2xl" />

      {/* Subtle gradient */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-orange-500/[0.03] via-transparent to-emerald-500/[0.03]" />

      <nav className="relative mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <Link
            href="/"
            className="group flex items-center gap-3"
            aria-label="RecipeHub home"
          >
            <motion.div
              whileHover={{
                scale: 1.08,
                rotate: 5,
              }}
              whileTap={{
                scale: 0.95,
              }}
              transition={{
                type: "spring",
                stiffness: 400,
                damping: 15,
              }}
              className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/20"
            >
              <ChefHat className="h-6 w-6" />
            </motion.div>

            <div className="hidden sm:block">
              <p className="font-display text-lg font-bold leading-tight text-stone-900">
                RecipeHub
              </p>

              <p className="text-[11px] font-medium tracking-wide text-stone-500">
                COOK SMARTER
              </p>
            </div>
          </Link>
        </motion.div>

        {/* Desktop Navigation */}
        <motion.div
          variants={navContainer}
          initial="hidden"
          animate="visible"
          className="hidden items-center gap-1 md:flex"
        >
          {links.map(({ href, label }) => {
            const active =
              pathname === href || (href !== "/" && pathname.startsWith(href));

            return (
              <motion.div key={href} variants={navItem} className="relative">
                <Link
                  href={href}
                  className={`group relative flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors duration-200 ${
                    active
                      ? "text-stone-900"
                      : "text-stone-500 hover:text-stone-900"
                  }`}
                >
                  {/* Hover background */}
                  {!active && (
                    <span className="absolute inset-0 -z-10 rounded-xl bg-stone-100 opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
                  )}

                  {label === "Favorites" && (
                    <Heart
                      className={`h-4 w-4 transition-transform duration-200 group-hover:scale-110 ${
                        active ? "fill-orange-500 text-orange-500" : ""
                      }`}
                    />
                  )}

                  <span>{label}</span>

                  {/* Favorite counter */}
                  {href === "/favorites" && favCount > 0 && (
                    <motion.span
                      key={favCount}
                      initial={{
                        scale: 0.5,
                        opacity: 0,
                      }}
                      animate={{
                        scale: 1,
                        opacity: 1,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 500,
                        damping: 20,
                      }}
                      className="flex h-5 min-w-5 items-center justify-center rounded-full bg-orange-500 px-1.5 text-[10px] font-bold text-white shadow-sm"
                    >
                      {favCount}
                    </motion.span>
                  )}

                  {/* Active indicator */}
                  {active && (
                    <motion.span
                      layoutId="navbar-active-indicator"
                      className="absolute -bottom-[1.05rem] left-3 right-3 h-0.5 rounded-full bg-gradient-to-r from-orange-500 to-orange-600"
                      transition={{
                        type: "spring",
                        stiffness: 500,
                        damping: 35,
                      }}
                    />
                  )}
                </Link>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Desktop CTA */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 0.5,
            delay: 0.25,
          }}
          className="hidden md:block"
        >
          <Link
            href="/pricing"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-stone-900/10 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
          >
            {/* Hover gradient */}
            <span className="absolute inset-0 -z-0 bg-gradient-to-r from-orange-500 to-orange-600 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

            <span className="relative z-10">Get Started</span>

            <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>

        {/* Mobile Menu Button */}
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-stone-200 bg-white/80 text-stone-700 shadow-sm transition-colors hover:bg-stone-100 md:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          <AnimatePresence mode="wait" initial={false}>
            {menuOpen ? (
              <motion.div
                key="close"
                initial={{ opacity: 0, rotate: -90, scale: 0.8 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 90, scale: 0.8 }}
                transition={{ duration: 0.2 }}
              >
                <X className="h-5 w-5" />
              </motion.div>
            ) : (
              <motion.div
                key="menu"
                initial={{ opacity: 0, rotate: 90, scale: 0.8 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: -90, scale: 0.8 }}
                transition={{ duration: 0.2 }}
              >
                <Menu className="h-5 w-5" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            variants={mobileMenu}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="overflow-hidden border-t border-stone-200/70 bg-white/95 backdrop-blur-2xl md:hidden"
          >
            <motion.div
              variants={navContainer}
              initial="hidden"
              animate="visible"
              className="mx-auto max-w-7xl px-4 py-5 sm:px-6"
            >
              <div className="space-y-1">
                {links.map(({ href, label }) => {
                  const active =
                    pathname === href ||
                    (href !== "/" && pathname.startsWith(href));

                  return (
                    <motion.div key={href} variants={mobileItem}>
                      <Link
                        href={href}
                        className={`group flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-medium transition-all duration-200 ${
                          active
                            ? "bg-orange-50 text-orange-600"
                            : "text-stone-600 hover:bg-stone-50 hover:text-stone-900"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          {label === "Favorites" && (
                            <Heart
                              className={`h-4 w-4 ${
                                active ? "fill-orange-500 text-orange-500" : ""
                              }`}
                            />
                          )}

                          <span>{label}</span>
                        </div>

                        {href === "/favorites" && favCount > 0 && (
                          <motion.span
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="flex h-6 min-w-6 items-center justify-center rounded-full bg-orange-500 px-2 text-xs font-bold text-white"
                          >
                            {favCount}
                          </motion.span>
                        )}
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              {/* Mobile CTA */}
              <motion.div
                variants={mobileItem}
                className="mt-4 border-t border-stone-100 pt-4"
              >
                <Link
                  href="/pricing"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-stone-900 px-5 py-3.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:bg-orange-500"
                >
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

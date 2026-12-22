import React from 'react'
import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import { navLinks } from '../data/content'

export default function Navbar() {
  return (
    <nav
      aria-label="Pages"
      className="mobile-nav-bottom fixed left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-md md:max-w-lg"
    >
      <div className="glass-pill rounded-full px-1.5 py-1.5 flex items-center justify-between gap-0.5 md:gap-1 border border-white/90 shadow-dreamy">
        {navLinks.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            end={link.path === '/'}
            className={({ isActive }) =>
              `relative flex-1 min-h-[46px] md:min-h-[40px] flex flex-col md:flex-row items-center justify-center gap-0.5 md:gap-1.5 py-1.5 px-1.5 sm:px-2.5 rounded-full text-[10px] sm:text-[11px] md:text-xs font-bold transition-colors whitespace-nowrap ${
                isActive ? 'text-white' : 'text-plum-700 hover:text-blush-500'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-400 via-fuchsia-400 to-purple-400 shadow-soft"
                  />
                )}
                <span className="relative z-10 text-sm leading-none" aria-hidden="true">
                  {link.emoji}
                </span>
                <span className="relative z-10 leading-none">{link.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}

/**
 * DL_ Nav Component
 *
 * Brand rules:
 * - Fira Code for mark and links
 * - 68px tall, scrolls with the page
 * - Active link (current page) shown in terracotta-100, others black
 * - Hovered link shows terracotta-140 — active link keeps terracotta-100 even on hover
 * - "Download CV" is an outline button, small size
 *
 * @component
 */
import React from 'react';
import Button from '../primitives/Button';

const links = ['Work', 'Process', 'About', 'Articles', 'Contact'];

/**
 * @param {Object} props
 * @param {string} props.activeLink - Which nav link represents the current page
 * @param {string} props.cvHref - Link target for the Download CV button
 * @param {string} props.className - Additional CSS classes
 */
export default function Nav({ activeLink = 'Work', cvHref = '#', className = '' }) {
  const classes = ['bg-bg flex h-[68px] items-center justify-between px-[var(--space-8)]', className]
    .filter(Boolean)
    .join(' ');

  return (
    <nav className={classes}>
      <span className="font-mono font-medium text-base text-text">DL_</span>

      <div className="flex flex-1 items-center justify-center gap-[var(--space-8)] font-mono text-sm">
        {links.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            className={[
              'rounded-sm transition-colors duration-300',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-text',
              link === activeLink ? 'text-accent' : 'text-text hover:text-accent-hover',
            ].join(' ')}
          >
            {link}
          </a>
        ))}
      </div>

      <Button variant="outline" size="small" href={cvHref}>
        Download CV
      </Button>
    </nav>
  );
}

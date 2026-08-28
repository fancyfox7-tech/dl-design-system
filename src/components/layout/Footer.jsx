/**
 * DL_ Footer Component
 *
 * Brand rules:
 * - Minimal: mark + year on left, tagline on right, top border divider
 * - "for people." always in terracotta — this is the brand signature line
 * - Fira Code for mark, Inter for tagline
 * - Consistent across all pages — do not vary layout per page
 *
 * @component
 */
import React from 'react';

/**
 * @param {Object} props
 * @param {number} props.year - Copyright year shown next to the mark
 * @param {string} props.className - Additional CSS classes
 */
export default function Footer({ year = new Date().getFullYear(), className = '' }) {
  const classes = ['bg-bg flex flex-col items-start p-stack-lg', className].filter(Boolean).join(' ');

  return (
    <footer className={classes}>
      <div className="h-px w-full bg-border" />
      <div className="flex w-full items-center justify-between pt-stack-md">
        <p className="font-mono font-medium text-sm text-text">DL_ · {year}</p>
        <p className="font-sans text-[13px] text-text">
          I simplify complexity <span className="text-accent">for people.</span>
        </p>
      </div>
    </footer>
  );
}

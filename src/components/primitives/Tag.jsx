/**
 * DL_ Tag Component
 *
 * Brand rules:
 * - Always pill-shaped, outline only — never filled
 * - Label always wrapped in brackets: [Tag_]
 * - Fira Code, sentence case
 * - Hover (only meaningful when href is set): border + text both go terracotta-100
 *
 * @component
 */
import React from 'react';

/**
 * @param {Object} props
 * @param {string} props.children - Tag label text, rendered as [label_]
 * @param {string} props.href - If provided, renders as a clickable anchor (e.g. category filter)
 * @param {string} props.className - Additional CSS classes
 */
export default function Tag({ children, href, className = '' }) {
  const classes = [
    'inline-flex items-center justify-center rounded-tag border border-border',
    'px-[var(--space-4)] py-[var(--space-1)]',
    'font-mono text-sm text-text',
    'transition-colors duration-300 hover:border-accent hover:text-accent',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-text',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const label = `[${children}_]`;

  if (href) {
    return (
      <a href={href} className={classes}>
        {label}
      </a>
    );
  }

  return <span className={classes}>{label}</span>;
}

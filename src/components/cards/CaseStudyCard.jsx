/**
 * DL_ CaseStudyCard Component
 *
 * Brand rules:
 * - White bg, border-default stroke, radius-lg corners
 * - Default: image grayscale. Hover: image goes full color + card shadow + terracotta bottom border
 * - Terracotta only appears on hover — never in the default state
 * - Whole card is a single link — no nested interactive elements besides it
 *
 * @component
 */
import React from 'react';

const Tag = ({ children }) => (
  <span className="rounded-tag border border-border px-[var(--space-4)] py-[var(--space-1)] font-mono text-sm text-text">
    [{children}_]
  </span>
);

/**
 * @param {Object} props
 * @param {string} props.index - Two-digit case study index, e.g. "01"
 * @param {string} props.title - Project title · context, required
 * @param {string} props.summary - One-line problem/approach summary
 * @param {string[]} props.tags - Up to a few short category tags
 * @param {string} props.image - Cover image URL. Falls back to a surface placeholder.
 * @param {string} props.href - Link to the full case study
 * @param {string} props.className - Additional CSS classes
 */
export default function CaseStudyCard({ index, title, summary, tags = [], image, href = '#', className = '' }) {
  const classes = [
    'group block w-full overflow-hidden rounded-card border border-border bg-bg',
    'transition-shadow duration-300 hover:shadow-card-hover',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-text',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <a href={href} className={classes}>
      <div className="h-[260px] w-full bg-surface">
        {image && (
          <img
            src={image}
            alt=""
            className="h-full w-full object-cover grayscale transition-[filter] duration-300 group-hover:grayscale-0"
          />
        )}
      </div>

      <div className="flex flex-col gap-[var(--space-10)] p-stack-md">
        <div className="flex flex-col gap-stack-xs text-text">
          {index && <p className="font-mono text-sm">{index}</p>}
          <p className="font-sans text-xl font-semibold leading-7">{title}</p>
          {summary && <p className="font-sans text-base leading-6">{summary}</p>}
        </div>

        {tags.length > 0 && (
          <div className="flex flex-wrap items-start gap-x-[var(--space-2)] gap-y-0">
            {tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </div>
        )}
      </div>

      <div className="h-[3px] w-full bg-transparent transition-colors duration-300 group-hover:bg-[var(--color-border-hover)]" />
    </a>
  );
}

/**
 * DL_ Section
 *
 * Layout wrapper for the Dimensions rules. Not a Figma component.
 * Page margin, column grid, and section spacing come from layout/* tokens.
 * container-max 0 means fluid: max-width is applied only at 1280+.
 */
import React from 'react';

/**
 * @param {Object} props
 * @param {React.ElementType} props.as - Element to render. Default section. Use div when there is no heading.
 * @param {string} props.className - Additional CSS classes
 * @param {React.ReactNode} props.children
 */
export default function Section({ as: Component = 'section', className = '', children, ...rest }) {
  const classes = [
    'mx-[var(--layout-margin)]',
    'grid',
    'gap-x-[var(--layout-gutter)]',
    '[grid-template-columns:repeat(var(--layout-columns),minmax(0,1fr))]',
    'desktop:mx-auto',
    'desktop:max-w-[var(--layout-container-max)]',
    '[&+&]:mt-[var(--layout-section-spacing)]',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Component className={classes} {...rest}>
      {children}
    </Component>
  );
}

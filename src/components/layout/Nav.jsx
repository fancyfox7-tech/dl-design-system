/**
 * DL_ Nav
 *
 * Figma set 387:919. Sticky site header. Height 68. Mark text is [DL_].
 * Desktop (1280+): links inline. Below 1280: Menu opens an overlay panel.
 * No open/close animation. Status pulse only.
 */
import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import Button from '../primitives/Button';

const links = ['Work', 'Process', 'About', 'Articles', 'Contact'];

function isVisible(el) {
  if (!el || typeof window === 'undefined') return false;
  for (let node = el; node && node !== document.documentElement; node = node.parentElement) {
    const style = window.getComputedStyle(node);
    if (style.display === 'none' || style.visibility === 'hidden') return false;
  }
  return true;
}

function Status() {
  return (
    <span className="inline-flex items-center gap-[var(--space-2)] whitespace-nowrap">
      <span className="relative h-[6px] w-[6px]" aria-hidden="true">
        <span className="animate-status-pulse absolute inset-0 h-[6px] w-[6px] rounded-full bg-status-live opacity-75" />
        <span className="relative block h-[6px] w-[6px] rounded-full bg-status-live-core" />
      </span>
      <span className="font-mono text-label text-[color:var(--color-feedback-success)]">Open to Work</span>
    </span>
  );
}

function NavLink({ link, activeLink, panel = false, onSelect }) {
  const active = link === activeLink;
  return (
    <a
      href={`#${link.toLowerCase()}`}
      aria-current={active ? 'page' : undefined}
      onClick={onSelect}
      className={[
        'rounded-sm font-mono text-label transition-colors duration-300',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-text',
        panel ? 'block w-full' : '',
        active ? 'text-accent' : 'text-text desktop:hover:text-accent-hover',
      ].join(' ')}
    >
      {link}
    </a>
  );
}

/**
 * @param {Object} props
 * @param {string} props.activeLink - Which nav link represents the current page
 * @param {string} props.cvHref - Link target for the Download CV button
 * @param {boolean} props.showStatus - Show the Open to Work status. Default true. No effect in the Mobile bar.
 * @param {boolean} [props.open] - Controlled menu open state
 * @param {boolean} props.defaultOpen - Uncontrolled initial open state, for Tablet open and Mobile open
 * @param {(open: boolean) => void} [props.onOpenChange]
 * @param {string} props.className - Additional CSS classes
 */
export default function Nav({
  activeLink = 'Work',
  cvHref = '#',
  showStatus = true,
  open,
  defaultOpen = false,
  onOpenChange,
  className = '',
}) {
  const panelId = useId();
  const panelRef = useRef(null);
  const menuSlotRef = useRef(null);
  const onOpenChangeRef = useRef(onOpenChange);
  onOpenChangeRef.current = onOpenChange;

  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const isControlled = open !== undefined;
  const isOpen = isControlled ? open : uncontrolledOpen;
  const isOpenRef = useRef(isOpen);
  isOpenRef.current = isOpen;

  const setOpen = useCallback((value) => {
    const current = isOpenRef.current;
    const next = typeof value === 'function' ? value(current) : value;
    if (next === current) return;
    if (open === undefined) setUncontrolledOpen(next);
    onOpenChangeRef.current?.(next);
  }, [open]);

  const focusMenuButton = useCallback(() => {
    requestAnimationFrame(() => {
      const button = menuSlotRef.current?.querySelector('button');
      if (button && isVisible(button)) button.focus();
    });
  }, []);

  const closeMenu = useCallback(() => {
    setOpen(false);
    focusMenuButton();
  }, [focusMenuButton, setOpen]);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 1280px)');
    const onChange = () => {
      if (media.matches) setOpen(false);
    };
    onChange();
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, [setOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    if (window.matchMedia('(min-width: 1280px)').matches) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const firstLink = panelRef.current?.querySelector('a');
    firstLink?.focus();

    function targets() {
      const panelItems = panelRef.current
        ? [...panelRef.current.querySelectorAll('a[href], button:not([disabled])')]
        : [];
      const closeButton = menuSlotRef.current?.querySelector('button');
      return [...panelItems, closeButton].filter(isVisible);
    }

    function onKeyDown(event) {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu();
        return;
      }
      if (event.key !== 'Tab') return;
      const items = targets();
      if (items.length === 0) return;
      event.preventDefault();
      const index = items.indexOf(document.activeElement);
      if (index === -1) {
        items[0].focus();
        return;
      }
      const next = event.shiftKey
        ? (index - 1 + items.length) % items.length
        : (index + 1) % items.length;
      items[next].focus();
    }

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [closeMenu, isOpen]);

  const classes = ['sticky top-0 z-50 w-full bg-bg', className].filter(Boolean).join(' ');

  return (
    <nav aria-label="Main" className={classes}>
      <div className="flex h-[68px] items-center justify-between border-b border-border bg-bg px-[var(--layout-margin)] py-[var(--space-4)]">
        <span className="font-mono text-mark text-text">[DL_]</span>

        <div className="hidden desktop:flex desktop:flex-1 desktop:items-center desktop:justify-center desktop:gap-[var(--space-8)]">
          {links.map((link) => (
            <NavLink key={link} link={link} activeLink={activeLink} />
          ))}
        </div>

        <div className="flex items-center gap-[var(--space-6)]">
          {showStatus && (
            <span className="hidden tablet:inline-flex">
              <Status />
            </span>
          )}
          <span className="hidden tablet:inline-flex">
            <Button variant="outline" size="small" href={cvHref}>
              Download CV
            </Button>
          </span>
          <span ref={menuSlotRef} className="desktop:hidden">
            <Button
              type="button"
              variant="outline"
              size="small"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => (isOpen ? closeMenu() : setOpen(true))}
            >
              {isOpen ? 'Close' : 'Menu'}
            </Button>
          </span>
        </div>
      </div>

      {isOpen && (
        <>
          <div
            className="fixed inset-x-0 bottom-0 top-[68px] z-40 bg-[var(--color-bg-inverse)] opacity-40 desktop:hidden"
            onClick={closeMenu}
            aria-hidden="true"
          />
          <div
            id={panelId}
            ref={panelRef}
            className="absolute left-0 right-0 top-full z-50 flex flex-col gap-[var(--space-6)] border-b border-border bg-bg px-[var(--layout-margin)] py-[var(--space-6)] desktop:hidden"
          >
            <div className="flex flex-col gap-[var(--space-6)]">
              {links.map((link) => (
                <NavLink key={link} link={link} activeLink={activeLink} panel onSelect={closeMenu} />
              ))}
            </div>
            {showStatus && (
              <span className="absolute right-[var(--layout-margin)] top-[19px] tablet:hidden">
                <Status />
              </span>
            )}
            <Button
              variant="outline"
              size="small"
              href={cvHref}
              className="w-full tablet:hidden"
              onClick={closeMenu}
            >
              Download CV
            </Button>
          </div>
        </>
      )}
    </nav>
  );
}

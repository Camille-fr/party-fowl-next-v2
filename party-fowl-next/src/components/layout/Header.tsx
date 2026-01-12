'use client';

import Image from "next/image";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/cn";
import { routes } from "@/lib/routes";

const navLinks = [
  { label: "Menu", href: routes.menu },
  { label: "Catering", href: routes.catering },
  { label: "Events & Deals", href: routes.eventsDeals },
  { label: "About Us", href: routes.about },
];

const DESKTOP_MEDIA_QUERY = "(min-width: 1181px)";
const HIDE_THRESHOLD = 80;
const TOP_LOCK = 20;
const HYSTERESIS = 18;
const PRESS_ANIMATION_DURATION = 420;

type PressState = {
  x: number;
  y: number;
  isPressed: boolean;
};

function LegacyLogo() {
  return (
    <span className="legacy-logo">
      <span className="legacy-logo__mark">
        <Image
          src="/assets/legacy/header/img/logo.png"
          alt="Party Fowl"
          width={160}
          height={56}
          priority
          sizes="160px"
          className="h-full w-auto object-contain drop-shadow-[0_0_6px_rgba(255,64,18,0.75)] drop-shadow-[0_0_14px_rgba(255,255,255,0.55)]"
        />
      </span>
      <span className="logo-badge" aria-hidden="true">
        EST 2014
      </span>
    </span>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isCondensed, setIsCondensed] = useState(false);
  const [pressState, setPressState] = useState<PressState>({
    x: 50,
    y: 50,
    isPressed: false,
  });
  const pathname = usePathname();
  const isHiddenRef = useRef(false);
  const scrollState = useRef({ lastScrollY: 0, lastToggleY: 0 });
  const headerRef = useRef<HTMLElement | null>(null);
  const pressTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mobileNavId = "primary-mobile-nav";
  const [panelVisible, setPanelVisible] = useState(false);
  const mobilePanelRef = useRef<HTMLDivElement | null>(null);
  const panelTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const triggerPress = useCallback((x: number, y: number) => {
    setPressState({ x, y, isPressed: true });

    if (pressTimerRef.current) {
      window.clearTimeout(pressTimerRef.current);
    }

    pressTimerRef.current = window.setTimeout(() => {
      setPressState((prev) => ({ ...prev, isPressed: false }));
    }, PRESS_ANIMATION_DURATION);
  }, []);

  useEffect(() => {
    return () => {
      if (pressTimerRef.current) {
        window.clearTimeout(pressTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (menuOpen || !panelVisible) {
      if (panelTimeoutRef.current) {
        window.clearTimeout(panelTimeoutRef.current);
        panelTimeoutRef.current = null;
      }
      return;
    }

    panelTimeoutRef.current = window.setTimeout(() => {
      setPanelVisible(false);
      panelTimeoutRef.current = null;
    }, 360);

    return () => {
      if (panelTimeoutRef.current) {
        window.clearTimeout(panelTimeoutRef.current);
        panelTimeoutRef.current = null;
      }
    };
  }, [menuOpen, panelVisible]);

  const handleBurgerPress = useCallback(
    (event: PointerEvent<HTMLButtonElement>) => {
      if (event.button !== 0) {
        return;
      }

      const rect = event.currentTarget.getBoundingClientRect();
      const x = rect.width ? ((event.clientX - rect.left) / rect.width) * 100 : 50;
      const y = rect.height ? ((event.clientY - rect.top) / rect.height) * 100 : 50;
      triggerPress(x, y);
    },
    [triggerPress],
  );

  const handleBurgerKeyDown = useCallback(
    (event: KeyboardEvent<HTMLButtonElement>) => {
      if (event.key !== "Enter" && event.key !== " ") {
        return;
      }

      triggerPress(50, 50);
    },
    [triggerPress],
  );

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
  }, []);

  const toggleMenu = useCallback(() => {
    setMenuOpen((previous) => {
      const next = !previous;
      if (next) {
        setPanelVisible(true);
      }
      return next;
    });
  }, []);

  const updateHeaderHeight = useCallback(() => {
    if (typeof document === "undefined") {
      return;
    }

    const headerEl = headerRef.current;
    if (!headerEl) {
      document.documentElement.style.setProperty("--pf-header-height", "0px");
      return;
    }

    const rect = headerEl.getBoundingClientRect();
    document.documentElement.style.setProperty(
      "--pf-header-height",
      `${Math.max(0, Math.round(rect.height))}px`,
    );
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const desktopQuery = window.matchMedia(DESKTOP_MEDIA_QUERY);
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (prefersReducedMotion.matches) {
      return;
    }

    scrollState.current.lastScrollY = window.scrollY;
    scrollState.current.lastToggleY = window.scrollY;

    const handleDesktopChange = (event: MediaQueryListEvent) => {
      if (!event.matches) {
        isHiddenRef.current = false;
        setIsHidden(false);
        setIsCondensed(false);
      }
    };

    const handleScroll = () => {
      const currentY = Math.max(window.scrollY, 0);
      setIsCondensed(currentY > TOP_LOCK);

      if (!desktopQuery.matches) {
        if (isHiddenRef.current) {
          isHiddenRef.current = false;
          setIsHidden(false);
        }
        scrollState.current.lastScrollY = currentY;
        scrollState.current.lastToggleY = currentY;
        return;
      }

      const goingDown = currentY > scrollState.current.lastScrollY + 1;
      const goingUp = currentY < scrollState.current.lastScrollY - 1;

      if (
        !isHiddenRef.current &&
        goingDown &&
        currentY > HIDE_THRESHOLD &&
        currentY - scrollState.current.lastToggleY > HYSTERESIS
      ) {
        isHiddenRef.current = true;
        setIsHidden(true);
        scrollState.current.lastToggleY = currentY;
      } else if (
        isHiddenRef.current &&
        goingUp &&
        scrollState.current.lastToggleY - currentY > HYSTERESIS
      ) {
        isHiddenRef.current = false;
        setIsHidden(false);
        scrollState.current.lastToggleY = currentY;
      }

      scrollState.current.lastScrollY = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    desktopQuery.addEventListener("change", handleDesktopChange);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      desktopQuery.removeEventListener("change", handleDesktopChange);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (typeof document === "undefined" || !menuOpen) {
      return;
    }

    const panel = mobilePanelRef.current;
    const focusable = panel
      ? Array.from(panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'))
      : [];
    const firstFocusable = focusable[0];
    const lastFocusable = focusable[focusable.length - 1];

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      if (!firstFocusable || !lastFocusable) {
        return;
      }

      if (event.shiftKey) {
        if (document.activeElement === firstFocusable) {
          event.preventDefault();
          lastFocusable.focus();
        }
      } else if (document.activeElement === lastFocusable) {
        event.preventDefault();
        firstFocusable.focus();
      }
    };

    firstFocusable?.focus();
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen, closeMenu]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const media = window.matchMedia(DESKTOP_MEDIA_QUERY);
    const handle = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setMenuOpen(false);
      }
    };

    media.addEventListener("change", handle);
    return () => {
      media.removeEventListener("change", handle);
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !headerRef.current) {
      return;
    }

    updateHeaderHeight();

    const observer = typeof ResizeObserver === "function" ? new ResizeObserver(updateHeaderHeight) : null;

    if (observer) {
      observer.observe(headerRef.current);
    }

    window.addEventListener("resize", updateHeaderHeight, { passive: true });

    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", updateHeaderHeight);
    };
  }, [updateHeaderHeight]);

  useEffect(() => {
    updateHeaderHeight();
  }, [menuOpen, isCondensed, isHidden, updateHeaderHeight]);

  const navIsActive = (href: string) => {
    if (!pathname) {
      return false;
    }
    if (href === "/") {
      return pathname === href;
    }
    return pathname === href || pathname.startsWith(href);
  };

  const headerClass = cn(
    "legacy-header",
    isHidden && "is-hidden",
    isCondensed && "is-condensed",
  );

  const burgerStyle = {
    "--press-x": `${pressState.x}%`,
    "--press-y": `${pressState.y}%`,
  } as CSSProperties;

  const burgerClasses = cn(
    "legacy-burger legacy-pressable",
    menuOpen && "is-open",
    pressState.isPressed && "is-pressed",
  );
  const mobilePanelClass = cn("legacy-mobile-panel", menuOpen && "is-open");

  return (
    <>
      <header ref={headerRef} className={headerClass} aria-label="Primary navigation">
        <div className="top-bar legacy-desktop-bar">
          <div className="legacy-nav-container">
            <div className="legacy-nav-grid">
              <Link href={routes.home} className="legacy-nav-brand" aria-label="Party Fowl">
                <LegacyLogo />
              </Link>
              <div className="legacy-nav-center">
                <nav className="legacy-nav" aria-label="Primary navigation links">
                  <ul className="legacy-nav-menu">
                    {navLinks.map((link) => (
                      <li key={`desktop-${link.label}`}>
                        <Link
                          href={link.href}
                          className="legacy-nav-link"
                          aria-current={navIsActive(link.href) ? "page" : undefined}
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
              <div className="legacy-nav-actions-group">
                <div className="legacy-nav-cta-stack">
                  <Link href={routes.locations} className="legacy-btn legacy-btn--locations">
                    <span>Locations</span>
                    <span
                      aria-hidden="true"
                      className="legacy-btn-icon legacy-btn-icon--location"
                    />
                  </Link>
                  <Link href={routes.orderNow} className="legacy-btn legacy-btn--order">
                    <span>Order Now</span>
                    <span aria-hidden="true" className="legacy-btn-icon legacy-btn-icon--order" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="top-bar legacy-mobile-bar">
          <div className="legacy-mobile-wrap">
            <div className="legacy-mobile-nav">
              <Link href={routes.home} className="legacy-nav-brand" aria-label="Party Fowl">
                <LegacyLogo />
              </Link>
              <button
                type="button"
                aria-controls={mobileNavId}
                aria-expanded={menuOpen}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                onClick={toggleMenu}
                onPointerDown={handleBurgerPress}
                onKeyDown={handleBurgerKeyDown}
                className={burgerClasses}
                style={burgerStyle}
              >
                <span className="legacy-burger-lines">
                  <span />
                  <span />
                  <span />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {panelVisible && (
        <div
          id={mobileNavId}
          className={mobilePanelClass}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          ref={mobilePanelRef}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeMenu();
            }
          }}
        >
          <div
            className="legacy-mobile-panel__scroll"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="legacy-mobile-panel__header">
              <button
                type="button"
                className="legacy-mobile-panel__close"
                onClick={closeMenu}
                aria-label="Close menu"
              >
                <span aria-hidden="true">&times;</span>
              </button>
            </div>
            <nav className="legacy-mobile-panel__nav">
              {navLinks.map((link) => (
                <Link key={`mobile-${link.label}`} href={link.href} onClick={closeMenu}>
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="legacy-mobile-panel__actions">
              <Link
                href={routes.locations}
                className="legacy-btn legacy-btn--locations"
                onClick={closeMenu}
              >
                <span>Locations</span>
                <span
                  aria-hidden="true"
                  className="legacy-btn-icon legacy-btn-icon--location"
                />
              </Link>
              <Link
                href={routes.orderNow}
                className="legacy-btn legacy-btn--order"
                onClick={closeMenu}
              >
                <span>Order Now</span>
                <span aria-hidden="true" className="legacy-btn-icon legacy-btn-icon--order" />
              </Link>
            </div>
          </div>
        </div>
      )}

      <div className="legacy-mobile-dock" aria-label="Quick actions on mobile">
        <div className="legacy-mobile-dock__inner">
          <Link
            href={routes.locations}
            onClick={closeMenu}
            className="legacy-mobile-dock__action legacy-mobile-dock__action--locations"
          >
            <span
              aria-hidden="true"
              className="legacy-mobile-dock__icon legacy-mobile-dock__icon--location"
            />
            <span className="legacy-mobile-dock__label">Locations</span>
          </Link>
          <Link
            href={routes.orderNow}
            onClick={closeMenu}
            className="legacy-mobile-dock__action legacy-mobile-dock__action--order"
          >
            <span
              aria-hidden="true"
              className="legacy-mobile-dock__icon legacy-mobile-dock__icon--order"
            />
            <span className="legacy-mobile-dock__label">Order Now</span>
          </Link>
        </div>
      </div>
    </>
  );
}

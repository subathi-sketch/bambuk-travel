"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { HEADER_NAV, SOCIAL_LINKS } from "./data";

export function Header() {
  const pathname = usePathname();
  const [langOpen, setLangOpen] = useState(false);
  const [submenuOpen, setSubmenuOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isHiddenOnScroll, setIsHiddenOnScroll] = useState(false);
  const [footerHidden, setFooterHidden] = useState(false);
  const [headerTheme, setHeaderTheme] = useState<"dark" | "light">("dark");
  const [isMobile, setIsMobile] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  const closeAllMenus = () => {
    setMenuOpen(false);
    setSubmenuOpen(false);
    setLangOpen(false);
  };

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 1080);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setIsHiddenOnScroll(y > 120);

      // Determine theme from section under top-right burger / header
      const sections = document.querySelectorAll<HTMLElement>("main section[data-theme], footer[data-theme]");
      let activeTheme: "dark" | "light" = "dark";
      sections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= 60 && rect.bottom > 60) {
          const t = sec.getAttribute("data-theme");
          if (t === "light" || t === "dark") activeTheme = t;
        }
      });
      setHeaderTheme(activeTheme);

      const footer = document.querySelector("footer.footer");
      if (footer) {
        const fRect = footer.getBoundingClientRect();
        setFooterHidden(fRect.top < window.innerHeight * 0.25);
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSubmenuOpen(false);
        setLangOpen(false);
        setMenuOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setSubmenuOpen(false);
        setLangOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("click", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("click", onClickOutside);
    };
  }, []);

  const effectiveTheme: "dark" | "light" = menuOpen
    ? isMobile
      ? "dark"
      : "light"
    : headerTheme;

  return (
    <header
      ref={headerRef}
      className={`header${isHiddenOnScroll ? " hidden" : ""}${footerHidden ? " footer-hidden" : ""}`}
      data-theme={effectiveTheme}
      data-open-menu={menuOpen ? "true" : undefined}
      data-open-submenu={submenuOpen ? "true" : undefined}
    >
      <div className="container header-menu">
        <div className="right col-span-3 flex items-center">
          <Link className="logo mask" aria-label="BAMBUK TRAVEL" href="/" />
          <div className={`font-medium langs${langOpen ? " show" : ""}`}>
            <button
              type="button"
              className="row selected"
              aria-expanded={langOpen}
              aria-label="Language: English"
              onClick={() => setLangOpen((prev) => !prev)}
            >
              <span className="link">EN</span>
              <span className="mask mask-arrow-tiny" />
            </button>
            <div className="row rest" inert={!langOpen}>
              <Link
                className="with-text link"
                hrefLang="uk"
                lang="uk"
                aria-label="Ukrainian"
                href="/uk"
                onClick={closeAllMenus}
              >
                <span data-text="UK" className="with-text-col">
                  UK
                </span>
              </Link>
            </div>
          </div>
        </div>

        <div className="main-menu col-span-9" id="main-menu">
          <div className={`font-medium langs${langOpen ? " show" : ""}`} style={{ display: isMobile ? "flex" : "none" }}>
            <button
              type="button"
              className="row selected"
              aria-expanded={langOpen}
              aria-label="Language: English"
              onClick={() => setLangOpen((prev) => !prev)}
            >
              <span className="link">EN</span>
              <span className="mask mask-arrow-tiny" />
            </button>
            <div className="row rest" inert={!langOpen}>
              <Link
                className="with-text link"
                hrefLang="uk"
                lang="uk"
                aria-label="Ukrainian"
                href="/uk"
                onClick={closeAllMenus}
              >
                <span data-text="UK" className="with-text-col">
                  UK
                </span>
              </Link>
            </div>
          </div>

          <nav className="menu font-medium" data-sub-open={submenuOpen ? "true" : undefined}>
            {HEADER_NAV.map((item) => {
              if (item.children) {
                return (
                  <div key={item.title} className={`submenu${submenuOpen ? " open" : ""}`}>
                    <button
                      type="button"
                      className="link with-text submenu-toggle"
                      aria-expanded={submenuOpen}
                      aria-controls="header-solutions-panel"
                      onClick={() => setSubmenuOpen((prev) => !prev)}
                    >
                      <span data-text={item.title} className="with-text-col">
                        {item.title}
                      </span>
                      <span className="mask mask-arrow-tiny" />
                      <span className="mask mask-arrow r" />
                    </button>
                    <div className="submenu-panel" id="header-solutions-panel" inert={!submenuOpen}>
                      <button
                        type="button"
                        className="submenu-back"
                        onClick={() => setSubmenuOpen(false)}
                      >
                        <span className="mask mask-arrow" />
                        Back
                      </button>
                      <ul role="list" className="submenu-list">
                        <li className="submenu-current link" aria-hidden="true">
                          Experiences
                        </li>
                        {item.children.map((sub) => (
                          <li key={sub.href}>
                            <Link
                              className="with-text link"
                              href={sub.href}
                              aria-current={pathname === sub.href ? "page" : undefined}
                              onClick={closeAllMenus}
                            >
                              <span data-text={sub.title} className="with-text-col">
                                {sub.title}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <button
                        type="button"
                        className="submenu-close"
                        aria-label="Close"
                        onClick={() => setSubmenuOpen(false)}
                      >
                        <span className="mask mask-close" />
                      </button>
                      <Link className="with-text submenu-explore" href={item.href} onClick={closeAllMenus}>
                        <span data-text="Explore our experiences" className="with-text-col">
                          Explore our experiences
                        </span>
                        <span className="mask mask-arrow r" />
                      </Link>
                    </div>
                  </div>
                );
              }
              return (
                <Link
                  key={item.title}
                  className="with-text link"
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                  onClick={closeAllMenus}
                >
                  <span data-text={item.title} className="with-text-col">
                    {item.title}
                  </span>
                </Link>
              );
            })}
          </nav>

          <ul role="list" className="socials">
            {SOCIAL_LINKS.map((soc, idx) => (
              <li key={soc.title} style={{ "--i": idx + 1 } as React.CSSProperties}>
                <a className="with-text link" rel="noopener noreferrer" target="_blank" href={soc.href}>
                  <span data-text={soc.title} className="with-text-col">
                    {soc.title}
                  </span>
                  <span className="mask mask-arrow-up" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <button
        type="button"
        className="burger"
        aria-label="Menu"
        aria-controls="main-menu"
        aria-expanded={menuOpen}
        onClick={() => {
          setMenuOpen((prev) => !prev);
          setSubmenuOpen(false);
        }}
      >
        <span />
        <span />
      </button>
    </header>
  );
}

"use client";
import React, { useEffect } from "react";
import styles from "./navBar.module.scss";
import { Icon } from "../icon/Icon";
import { LogoHexM } from "../logo/LogoHexM";
import { LanguageSwitch } from "../languageSwitch/LanguageSwitch";
import { useLocale } from "../i18n/LocaleProvider";
import Link from "next/link";

export default function NavBar() {
  const { t } = useLocale();
  const [hideNavBar, setHideNavBar] = React.useState(false);
  const [isNavExpanded, setIsNavExpanded] = React.useState(false);

  useEffect(() => {
    let prevScrollpos = window.scrollY;

    const hideAndShowNavBar = () => {
      const currentScrollPos = window.scrollY;
      if (prevScrollpos > currentScrollPos) {
        setHideNavBar(false);
      } else {
        setHideNavBar(true);
        setIsNavExpanded(false);
      }
      prevScrollpos = currentScrollPos;
    };

    window.addEventListener("scroll", hideAndShowNavBar, true);
    return () => window.removeEventListener("scroll", hideAndShowNavBar, true);
  }, []);

  const closeMenu = () => setIsNavExpanded(false);

  return (
    <nav className={hideNavBar ? styles.navBarHidden : styles.navBar}>
      <div className={styles.logoDiv}>
        <Link href="/" aria-label={t.nav.homeAriaLabel}>
          <LogoHexM size={44} className={styles.logo} />
        </Link>
      </div>

      <div className={styles.navActions}>
        <div
          className={
            isNavExpanded
              ? styles.navigationMenuExpanded
              : styles.navigationMenuHiden
          }
        >
          <ul>
            <li>
              <Link href="/#about" onClick={closeMenu}>
                {t.nav.about}
              </Link>
            </li>
            <li>
              <Link href="/#services" onClick={closeMenu}>
                {t.nav.services}
              </Link>
            </li>
            <li>
              <Link href="/#jobs" onClick={closeMenu}>
                {t.nav.work}
              </Link>
            </li>
            <li>
              <Link href="/#projects" onClick={closeMenu}>
                {t.nav.projects}
              </Link>
            </li>
            <li>
              <Link href="/#contact" onClick={closeMenu}>
                {t.nav.contact}
              </Link>
            </li>
          </ul>
        </div>

        <div className={styles.languageControl}>
          <LanguageSwitch onSelect={closeMenu} />
        </div>

        <button
          type="button"
          className={styles.hamburger}
          aria-label={t.nav.toggleMenuAriaLabel}
          onClick={() => {
            setIsNavExpanded(!isNavExpanded);
          }}
        >
          <Icon size="large" icon="menu"></Icon>
        </button>
      </div>
    </nav>
  );
}

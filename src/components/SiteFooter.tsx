"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const PRIMARY_LINKS = [
  { label: "Home", href: "/en" },
  { label: "Pantry", href: "/en/dispensa" },
  { label: "Production", href: "/en/produzione" },
  { label: "Experience", href: "/en/experience" },
  { label: "About", href: "/en/chi-siamo" },
];

export default function SiteFooter() {
  const pathname = usePathname();

  return (
    <footer className="site-footer">
      <div className="site-footer__container">
        <div className="site-footer__top">
          <div className="site-footer__logotipo-wrap">
            <img
              className="site-footer__logotipo"
              alt="logotipo"
              src="/assets/shared-4/01-logotipo.svg"
              width={1083}
              height={357}
            />
          </div>
        </div>

        <div className="site-footer__mid">
          <div className="site-footer__brand">
            <img
              className="site-footer__simbolo"
              alt="logo"
              src="/assets/shared-4/02-logo.svg"
              width={91}
              height={95}
            />
            <div className="site-footer__legal-info">
              <p className="site-footer__copyright">©2026 | Agrumea Farm</p>
              <p style={{ margin: 0 }}>Azienda Agricola Sebastiano Piazza</p>
              <p className="site-footer__vat">VAT IT01748040894</p>
            </div>
          </div>

          <nav className="site-footer__nav" aria-label="Footer">
            <ul className="site-footer__nav-list">
              {PRIMARY_LINKS.map((item) => {
                const isActive =
                  item.href === "/en"
                    ? pathname === "/en"
                    : pathname?.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      className={`site-footer__nav-link ${
                        isActive ? "site-footer__nav-link--active" : ""
                      }`}
                      aria-current={isActive ? "page" : undefined}
                      aria-label={item.label}
                      href={item.href}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <ul className="site-footer__nav-list">
              <li>
                <Link
                  className={`site-footer__nav-link ${
                    pathname === "/en/contatti" ? "site-footer__nav-link--active" : ""
                  }`}
                  aria-current={pathname === "/en/contatti" ? "page" : undefined}
                  aria-label="Contacts"
                  href="/en/contatti"
                >
                  Contacts
                </Link>
              </li>
              <li>
                <a
                  className="site-footer__nav-link"
                  aria-label="Shop"
                  href="https://www.riblo.it/agrumea-farm/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Shop
                </a>
              </li>
            </ul>
          </nav>

          <div className="site-footer__offices">
            <div className="site-footer__block">
              <p className="site-footer__label">Registered office</p>
              <div className="site-footer__address">
                <p style={{ margin: 0 }}>Via Generale Ameglio, 13</p>
                <p style={{ margin: 0 }}>95123 - Catania</p>
              </div>
            </div>

            <div className="site-footer__block">
              <p className="site-footer__label">Operational office</p>
              <div className="site-footer__address">
                <p style={{ margin: 0 }}>Seconda strada c.da piana s. Croce sn</p>
                <p style={{ margin: 0 }}>96014 - Floridia (SR)</p>
              </div>
            </div>
          </div>

          <div className="site-footer__social-contact">
            <div className="site-footer__block">
              <p className="site-footer__label">Follow us</p>
              <ul className="site-footer__social-list">
                <li>
                  <a
                    className="site-footer__nav-link"
                    aria-label="@instagram"
                    href="https://www.instagram.com/agrumea.farm/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    @instagram
                  </a>
                </li>
              </ul>
            </div>

            <div className="site-footer__cta">
              <div className="site-footer__cta-copy">
                <p style={{ margin: 0 }}>
                  Do you have a question or would you like to find out more about us?
                  Drop us a line, we’d be delighted to tell you all about Agrumea Farm.
                </p>
              </div>
              <a
                className="site-footer__email"
                aria-label="info@agrumeafarm.it"
                href="mailto:info@agrumeafarm.it"
              >
                info@agrumeafarm.it
              </a>
            </div>
          </div>
        </div>

        <div className="site-footer__bottom">
          <div className="site-footer__bottom-left">
            <Link className="site-footer__bottom-link" href="/en/privacy">
              Privacy &amp; Cookies
            </Link>
          </div>
          <a
            className="site-footer__bottom-link site-footer__bottom-link--credit"
            href="https://k95.it/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Designed by Studio K95
          </a>
        </div>
      </div>
    </footer>
  );
}

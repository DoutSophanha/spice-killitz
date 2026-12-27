"use client";

import { useState } from "react";
import SiteFooter from "@/components/SiteFooter";

export default function PrivacyClient() {
  const [modalOpen, setModalOpen] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);
  const [savedMsg, setSavedMsg] = useState(false);

  const handleSave = () => {
    setSavedMsg(true);
    setTimeout(() => {
      setSavedMsg(false);
      setModalOpen(false);
    }, 800);
  };

  return (
    <>
      <div className="legal">
        <div className="legal__inner" style={{ width: "100%", maxWidth: "736px" }}>
          {/* Part 36 */}
          <h1
            style={{
              color: "var(--c1)",
              fontFamily: "var(--f2)",
              fontSize: "32px",
              fontWeight: 400,
              lineHeight: "35.2px",
              margin: 0,
            }}
          >
            Privacy &amp; Cookie Policy
          </h1>

          {/* Part 37 */}
          <p
            style={{
              color: "var(--c1)",
              fontFamily: "var(--f1)",
              fontSize: "14px",
              lineHeight: "18.2px",
              opacity: 0.65,
              margin: "12px 0 0 0",
            }}
          >
            Last updated: 3 August 2026
          </p>

          {/* Part 38 */}
          <section style={{ marginTop: "clamp(2.25rem, 5vw, 3.25rem)" }}>
            <h2 className="legal__h2">1. Data controller</h2>
            <p className="legal__p">
              Azienda Agricola Sebastiano Piazza, Via Generale Ameglio, 13 —
              95123 Catania (CT), Italia — VAT / tax code 01748040894.
              <br />
              Contact for any request concerning your personal data:{" "}
              <a className="legal__link" href="mailto:info@agrumeafarm.it">
                info@agrumeafarm.it
              </a>
              .
            </p>
            <p className="legal__p legal__p--spaced">
              No Data Protection Officer (DPO) has been appointed, as it is not
              required in this case.
            </p>
          </section>

          {/* Part 39 */}
          <section style={{ marginTop: "clamp(2.25rem, 5vw, 3.25rem)" }}>
            <h2 className="legal__h2">2. What data we process</h2>
            <p className="legal__p">
              <strong>Browsing data.</strong> Web servers collect, for technical
              reasons, data such as IP address, browser type, and time of
              request. These are used only to deliver the site and to protect it
              from abuse, and are not used to identify you.
            </p>
            <p className="legal__p legal__p--spaced">
              <strong>Cookies.</strong> Small files stored in your browser,
              described in section 3.
            </p>
            <p className="legal__p legal__p--spaced">
              <strong>
                This site has no contact forms and no newsletter.
              </strong>{" "}
              If you write to us at the address above, we process the data you
              choose to include in your message, for the sole purpose of
              replying.
            </p>
          </section>

          {/* Part 40 */}
          <section style={{ marginTop: "clamp(2.25rem, 5vw, 3.25rem)" }}>
            <h2 className="legal__h2">3. Cookies used</h2>
            <div style={{ margin: "16px 0 0 0", overflow: "auto" }}>
              <table
                style={{
                  borderCollapse: "collapse",
                  fontSize: "14px",
                  lineHeight: "18.2px",
                  minWidth: "544px",
                  width: "100%",
                }}
              >
                <thead>
                  <tr>
                    <th className="legal__th">Name</th>
                    <th className="legal__th">Purpose</th>
                    <th className="legal__th">Category</th>
                    <th className="legal__th">Duration</th>
                    <th className="legal__th">Set by</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="legal__td">
                      <code className="legal__code">cc_cookie</code>
                    </td>
                    <td className="legal__td">
                      Stores your cookie choice, so you are not asked again at
                      every visit.
                    </td>
                    <td className="legal__td">Necessary</td>
                    <td className="legal__td">6 months</td>
                    <td className="legal__td">This site</td>
                  </tr>
                  <tr>
                    <td className="legal__td">
                      <code className="legal__code">_ga</code>
                    </td>
                    <td className="legal__td">
                      Distinguishes returning visitors for aggregate statistics.
                    </td>
                    <td className="legal__td">Analytics</td>
                    <td className="legal__td">13 months</td>
                    <td className="legal__td">Google</td>
                  </tr>
                  <tr>
                    <td className="legal__td">
                      <code className="legal__code">_ga_PNTJV1LQLZ</code>
                    </td>
                    <td className="legal__td">
                      Keeps the session state for the Google Analytics 4
                      property.
                    </td>
                    <td className="legal__td">Analytics</td>
                    <td className="legal__td">13 months</td>
                    <td className="legal__td">Google</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="legal__p" style={{ marginTop: "16px" }}>
              Analytics cookies are written <strong>only after your consent</strong>.
              Until then Google Analytics runs in a mode that stores nothing on
              your device and sends no identifiers.
            </p>
            <p className="legal__p legal__p--spaced">
              <button
                className="legal__cookie-btn"
                type="button"
                onClick={() => setModalOpen(true)}
              >
                Change your cookie preferences
              </button>
            </p>
          </section>

          {/* Part 41 */}
          <section style={{ marginTop: "clamp(2.25rem, 5vw, 3.25rem)" }}>
            <h2 className="legal__h2">4. Legal basis</h2>
            <p className="legal__p">
              Necessary cookies and browsing data: legitimate interest in
              operating and securing the site (Art. 6(1)(f) GDPR). Analytics
              cookies: your consent (Art. 6(1)(a) GDPR), which you can withdraw
              at any time with no effect on processing already carried out.
            </p>
          </section>

          {/* Part 42 */}
          <section style={{ marginTop: "clamp(2.25rem, 5vw, 3.25rem)" }}>
            <h2 className="legal__h2">5. Third parties</h2>
            <p className="legal__p">
              These providers may receive data, including your IP address, when
              you visit the site:
            </p>
            <ul
              style={{
                margin: "14.4px 0 16px 0",
                padding: "0 0 0 18.4px",
                lineHeight: "25.6px",
              }}
            >
              <li>
                <strong>Cloudflare, Inc.</strong> — hosting, CDN and site
                protection.
              </li>
              <li style={{ marginTop: "6.4px" }}>
                <strong>Prismic (Prismic SAS)</strong> — content and image
                delivery.
              </li>
              <li style={{ marginTop: "6.4px" }}>
                <strong>Adobe Inc.</strong> — web font delivery (Adobe Fonts /
                Typekit).
              </li>
              <li style={{ marginTop: "6.4px" }}>
                <strong>Google Ireland Ltd.</strong> — Google Analytics 4, only
                with your consent.
              </li>
            </ul>
            <p className="legal__p">
              <strong>Aruba S.p.A.</strong> is the registrar for the domain and
              the provider of our email service: it does not take part in your
              browsing of this site, but it processes the messages you send us
              at the address above.
            </p>
            <p className="legal__p legal__p--spaced">
              Some of these providers are based outside the European Union.
              Transfers take place under the safeguards set out in Chapter V
              GDPR, in particular the European Commission&apos;s Standard Contractual
              Clauses.
            </p>
          </section>

          {/* Part 43 */}
          <section style={{ marginTop: "clamp(2.25rem, 5vw, 3.25rem)" }}>
            <h2 className="legal__h2">6. Retention</h2>
            <p className="legal__p">
              Cookies are retained for the periods in the table above. Server
              logs are kept for the short time needed for security and
              diagnostics. Emails are kept as long as needed to handle your
              request.
            </p>
          </section>

          {/* Part 44 */}
          <section style={{ marginTop: "clamp(2.25rem, 5vw, 3.25rem)" }}>
            <h2 className="legal__h2">7. Your rights</h2>
            <p className="legal__p">
              You may request access, rectification, erasure, restriction or
              portability of your data, and object to processing, by writing to{" "}
              <a className="legal__link" href="mailto:info@agrumeafarm.it">
                info@agrumeafarm.it
              </a>
              .
            </p>
            <p className="legal__p legal__p--spaced">
              You also have the right to lodge a complaint with the Italian Data
              Protection Authority (
              <a
                className="legal__link"
                href="https://www.garanteprivacy.it/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Garante per la protezione dei dati personali
              </a>
              ).
            </p>
          </section>
        </div>
      </div>

      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Cookie preferences"
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(118, 37, 48, 0.55)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
            zIndex: 1000,
          }}
          onClick={() => setModalOpen(false)}
        >
          <div
            style={{
              backgroundColor: "var(--c3)",
              color: "var(--c1)",
              borderRadius: "var(--r4)",
              padding: "32px",
              maxWidth: "480px",
              width: "100%",
              boxShadow: "0 20px 60px rgba(0,0,0,0.2)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3
              style={{
                fontFamily: "var(--f2)",
                fontSize: "24px",
                fontWeight: 400,
                margin: "0 0 16px 0",
              }}
            >
              Cookie preferences
            </h3>
            <label
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "12px 0",
                borderBottom: "1px solid var(--c12)",
              }}
            >
              <span>Necessary cookies (always active)</span>
              <input type="checkbox" checked disabled />
            </label>
            <label
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "12px 0",
                borderBottom: "1px solid var(--c12)",
                cursor: "pointer",
              }}
            >
              <span>Analytics cookies (Google Analytics 4)</span>
              <input
                type="checkbox"
                checked={analyticsEnabled}
                onChange={(e) => setAnalyticsEnabled(e.target.checked)}
              />
            </label>
            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "12px",
                marginTop: "24px",
              }}
            >
              <button
                type="button"
                className="legal__cookie-btn"
                onClick={() => setModalOpen(false)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="legal__cookie-btn"
                style={{
                  backgroundColor: "var(--c1)",
                  color: "var(--c3)",
                }}
                onClick={handleSave}
              >
                {savedMsg ? "Saved" : "Save preferences"}
              </button>
            </div>
          </div>
        </div>
      )}

      <SiteFooter />

      <style jsx global>{`
        .legal {
          padding: clamp(132px, 13vw, 192px) clamp(20px, 4vw, 40px) clamp(80px, 9vw, 140px);
          width: 100%;
          display: flex;
          justify-content: center;
        }
        .legal__h2 {
          font-family: var(--f2);
          font-size: clamp(1.125rem, calc(1.085rem + 0.165vw), 1.25rem);
          font-weight: 400;
          line-height: 1.25;
          margin: 0 0 13.6px 0;
        }
        .legal__p {
          line-height: 25.6px;
          margin: 0;
        }
        .legal__p--spaced {
          margin-top: 14.4px;
        }
        .legal__link {
          color: var(--c2);
          cursor: pointer;
          text-underline-offset: 2px;
        }
        .legal__th {
          border-bottom: 1px solid var(--c12);
          font-weight: 600;
          padding: 11.2px 12px;
          text-align: left;
          white-space: nowrap;
          vertical-align: top;
        }
        .legal__td {
          border-bottom: 1px solid var(--c12);
          padding: 11.2px 12px;
          text-align: left;
          vertical-align: top;
        }
        .legal__code {
          font-family: var(--f3);
          font-size: 12.6px;
          line-height: 16.38px;
          word-break: break-all;
        }
        .legal__cookie-btn {
          background-color: var(--c4);
          border: 1px solid var(--c1);
          border-radius: var(--r2);
          color: var(--c1);
          cursor: pointer;
          font-family: var(--f1);
          font-size: 14px;
          line-height: 22.4px;
          padding: 10.4px 22.4px;
          text-align: center;
          transition: background 0.25s, color 0.25s;
        }
        .legal__cookie-btn:hover {
          background-color: var(--c1);
          color: var(--c3);
        }
      `}</style>
    </>
  );
}

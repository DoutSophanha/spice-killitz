"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import SplitHeading from "@/components/SplitHeading";
import {
  OrangeSvg,
  StrawberrySvg,
  OnionSvg,
  PearSvg,
  TomatoSvg,
  LemonSvg,
  EggplantSvg,
  BlackberrySvg,
  AlmondSvg,
  TangerineSvg,
  MandarinSvg,
} from "@/components/FruitSvgs";

const FRUITS = [
  { id: "f1", Comp: OrangeSvg, x: 76.69, y: 610.68, rot: 26.04, mult: 0.8358, aspect: "295 / 354" },
  { id: "f2", Comp: StrawberrySvg, x: 300.92, y: 681.81, rot: 89.48, mult: 0.578, aspect: "204 / 286" },
  { id: "f3", Comp: OnionSvg, x: -12.2, y: 452.68, rot: -43.05, mult: 0.7905, aspect: "279 / 327" },
  { id: "f4", Comp: PearSvg, x: 319.54, y: 412.12, rot: 48.34, mult: 0.786, aspect: "292 / 466" },
  { id: "f5", Comp: TomatoSvg, x: 138.02, y: 356.13, rot: 81.43, mult: 0.9378, aspect: "331 / 317" },
  { id: "f6", Comp: LemonSvg, x: 448.96, y: 644.82, rot: 21.47, mult: 0.7905, aspect: "279 / 277" },
  { id: "f7", Comp: EggplantSvg, x: 335.91, y: 72.55, rot: -0.75, mult: 1.2342, aspect: "495 / 692" },
  { id: "f8", Comp: BlackberrySvg, x: -89.42, y: 80, rot: 97.62, mult: 0.5468, aspect: "193 / 291" },
  { id: "f9", Comp: AlmondSvg, x: 498.42, y: 471.48, rot: -0.29, mult: 0.6092, aspect: "215 / 275" },
  { id: "f10", Comp: TangerineSvg, x: 169.99, y: 133.94, rot: -35.46, mult: 0.9548, aspect: "337 / 363" },
  { id: "f11", Comp: MandarinSvg, x: -8.6, y: 248.65, rot: 146.94, mult: 0.7735, aspect: "273 / 305" },
];

export default function ContattiClient() {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const stage = stageRef.current;
    if (!stage) return;

    const items = stage.querySelectorAll<HTMLElement>(".contatti__fruit");
    const ctx = gsap.context(() => {
      items.forEach((el, idx) => {
        const f = FRUITS[idx];
        gsap.fromTo(
          el,
          { x: f.x, y: f.y - 520, rotation: f.rot - 24, opacity: 0 },
          {
            x: f.x,
            y: f.y,
            rotation: f.rot,
            opacity: 1,
            duration: 1.05,
            delay: 0.08 * idx,
            ease: "bounce.out",
          }
        );
      });
    }, stage);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="contatti"
      style={{
        minHeight: "100dvh",
        position: "relative",
        overflow: "hidden",
        width: "100%",
      }}
    >
      {/* Part 34: Left geometric fruit stage */}
      <div ref={stageRef} className="contatti__stage" aria-hidden="true">
        {FRUITS.map((f) => {
          const Comp = f.Comp;
          return (
            <div
              key={f.id}
              className="contatti__fruit"
              style={{
                aspectRatio: f.aspect,
                width: `calc(clamp(152px, 16vw, 322px) * ${f.mult})`,
                transform: `translate(${f.x}px, ${f.y}px) rotate(${f.rot}deg)`,
              }}
            >
              <Comp className="contatti__svg" />
            </div>
          );
        })}
      </div>

      {/* Part 35: Right contact content */}
      <div className="contatti__container">
        <div className="contatti__grid">
          <div className="contatti__content">
            <SplitHeading
              as="h1"
              lines={["Contact"]}
              className="contatti__title"
              immediate
            />

            <h2 className="contatti__subtitle">
              Agrumea springs from the earth and thrives through connection.
            </h2>

            <div className="contatti__info-grid">
              <div className="contatti__info-col">
                <p className="product-meta__label">Registered office</p>
                <div className="contatti__addr">
                  <p style={{ margin: 0 }}>Via Generale Ameglio, 13</p>
                  <p style={{ margin: 0 }}>95123 - Catania</p>
                </div>
              </div>

              <div className="contatti__info-col">
                <p className="product-meta__label">Operational office</p>
                <div className="contatti__addr">
                  <p style={{ margin: 0 }}>
                    Seconda strada c.da piana s. Croce sn
                  </p>
                  <p style={{ margin: 0 }}>96014 - Floridia (SR)</p>
                </div>
              </div>

              <div className="contatti__info-col">
                <p className="product-meta__label">Follow us</p>
                <ul className="contatti__social-list">
                  <li>
                    <a
                      className="contatti__social-link"
                      href="https://www.instagram.com/agrumea.farm/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      @instagram
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="contatti__cta">
              <p className="contatti__cta-copy">
                Do you have a question or would you like to find out more about
                us? Drop us a line, we’d be delighted to tell you all about
                Agrumea Farm.
              </p>
              <a
                className="contatti__email"
                href="mailto:info@agrumeafarm.it"
              >
                info@agrumeafarm.it
              </a>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .contatti__stage {
          position: absolute;
          top: 0;
          left: 0;
          width: 633px;
          height: 100%;
          min-height: 862px;
          pointer-events: none;
          z-index: 1;
        }
        .contatti__fruit {
          position: absolute;
          top: 0;
          left: 0;
          pointer-events: none;
        }
        .contatti__svg {
          display: block;
          width: 100%;
          height: 100%;
        }
        .contatti__container {
          padding: 0 clamp(30px, 2vw, 40px);
          position: relative;
          width: 100%;
          z-index: 2;
        }
        .contatti__grid {
          column-gap: clamp(12px, 1.45vw, 30px);
          display: grid;
          grid-template-columns: repeat(12, minmax(0, 1fr));
        }
        .contatti__content {
          align-content: start;
          column-gap: clamp(12px, 1.45vw, 30px);
          display: grid;
          grid-column: 7 / -1;
          grid-template-columns: repeat(6, minmax(0, 1fr));
          padding: max(23vh, 146.225px) 0 40px 0;
          row-gap: 60px;
        }
        .contatti__title {
          color: var(--c2);
          font-family: var(--f2);
          font-size: clamp(4.1rem, calc(2.65rem + 5.95vw), 999999px);
          font-weight: 400;
          grid-column: 1 / -1;
          line-height: 1;
          margin: 0;
          text-transform: uppercase;
        }
        .contatti__subtitle {
          font-family: var(--f2);
          font-size: clamp(1.5rem, 2.25vw, 2.5rem);
          font-weight: 400;
          grid-column: 1 / span 4;
          line-height: 1.2;
          margin: 0;
        }
        .contatti__info-grid {
          display: grid;
          grid-column: 1 / -1;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          column-gap: clamp(12px, 1.45vw, 30px);
          row-gap: 40px;
        }
        .contatti__info-col {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .contatti__addr {
          line-height: 22.4px;
        }
        .contatti__social-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
          list-style: none;
          margin: 0;
          padding: 0;
        }
        .contatti__social-link {
          color: var(--c1);
          text-decoration: none;
          transition: color 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .contatti__social-link:hover {
          color: var(--c2);
        }
        .contatti__cta {
          display: flex;
          flex-direction: column;
          grid-column: 1 / span 4;
        }
        .contatti__cta-copy {
          line-height: 22.4px;
          margin: 0;
          max-width: 450px;
        }
        .contatti__email {
          color: var(--c2);
          display: block;
          line-height: 22.4px;
          margin: 20px 0 0 0;
          text-decoration: none;
        }
        @media (max-width: 1024px) {
          .contatti {
            display: flex;
            flex-direction: column-reverse;
          }
          .contatti__stage {
            position: relative;
            left: 50%;
            width: 633px;
            height: 440px;
            min-height: 360px;
            transform: translateX(-50%) scale(0.75);
            transform-origin: 50% 0%;
            margin-bottom: -100px;
          }
          .contatti__content {
            grid-column: 1 / -1;
            padding: 150px 0 32px 0;
            row-gap: 44px;
          }
          .contatti__subtitle,
          .contatti__cta {
            grid-column: 1 / -1;
          }
        }
        @media (max-width: 480px) {
          .contatti__stage {
            height: 360px;
            min-height: 280px;
            transform: translateX(-50%) scale(0.56);
            margin-bottom: -140px;
          }
          .contatti__content {
            grid-template-columns: 1fr;
            row-gap: 36px;
            padding: 132px 0 24px 0;
            text-align: center;
          }
          .contatti__title {
            font-size: clamp(2.8rem, 12vw, 4rem);
          }
          .contatti__info-grid {
            grid-template-columns: 1fr;
            row-gap: 28px;
          }
          .contatti__info-col {
            align-items: center;
          }
          .contatti__cta {
            align-items: center;
          }
        }
      `}</style>
    </section>
  );
}

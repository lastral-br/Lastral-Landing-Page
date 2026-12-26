import {
  Compass,
  Layers,
  MessageSquare,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { DARK_PILLARS } from "../data/lastralData";

const PILLAR_ICONS = [Compass, Sparkles, Layers, ShieldCheck, MessageSquare];

const VAULT_PATH_A =
  "M 15.00 31.24 A 3.00 3.00 0 0 1 15.88 29.12 L 29.12 15.88 A 3.00 3.00 0 0 1 31.24 15.00 L 37.00 15.00 A 3.00 3.00 0 0 1 40.00 18.00 L 40.00 77.00 A 3.00 3.00 0 0 0 43.00 80.00 L 67.00 80.00 A 3.00 3.00 0 0 1 70.00 83.00 L 70.00 102.00 A 3.00 3.00 0 0 1 67.00 105.00 L 31.24 105.00 A 3.00 3.00 0 0 1 29.12 104.12 L 15.88 90.88 A 3.00 3.00 0 0 1 15.00 88.76 Z";

const VAULT_PATH_B =
  "M 105.00 88.76 A 3.00 3.00 0 0 1 104.12 90.88 L 90.88 104.12 A 3.00 3.00 0 0 1 88.76 105.00 L 83.00 105.00 A 3.00 3.00 0 0 1 80.00 102.00 L 80.00 43.00 A 3.00 3.00 0 0 0 77.00 40.00 L 53.00 40.00 A 3.00 3.00 0 0 1 50.00 37.00 L 50.00 18.00 A 3.00 3.00 0 0 1 53.00 15.00 L 88.76 15.00 A 3.00 3.00 0 0 1 90.88 15.88 L 104.12 29.12 A 3.00 3.00 0 0 1 105.00 31.24 Z";

export function DarkAuthority() {
  return (
    <section
      id="padrao"
      className="dark-authority-section"
      aria-labelledby="dark-heading"
    >
      <div className="container dark-frame">
        <div className="dark-hero-band">
          <div className="dark-mark-atmosphere" aria-hidden="true" />

          <div className="dark-hero-copy">
            <p className="eyebrow eyebrow-dark blur-reveal">Padrão lastral</p>
            <h2 id="dark-heading" className="dark-title blur-reveal">
              Engenharia limpa para sua empresa crescer sem improviso.
            </h2>
            <p className="dark-subtitle blur-reveal">
              Da primeira página publicada até um software exclusivo, cada
              entrega nasce organizada para durar e acompanhar sua evolução.
            </p>
          </div>

          {/* Monumental upper silhouette of the Vault Bevel mark spanning edge to edge */}
          <div className="dark-mark-stage" aria-hidden="true">
            <svg
              className="dark-mark-svg"
              viewBox="12 12 96 42"
              preserveAspectRatio="xMidYMin meet"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                {/* Wide userSpaceOnUse bounds so Gaussian blurs never clip against the logo box */}
                <filter
                  id="lastralWideBloom"
                  filterUnits="userSpaceOnUse"
                  x="-60"
                  y="-60"
                  width="240"
                  height="240"
                >
                  <feGaussianBlur stdDeviation="7.5" />
                </filter>

                <filter
                  id="lastralBeamGlow"
                  filterUnits="userSpaceOnUse"
                  x="-60"
                  y="-60"
                  width="240"
                  height="240"
                >
                  <feGaussianBlur stdDeviation="1.4" result="b1" />
                  <feGaussianBlur stdDeviation="3.6" result="b2" />
                  <feMerge>
                    <feMergeNode in="b2" />
                    <feMergeNode in="b1" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>

                <linearGradient
                  id="lastralRimGrad"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.62" />
                  <stop offset="50%" stopColor="#2563EB" stopOpacity="0.34" />
                  <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.62" />
                </linearGradient>

                <linearGradient
                  id="lastralFillGrad"
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#0E1B36" stopOpacity="0.68" />
                  <stop offset="100%" stopColor="#070B14" stopOpacity="0.96" />
                </linearGradient>
              </defs>

              <path d={VAULT_PATH_A} fill="url(#lastralFillGrad)" />
              <path d={VAULT_PATH_B} fill="url(#lastralFillGrad)" />

              <path
                d={VAULT_PATH_A}
                fill="none"
                stroke="url(#lastralRimGrad)"
                strokeWidth="0.35"
              />
              <path
                d={VAULT_PATH_B}
                fill="none"
                stroke="url(#lastralRimGrad)"
                strokeWidth="0.35"
              />

              {/* Wide atmospheric bloom spreading far into the dark canvas without any box clip */}
              <g filter="url(#lastralWideBloom)" opacity="0.68">
                <path
                  className="vault-beam vault-beam-a-bloom"
                  d={VAULT_PATH_A}
                  fill="none"
                  stroke="#2563EB"
                  strokeWidth="3.8"
                  strokeLinecap="round"
                  pathLength={100}
                />
                <path
                  className="vault-beam vault-beam-b-bloom"
                  d={VAULT_PATH_B}
                  fill="none"
                  stroke="#2563EB"
                  strokeWidth="3.8"
                  strokeLinecap="round"
                  pathLength={100}
                />
              </g>

              {/* Sharp centered cyan halo + white core traveling along the bevels */}
              <g filter="url(#lastralBeamGlow)">
                <path
                  className="vault-beam vault-beam-a-halo"
                  d={VAULT_PATH_A}
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth="1.05"
                  strokeLinecap="round"
                  pathLength={100}
                />
                <path
                  className="vault-beam vault-beam-a-core"
                  d={VAULT_PATH_A}
                  fill="none"
                  stroke="#F0F9FF"
                  strokeWidth="0.45"
                  strokeLinecap="round"
                  pathLength={100}
                />
                <path
                  className="vault-beam vault-beam-b-halo"
                  d={VAULT_PATH_B}
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth="1.05"
                  strokeLinecap="round"
                  pathLength={100}
                />
                <path
                  className="vault-beam vault-beam-b-core"
                  d={VAULT_PATH_B}
                  fill="none"
                  stroke="#F0F9FF"
                  strokeWidth="0.45"
                  strokeLinecap="round"
                  pathLength={100}
                />
              </g>
            </svg>
          </div>

          <div className="dark-bottom-fade" aria-hidden="true" />
        </div>

        <div className="dark-pillars-grid">
          {DARK_PILLARS.map((item, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            return (
              <article key={item.title} className="dark-pillar blur-reveal">
                <Icon
                  size={20}
                  className="dark-pillar-icon"
                  aria-hidden="true"
                />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

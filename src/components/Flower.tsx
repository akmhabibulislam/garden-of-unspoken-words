import React, { useEffect, useId, useRef } from 'react';
import gsap from 'gsap';
import type { VisualFlowerSpecies } from '../types/story';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface FlowerProps {
  species: VisualFlowerSpecies;
  bloomed: boolean;
  illuminated?: boolean;
  size?: number;
  label?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  interactive?: boolean;
  className?: string;
  showStem?: boolean;
  suppressPulseRing?: boolean;
}

export const Flower: React.FC<FlowerProps> = ({
  species,
  bloomed,
  illuminated = false,
  size = 136,
  label,
  onClick,
  interactive = true,
  className = '',
  showStem = true,
  suppressPulseRing = false,
}) => {
  const uid = useId().replace(/:/g, '');
  const headRef = useRef<SVGGElement | null>(null);
  const prevBloomedRef = useRef<boolean>(bloomed);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const head = headRef.current;
    if (!head) return;

    const outerPetals = Array.from(head.querySelectorAll('.petal-outer'));
    const midPetals = Array.from(head.querySelectorAll('.petal-mid'));
    const innerPetals = Array.from(head.querySelectorAll('.petal-inner'));
    const stamens = Array.from(head.querySelectorAll('.flower-core'));
    const allParts = [...outerPetals, ...midPetals, ...innerPetals, ...stamens];

    const ctx = gsap.context(() => {
      if (reducedMotion || !bloomed) {
        if (outerPetals.length > 0) {
          gsap.set(outerPetals, {
            scale: bloomed ? 1 : 0.48,
            opacity: bloomed ? 1 : 0.72,
            transformOrigin: 'center center',
          });
        }
        if (midPetals.length > 0) {
          gsap.set(midPetals, {
            scale: bloomed ? 1 : 0.42,
            opacity: bloomed ? 1 : 0.78,
            transformOrigin: 'center center',
          });
        }
        if (innerPetals.length > 0) {
          gsap.set(innerPetals, {
            scale: bloomed ? 1 : 0.55,
            opacity: 1,
            transformOrigin: 'center center',
          });
        }
        if (stamens.length > 0) {
          gsap.set(stamens, {
            scale: bloomed ? 1 : 0.25,
            opacity: bloomed ? 1 : 0,
            transformOrigin: 'center center',
          });
        }
        return;
      }

      // Animate petal-by-petal unfolding only when transitioning into bloomed state
      if (bloomed && !prevBloomedRef.current) {
        const isEighth = species === 'eighth-crimson-rose';
        const tl = gsap.timeline();
        if (outerPetals.length > 0) {
          tl.to(outerPetals, {
            scale: 1,
            opacity: 1,
            duration: isEighth ? 1.35 : 0.95,
            stagger: isEighth ? 0.14 : 0.06,
            ease: isEighth ? 'power2.out' : 'back.out(1.4)',
            transformOrigin: 'center center',
          });
        }
        if (midPetals.length > 0) {
          tl.to(
            midPetals,
            {
              scale: 1,
              opacity: 1,
              duration: isEighth ? 1.15 : 0.85,
              stagger: isEighth ? 0.12 : 0.05,
              ease: 'power3.out',
              transformOrigin: 'center center',
            },
            isEighth ? '-=0.75' : '-=0.65',
          );
        }
        if (innerPetals.length > 0) {
          tl.to(
            innerPetals,
            {
              scale: 1,
              opacity: 1,
              duration: isEighth ? 1.0 : 0.75,
              stagger: isEighth ? 0.11 : 0.04,
              ease: 'power2.out',
              transformOrigin: 'center center',
            },
            isEighth ? '-=0.65' : '-=0.55',
          );
        }
        if (stamens.length > 0) {
          tl.to(
            stamens,
            {
              scale: 1,
              opacity: 1,
              duration: isEighth ? 0.9 : 0.6,
              ease: 'power2.out',
              transformOrigin: 'center center',
            },
            '-=0.45',
          );
        }
      } else if (bloomed && allParts.length > 0) {
        gsap.set(allParts, {
          scale: 1,
          opacity: 1,
          transformOrigin: 'center center',
        });
      }
    }, headRef);

    prevBloomedRef.current = bloomed;
    return () => ctx.revert();
  }, [bloomed, reducedMotion, species]);

  const glowPalette: Record<VisualFlowerSpecies, string> = {
    'red-rose': 'rgba(201, 52, 79, 0.52)',
    'eighth-crimson-rose': 'rgba(215, 183, 120, 0.44)',
    'white-lily': 'rgba(233, 221, 224, 0.45)',
    'pink-peony': 'rgba(232, 155, 176, 0.48)',
    'purple-lavender': 'rgba(166, 130, 214, 0.48)',
    'golden-sunflower': 'rgba(234, 184, 83, 0.56)',
    'blue-forget-me-not': 'rgba(114, 168, 232, 0.48)',
    'white-jasmine': 'rgba(215, 183, 120, 0.46)',
  };

  const renderBotanicalHead = () => {
    switch (species) {
      case 'red-rose':
        return (
          <g ref={headRef} transform="translate(80, 62)">
            {/* Outer guard petals */}
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <g key={`o-${deg}`} transform={`rotate(${deg})`}>
                <path
                  className="petal-outer"
                  d="M0,0 C-18,-10 -28,-30 -16,-44 C-6,-52 6,-52 16,-44 C28,-30 18,-10 0,0 Z"
                  fill={`url(#roseOuter-${uid})`}
                  stroke="#f0a8b4"
                  strokeOpacity="0.22"
                  strokeWidth="0.7"
                />
              </g>
            ))}
            {/* Mid cupped petals */}
            {[25, 97, 169, 241, 313].map((deg) => (
              <g key={`m-${deg}`} transform={`rotate(${deg})`}>
                <path
                  className="petal-mid"
                  d="M0,2 C-15,-7 -22,-24 -12,-34 C-4,-40 4,-40 12,-34 C22,-24 15,-7 0,2 Z"
                  fill={`url(#roseMid-${uid})`}
                  stroke="#f4bbc5"
                  strokeOpacity="0.28"
                  strokeWidth="0.6"
                />
              </g>
            ))}
            {/* Inner spiral petals */}
            {[0, 90, 180, 270].map((deg) => (
              <g key={`i-${deg}`} transform={`rotate(${deg + 15})`}>
                <path
                  className="petal-inner"
                  d="M0,2 C-10,-4 -14,-16 -6,-22 C0,-25 6,-22 10,-16 C14,-8 8,0 0,2 Z"
                  fill={`url(#roseInner-${uid})`}
                />
              </g>
            ))}
            <circle className="flower-core" cx="0" cy="-2" r="5" fill="#d7b778" opacity="0.85" />
            <circle className="flower-core" cx="0" cy="-2" r="2.2" fill="#fff0cc" />
          </g>
        );

      case 'eighth-crimson-rose':
        return (
          <g ref={headRef} transform="translate(80, 62)">
            {/* Dark velvet calyx sepals */}
            {[36, 108, 180, 252, 324].map((deg) => (
              <g key={`es-${deg}`} transform={`rotate(${deg})`}>
                <path
                  className="petal-outer"
                  d="M0,4 C-5,-12 -7,-30 0,-46 C7,-30 5,-12 0,4 Z"
                  fill="#173024"
                  stroke="#375f4b"
                  strokeOpacity="0.45"
                  strokeWidth="0.6"
                />
              </g>
            ))}
            {/* Pointed outer oxblood-crimson petals */}
            {[0, 72, 144, 216, 288].map((deg) => (
              <g key={`eo-${deg}`} transform={`rotate(${deg})`}>
                <path
                  className="petal-outer"
                  d="M0,2 C-16,-6 -24,-26 -14,-42 C-5,-48 0,-52 0,-52 C0,-52 5,-48 14,-42 C24,-26 16,-6 0,2 Z"
                  fill={`url(#eighthOuter-${uid})`}
                  stroke="#d7b778"
                  strokeOpacity="0.24"
                  strokeWidth="0.65"
                />
              </g>
            ))}
            {/* Sculpted mid velvet petals */}
            {[36, 108, 180, 252, 324].map((deg) => (
              <g key={`em-${deg}`} transform={`rotate(${deg})`}>
                <path
                  className="petal-mid"
                  d="M0,2 C-13,-4 -19,-20 -9,-33 C-3,-38 0,-41 0,-41 C0,-41 3,-38 9,-33 C19,-20 13,-4 0,2 Z"
                  fill={`url(#eighthMid-${uid})`}
                  stroke="#e39ba8"
                  strokeOpacity="0.28"
                  strokeWidth="0.55"
                />
              </g>
            ))}
            {/* Asymmetric inner spiral */}
            {[18, 108, 198, 288].map((deg) => (
              <g key={`ei-${deg}`} transform={`rotate(${deg})`}>
                <path
                  className="petal-inner"
                  d="M0,2 C-9,-3 -13,-14 -5,-22 C0,-26 5,-22 9,-15 C12,-7 7,0 0,2 Z"
                  fill={`url(#eighthInner-${uid})`}
                  stroke="#d7b778"
                  strokeOpacity="0.32"
                  strokeWidth="0.5"
                />
              </g>
            ))}
            {/* Whisper-thin antique gold heart */}
            <circle className="flower-core" cx="0" cy="-1" r="4.2" fill="#9c1b33" />
            <circle className="flower-core" cx="0" cy="-1" r="2.1" fill="#d7b778" opacity="0.9" />
          </g>
        );

      case 'white-lily':
        return (
          <g ref={headRef} transform="translate(80, 64)">
            {/* 3 Back broad petals */}
            {[0, 120, 240].map((deg) => (
              <g key={`lo-${deg}`} transform={`rotate(${deg})`}>
                <path
                  className="petal-outer"
                  d="M0,0 C-12,-14 -14,-34 0,-52 C14,-34 12,-14 0,0 Z"
                  fill={`url(#lilyPetal-${uid})`}
                  stroke="#d7b778"
                  strokeOpacity="0.25"
                  strokeWidth="0.7"
                />
                <path
                  className="petal-outer"
                  d="M0,-4 L0,-38"
                  stroke="#d8b9c2"
                  strokeOpacity="0.55"
                  strokeWidth="1"
                />
              </g>
            ))}
            {/* 3 Front arched petals */}
            {[60, 180, 300].map((deg) => (
              <g key={`lm-${deg}`} transform={`rotate(${deg})`}>
                <path
                  className="petal-mid"
                  d="M0,0 C-11,-14 -12,-33 0,-48 C12,-33 11,-14 0,0 Z"
                  fill={`url(#lilyInner-${uid})`}
                  stroke="#ffffff"
                  strokeOpacity="0.45"
                  strokeWidth="0.6"
                />
              </g>
            ))}
            {/* Stamens */}
            <g className="flower-core">
              {[-18, -8, 0, 8, 18].map((ang, idx) => (
                <g key={idx} transform={`rotate(${ang * 1.4})`}>
                  <line x1="0" y1="0" x2="0" y2="-18" stroke="#d7b778" strokeWidth="1" />
                  <ellipse cx="0" cy="-19" rx="2.3" ry="1.2" fill="#eab853" />
                </g>
              ))}
              <circle cx="0" cy="0" r="3.5" fill="#d7b778" />
            </g>
          </g>
        );

      case 'pink-peony':
        return (
          <g ref={headRef} transform="translate(80, 62)">
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <g key={`po-${deg}`} transform={`rotate(${deg})`}>
                <path
                  className="petal-outer"
                  d="M0,2 C-16,-6 -24,-24 -14,-39 C-4,-46 4,-44 14,-39 C24,-24 16,-6 0,2 Z"
                  fill={`url(#peonyOuter-${uid})`}
                  stroke="#fadde6"
                  strokeOpacity="0.28"
                  strokeWidth="0.7"
                />
              </g>
            ))}
            {[20, 80, 140, 200, 260, 320].map((deg) => (
              <g key={`pm-${deg}`} transform={`rotate(${deg})`}>
                <path
                  className="petal-mid"
                  d="M0,2 C-13,-5 -18,-20 -9,-31 C-2,-36 4,-35 9,-31 C18,-20 13,-5 0,2 Z"
                  fill={`url(#peonyMid-${uid})`}
                  stroke="#ffeef3"
                  strokeOpacity="0.35"
                  strokeWidth="0.6"
                />
              </g>
            ))}
            {[10, 100, 190, 280].map((deg) => (
              <g key={`pi-${deg}`} transform={`rotate(${deg})`}>
                <path
                  className="petal-inner"
                  d="M0,2 C-9,-4 -12,-14 -5,-20 C0,-22 5,-20 9,-14 C12,-7 7,0 0,2 Z"
                  fill="#f7cdd9"
                />
              </g>
            ))}
            <g className="flower-core">
              <circle cx="0" cy="0" r="6.5" fill="#eab853" opacity="0.9" />
              {[0, 60, 120, 180, 240, 300].map((d) => (
                <circle
                  key={d}
                  cx={Math.cos((d * Math.PI) / 180) * 5.2}
                  cy={Math.sin((d * Math.PI) / 180) * 5.2}
                  r="1.6"
                  fill="#fff1c4"
                />
              ))}
            </g>
          </g>
        );

      case 'purple-lavender':
        return (
          <g ref={headRef} transform="translate(80, 68)">
            {/* Secondary delicate side spike */}
            <path d="M-2,24 Q-16,0 -22,-28" stroke="#315843" strokeWidth="1.6" fill="none" />
            <path d="M2,20 Q16,-2 20,-24" stroke="#315843" strokeWidth="1.6" fill="none" />
            {/* Main & side floral whorls */}
            {[
              { x: 0, y: -44, s: 0.72, cls: 'petal-inner' },
              { x: -4, y: -34, s: 0.85, cls: 'petal-mid' },
              { x: 4, y: -34, s: 0.85, cls: 'petal-mid' },
              { x: -6, y: -23, s: 0.95, cls: 'petal-outer' },
              { x: 6, y: -23, s: 0.95, cls: 'petal-outer' },
              { x: 0, y: -26, s: 1, cls: 'petal-mid' },
              { x: -6, y: -12, s: 1, cls: 'petal-outer' },
              { x: 6, y: -12, s: 1, cls: 'petal-outer' },
              { x: 0, y: -14, s: 1.05, cls: 'petal-mid' },
              { x: -5, y: -1, s: 0.95, cls: 'petal-outer' },
              { x: 5, y: -1, s: 0.95, cls: 'petal-outer' },
              // Side spike florets
              { x: -22, y: -28, s: 0.78, cls: 'petal-mid' },
              { x: -18, y: -18, s: 0.84, cls: 'petal-outer' },
              { x: -14, y: -8, s: 0.82, cls: 'petal-outer' },
              { x: 20, y: -24, s: 0.76, cls: 'petal-mid' },
              { x: 16, y: -14, s: 0.82, cls: 'petal-outer' },
            ].map((f, idx) => (
              <ellipse
                key={idx}
                className={f.cls}
                cx={f.x}
                cy={f.y}
                rx={4.6 * f.s}
                ry={6.8 * f.s}
                fill={idx % 2 === 0 ? `url(#lavGrad-${uid})` : '#b995eb'}
                stroke="#e5d5fb"
                strokeOpacity="0.3"
                strokeWidth="0.5"
              />
            ))}
            <circle className="flower-core" cx="0" cy="-22" r="2.2" fill="#f2dfab" opacity="0.8" />
          </g>
        );

      case 'golden-sunflower':
        return (
          <g ref={headRef} transform="translate(80, 62)">
            {/* Outer ring of 16 golden ray petals */}
            {Array.from({ length: 16 }).map((_, i) => (
              <g key={`so-${i}`} transform={`rotate(${i * 22.5})`}>
                <path
                  className="petal-outer"
                  d="M0,-12 C-5,-22 -6,-36 0,-49 C6,-36 5,-22 0,-12 Z"
                  fill={`url(#sunOuter-${uid})`}
                  stroke="#ffe9a6"
                  strokeOpacity="0.35"
                  strokeWidth="0.5"
                />
              </g>
            ))}
            {/* Offset inner ray ring */}
            {Array.from({ length: 16 }).map((_, i) => (
              <g key={`sm-${i}`} transform={`rotate(${i * 22.5 + 11.25})`}>
                <path
                  className="petal-mid"
                  d="M0,-12 C-4,-20 -4.5,-32 0,-42 C4.5,-32 4,-20 0,-12 Z"
                  fill="#f3c865"
                />
              </g>
            ))}
            {/* Rich velvet umber center */}
            <circle className="petal-inner" cx="0" cy="0" r="16" fill={`url(#sunCenter-${uid})`} />
            <g className="flower-core">
              <circle cx="0" cy="0" r="12.5" fill="none" stroke="#d7b778" strokeOpacity="0.45" strokeDasharray="2 3" />
              {[0, 45, 90, 135, 180, 225, 270, 315].map((d) => (
                <circle
                  key={d}
                  cx={Math.cos((d * Math.PI) / 180) * 6.5}
                  cy={Math.sin((d * Math.PI) / 180) * 6.5}
                  r="1.2"
                  fill="#eab853"
                />
              ))}
            </g>
          </g>
        );

      case 'blue-forget-me-not': {
        const clusters = [
          { cx: 0, cy: -16, s: 1.05 },
          { cx: -22, cy: 4, s: 0.88 },
          { cx: 22, cy: 6, s: 0.88 },
        ];
        return (
          <g ref={headRef} transform="translate(80, 64)">
            <path d="M0,18 Q-12,10 -22,4" stroke="#2c5240" strokeWidth="1.6" fill="none" />
            <path d="M0,18 Q12,11 22,6" stroke="#2c5240" strokeWidth="1.6" fill="none" />
            {clusters.map((c, ci) => (
              <g key={ci} transform={`translate(${c.cx}, ${c.cy}) scale(${c.s})`}>
                {[0, 72, 144, 216, 288].map((deg) => (
                  <g key={deg} transform={`rotate(${deg})`}>
                    <circle
                      className={ci === 0 ? 'petal-mid' : 'petal-outer'}
                      cx="0"
                      cy="-10"
                      r="7.8"
                      fill={`url(#forgetGrad-${uid})`}
                      stroke="#dceeff"
                      strokeOpacity="0.42"
                      strokeWidth="0.6"
                    />
                  </g>
                ))}
                <circle className="flower-core" cx="0" cy="0" r="4.2" fill="#f4d47c" />
                <circle className="flower-core" cx="0" cy="0" r="1.8" fill="#fff7da" />
              </g>
            ))}
          </g>
        );
      }

      case 'white-jasmine': {
        const blossoms = [
          { cx: 0, cy: -14, s: 1.05, rot: 0 },
          { cx: -21, cy: 6, s: 0.82, rot: 22 },
          { cx: 21, cy: 4, s: 0.85, rot: -18 },
        ];
        return (
          <g ref={headRef} transform="translate(80, 64)">
            <path d="M0,20 Q-12,12 -21,6" stroke="#2f5642" strokeWidth="1.5" fill="none" />
            <path d="M0,20 Q12,11 21,4" stroke="#2f5642" strokeWidth="1.5" fill="none" />
            {blossoms.map((b, bi) => (
              <g key={bi} transform={`translate(${b.cx}, ${b.cy}) rotate(${b.rot}) scale(${b.s})`}>
                {[0, 72, 144, 216, 288].map((deg) => (
                  <g key={deg} transform={`rotate(${deg})`}>
                    <path
                      className={bi === 0 ? 'petal-mid' : 'petal-outer'}
                      d="M0,0 C-5,-7 -6,-19 0,-26 C6,-19 5,-7 0,0 Z"
                      fill={`url(#jasGrad-${uid})`}
                      stroke="#ffffff"
                      strokeOpacity="0.5"
                      strokeWidth="0.5"
                    />
                  </g>
                ))}
                <circle className="flower-core" cx="0" cy="0" r="3.4" fill="#d7b778" />
                <circle className="flower-core" cx="0" cy="0" r="1.4" fill="#fff8df" />
              </g>
            ))}
          </g>
        );
      }
    }
  };

  const svgContent = (
    <svg
      width={size}
      height={showStem ? size * 1.18 : size}
      viewBox={showStem ? '0 0 160 190' : '12 4 136 126'}
      className="overflow-visible select-none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`roseOuter-${uid}`} cx="50%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#b92944" />
          <stop offset="65%" stopColor="#6c0f24" />
          <stop offset="100%" stopColor="#350713" />
        </radialGradient>
        <radialGradient id={`roseMid-${uid}`} cx="45%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#de4f69" />
          <stop offset="70%" stopColor="#89162f" />
          <stop offset="100%" stopColor="#460918" />
        </radialGradient>
        <radialGradient id={`roseInner-${uid}`} cx="45%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#f0788d" />
          <stop offset="80%" stopColor="#9e1b37" />
          <stop offset="100%" stopColor="#580c1f" />
        </radialGradient>

        <radialGradient id={`eighthOuter-${uid}`} cx="50%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#8e132b" />
          <stop offset="60%" stopColor="#4a0716" />
          <stop offset="100%" stopColor="#1b0208" />
        </radialGradient>
        <radialGradient id={`eighthMid-${uid}`} cx="45%" cy="28%" r="70%">
          <stop offset="0%" stopColor="#b51c39" />
          <stop offset="65%" stopColor="#5e0a1c" />
          <stop offset="100%" stopColor="#26030b" />
        </radialGradient>
        <radialGradient id={`eighthInner-${uid}`} cx="45%" cy="25%" r="72%">
          <stop offset="0%" stopColor="#d13853" />
          <stop offset="75%" stopColor="#720d22" />
          <stop offset="100%" stopColor="#32050f" />
        </radialGradient>

        <linearGradient id={`lilyPetal-${uid}`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#d9cdd3" />
          <stop offset="55%" stopColor="#f4eef1" />
          <stop offset="100%" stopColor="#ffffff" />
        </linearGradient>
        <linearGradient id={`lilyInner-${uid}`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#e8dce1" />
          <stop offset="60%" stopColor="#faf6f8" />
          <stop offset="100%" stopColor="#ffffff" />
        </linearGradient>

        <radialGradient id={`peonyOuter-${uid}`} cx="50%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#eeadc0" />
          <stop offset="75%" stopColor="#bd617d" />
          <stop offset="100%" stopColor="#773248" />
        </radialGradient>
        <radialGradient id={`peonyMid-${uid}`} cx="50%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#fbd5e0" />
          <stop offset="80%" stopColor="#dc809b" />
          <stop offset="100%" stopColor="#9b435e" />
        </radialGradient>

        <linearGradient id={`lavGrad-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#cfb6f8" />
          <stop offset="65%" stopColor="#8e65cf" />
          <stop offset="100%" stopColor="#533285" />
        </linearGradient>

        <linearGradient id={`sunOuter-${uid}`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#b87616" />
          <stop offset="55%" stopColor="#eab853" />
          <stop offset="100%" stopColor="#fce49c" />
        </linearGradient>
        <radialGradient id={`sunCenter-${uid}`} cx="45%" cy="40%" r="65%">
          <stop offset="0%" stopColor="#5b341c" />
          <stop offset="75%" stopColor="#2e180b" />
          <stop offset="100%" stopColor="#1b0d05" />
        </radialGradient>

        <radialGradient id={`forgetGrad-${uid}`} cx="50%" cy="40%" r="65%">
          <stop offset="0%" stopColor="#b5d8ff" />
          <stop offset="60%" stopColor="#5d9be6" />
          <stop offset="100%" stopColor="#3563a8" />
        </radialGradient>

        <linearGradient id={`jasGrad-${uid}`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#ddd2c2" />
          <stop offset="55%" stopColor="#f9f5ee" />
          <stop offset="100%" stopColor="#ffffff" />
        </linearGradient>

        <linearGradient id={`stemGrad-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3b6851" />
          <stop offset="100%" stopColor="#152b20" />
        </linearGradient>
      </defs>

      {/* Ambient halo behind flower */}
      <circle
        cx="80"
        cy="64"
        r={bloomed || illuminated ? 56 : 36}
        fill={glowPalette[species]}
        opacity={illuminated ? 0.52 : bloomed ? 0.34 : 0.16}
        style={{ filter: 'blur(18px)', transition: 'all 0.8s ease' }}
      />

      {/* Stem & leaves */}
      {showStem && (
        <g>
          <path
            d="M80,74 Q76,125 81,182"
            stroke={`url(#stemGrad-${uid})`}
            strokeWidth="3.6"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M78,125 C60,115 48,122 44,132 C58,136 69,134 78,125 Z"
            fill="#234836"
            stroke="#5b8b72"
            strokeOpacity="0.28"
            strokeWidth="0.6"
          />
          <path
            d="M79,144 C97,134 108,140 113,150 C99,154 88,152 79,144 Z"
            fill="#1e3e2f"
            stroke="#5b8b72"
            strokeOpacity="0.24"
            strokeWidth="0.6"
          />
        </g>
      )}

      {/* Botanical flower head */}
      {renderBotanicalHead()}
    </svg>
  );

  if (!interactive) {
    return <div className={`inline-flex items-center justify-center ${className}`}>{svgContent}</div>;
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`group relative inline-flex cursor-pointer flex-col items-center justify-center rounded-full border-0 bg-transparent p-2 transition-transform duration-500 hover:scale-105 focus-visible:outline-none ${className}`}
    >
      <div className="relative flex items-center justify-center">
        {!bloomed && !suppressPulseRing && (
          <span
            aria-hidden="true"
            className="glow-pulse pointer-events-none absolute h-16 w-16 rounded-full border border-[#D7B778]/35"
          />
        )}
        {svgContent}
      </div>
    </button>
  );
};

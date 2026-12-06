import React, { useEffect, useRef } from 'react';
import type { FlowerData, FlowerSpecies } from '../types/story';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Flower } from './Flower';

interface FlowerGardenProps {
  flowers: FlowerData[];
  bloomedIds: FlowerSpecies[];
  activeId: FlowerSpecies | null;
  onSelectFlower: (flower: FlowerData, e: React.MouseEvent<HTMLButtonElement>) => void;
  eighthUnlocked?: boolean;
  eighthDiscovered?: boolean;
  eighthActive?: boolean;
  onSelectEighth?: () => void;
  onEighthAmbientSparkle?: (coords: { x: number; y: number }) => void;
}

export const FlowerGarden: React.FC<FlowerGardenProps> = ({
  flowers,
  bloomedIds,
  activeId,
  onSelectFlower,
  eighthUnlocked = false,
  eighthDiscovered = false,
  eighthActive = false,
  onSelectEighth,
  onEighthAmbientSparkle,
}) => {
  const desktopEighthRef = useRef<HTMLDivElement | null>(null);
  const mobileEighthRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!eighthUnlocked || eighthActive || reducedMotion || !onEighthAmbientSparkle) return;

    const emitParticle = () => {
      const desktopEl = desktopEighthRef.current;
      const mobileEl = mobileEighthRef.current;
      const target =
        desktopEl && desktopEl.offsetParent !== null
          ? desktopEl
          : mobileEl && mobileEl.offsetParent !== null
            ? mobileEl
            : null;
      if (!target) return;
      const rect = target.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      onEighthAmbientSparkle({
        x: (rect.left + rect.width * 0.5) / window.innerWidth,
        y: (rect.top + rect.height * 0.35) / window.innerHeight,
      });
    };

    const initialTimer = window.setTimeout(emitParticle, 1400);
    const interval = window.setInterval(emitParticle, 3600);
    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(interval);
    };
  }, [eighthUnlocked, eighthActive, reducedMotion, onEighthAmbientSparkle]);

  const renderHiddenEighthRose = (size: number) => {
    if (!eighthUnlocked) {
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none select-none opacity-[0.08] brightness-50 saturate-50 transition-opacity duration-1000"
        >
          <Flower
            species="eighth-crimson-rose"
            bloomed={false}
            interactive={false}
            size={size}
            suppressPulseRing
          />
        </div>
      );
    }

    return (
      <div className="relative flex items-center justify-center">
        {/* Very faint golden glow appearing once unlocked */}
        <span
          aria-hidden="true"
          className={`${reducedMotion ? '' : 'glow-pulse'} pointer-events-none absolute h-20 w-20 rounded-full`}
          style={{
            background:
              'radial-gradient(circle, rgba(215, 183, 120, 0.24) 0%, rgba(142, 19, 43, 0.14) 55%, transparent 78%)',
            filter: 'blur(8px)',
          }}
        />
        <button
          type="button"
          onClick={onSelectEighth}
          aria-label="A quiet crimson rose in the shadows"
          className="relative flex min-h-[52px] min-w-[52px] cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-1 opacity-75 transition-all duration-700 hover:scale-105 hover:opacity-100 focus-visible:outline-none"
        >
          <Flower
            species="eighth-crimson-rose"
            bloomed={eighthDiscovered}
            illuminated={eighthDiscovered}
            interactive={false}
            size={size}
            suppressPulseRing
          />
        </button>
      </div>
    );
  };

  return (
    <div className="relative w-full">
      {/* Desktop / Tablet: Organic enchanted clearing layout */}
      <div className="relative mx-auto hidden h-[390px] w-full max-w-4xl md:block lg:h-[430px]">
        {/* Soft moonlit garden path glow on ground */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[10%] bottom-4 h-32 rounded-full"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(215, 183, 120, 0.08) 0%, rgba(48, 13, 27, 0.25) 52%, transparent 78%)',
          }}
        />
        {flowers.map((flower) => {
          const isBloomed = bloomedIds.includes(flower.id);
          const isActive = activeId === flower.id;

          return (
            <div
              key={flower.id}
              className="absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-500"
              style={{
                left: `${flower.position.x}%`,
                top: `${flower.position.y}%`,
                zIndex: isActive ? 30 : Math.round(flower.position.y),
              }}
            >
              <div className="flex flex-col items-center">
                <Flower
                  species={flower.id}
                  bloomed={isBloomed}
                  illuminated={isActive}
                  size={Math.round(122 * flower.position.scale)}
                  label={`${flower.name}, ${isBloomed ? 'already open, tap to read' : 'tap to open'}`}
                  onClick={(e) => onSelectFlower(flower, e)}
                />
                <span
                  className={`-mt-2 rounded-full px-2.5 py-0.5 font-sans text-[11px] tracking-[0.14em] uppercase transition-all duration-300 ${
                    isActive
                      ? 'border border-[#D7B778]/70 bg-[#300D1B]/90 text-[#EAD4A6]'
                      : isBloomed
                        ? 'bg-[#080B18]/75 text-[#D7B778]/90'
                        : 'bg-[#080B18]/60 text-[#E9DDE0]/70'
                  }`}
                >
                  {flower.name}
                  {isBloomed ? ' ✦' : ''}
                </span>
              </div>
            </div>
          );
        })}

        {/* Subtle hidden eighth crimson rose tucked into the shadow edge */}
        <div
          ref={desktopEighthRef}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: '94%', top: '47%', zIndex: 25 }}
        >
          {renderHiddenEighthRose(76)}
        </div>
      </div>

      {/* Mobile: Clean responsive staggered garden grid with generous touch targets */}
      <div className="relative md:hidden">
        <div className="grid grid-cols-2 gap-x-3 gap-y-5 px-2 sm:grid-cols-3">
          {flowers.map((flower, idx) => {
            const isBloomed = bloomedIds.includes(flower.id);
            const isActive = activeId === flower.id;
            const isLastOdd = idx === flowers.length - 1;

            return (
              <div
                key={flower.id}
                className={`flex flex-col items-center ${isLastOdd ? 'col-span-2 sm:col-span-1' : ''}`}
              >
                <Flower
                  species={flower.id}
                  bloomed={isBloomed}
                  illuminated={isActive}
                  size={104}
                  label={`${flower.name}, ${isBloomed ? 'already open, tap to read' : 'tap to open'}`}
                  onClick={(e) => onSelectFlower(flower, e)}
                />
                <span
                  className={`-mt-2 rounded-full px-2.5 py-0.5 text-center font-sans text-[10px] tracking-[0.12em] uppercase ${
                    isActive
                      ? 'border border-[#D7B778]/70 bg-[#300D1B]/90 text-[#EAD4A6]'
                      : isBloomed
                        ? 'bg-[#080B18]/75 text-[#D7B778]/90'
                        : 'bg-[#080B18]/65 text-[#E9DDE0]/70'
                  }`}
                >
                  {flower.name}
                  {isBloomed ? ' ✦' : ''}
                </span>
              </div>
            );
          })}
        </div>

        {/* Subtle hidden eighth crimson rose tucked quietly at the lower shadow edge on mobile */}
        <div
          ref={mobileEighthRef}
          className="mt-2 flex justify-end pr-5"
        >
          {renderHiddenEighthRose(68)}
        </div>
      </div>
    </div>
  );
};

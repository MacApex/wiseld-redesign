import { useState } from 'react';
import { Compass, Gauge } from '@phosphor-icons/react';
import { COCKPIT_HOTSPOTS } from '../data/catalog';
import { getCopy } from '../data/i18n';
import { useStore } from '../context/StoreContext';

export function CockpitInspector() {
  const { lang } = useStore();
  const copy = getCopy(lang);
  const [activeId, setActiveId] = useState<string>(COCKPIT_HOTSPOTS[2].id);

  const activeSpot =
    COCKPIT_HOTSPOTS.find((spot) => spot.id === activeId) ?? COCKPIT_HOTSPOTS[0];

  return (
    <section
      id="cockpit"
      className="border-t border-white/[0.08] bg-[#0A0B0D] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F4F5F7] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
            {copy.cockpit.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A6ACB8] sm:text-lg">
            {copy.cockpit.sub}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-xl border border-white/[0.09] bg-[#0D0F13]">
              <div className="relative aspect-[16/10] w-full">
                <img
                  src="./media/handlebar-cockpit.jpg"
                  alt={
                    lang === 'en'
                      ? 'WISELD handlebar cockpit with thumb throttle, brake lever, mode switch, and 2.4-inch OLED display'
                      : 'WISELD 车把驾驶舱实景，包含拇指油门、电子手刹、驱控开关与 2.4 寸 OLED 仪表'
                  }
                  loading="lazy"
                  width={1600}
                  height={1000}
                  className="block h-full w-full object-cover"
                />

                {COCKPIT_HOTSPOTS.map((spot) => {
                  const isActive = spot.id === activeSpot.id;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setActiveId(spot.id)}
                      aria-pressed={isActive}
                      aria-label={`${spot.code}: ${spot.title[lang]}`}
                      style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                      className={`group absolute flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full font-mono-tech text-xs font-semibold transition-transform focus-visible:outline-2 focus-visible:outline-[#FF4D00] focus-visible:outline-offset-2 sm:h-10 sm:w-10 ${
                        isActive
                          ? 'z-20 scale-105 bg-[#FF4D00] text-[#0A0B0D] shadow-[0_0_0_3px_rgba(10,11,13,0.85)]'
                          : 'z-10 border border-white/30 bg-[#121418]/90 text-[#F4F5F7] hover:scale-105 hover:border-[#FF4D00] hover:bg-[#1A1D24]'
                      }`}
                    >
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="hotspot-pulse pointer-events-none absolute inset-0 rounded-full bg-[#FF4D00]/50"
                        />
                      )}
                      <span className="relative z-10">{spot.code}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              role="group"
              aria-label={lang === 'en' ? 'Handlebar control selector' : '车把控制项切换'}
              className="mt-4 flex flex-wrap gap-2"
            >
              {COCKPIT_HOTSPOTS.map((spot) => {
                const isActive = spot.id === activeSpot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveId(spot.id)}
                    aria-pressed={isActive}
                    className={`btn-tactile inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium ${
                      isActive
                        ? 'border-[#FF4D00] bg-[#FF4D00]/14 text-[#F4F5F7]'
                        : 'border-white/[0.09] bg-[#121418] text-[#A6ACB8] hover:border-white/25 hover:text-[#F4F5F7]'
                    }`}
                  >
                    <span
                      className={`inline-flex h-5 w-5 items-center justify-center rounded font-mono-tech text-[11px] font-semibold ${
                        isActive
                          ? 'bg-[#FF4D00] text-[#0A0B0D]'
                          : 'bg-[#1A1D24] text-[#D6DAE2]'
                      }`}
                    >
                      {spot.code}
                    </span>
                    <span className="truncate max-w-[180px]">{spot.title[lang]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-4 lg:col-span-5">
            <div className="tech-grid-surface rounded-xl border border-white/[0.12] bg-[#07080A] p-6">
              <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] pb-3.5">
                <span className="font-mono-tech text-xs font-medium text-[#A6ACB8]">
                  {copy.cockpit.oledHeader}
                </span>

                <div
                  className="flex items-center gap-2"
                  aria-label={lang === 'en' ? 'Battery charge 5 of 5 bars' : '电池电量 5 格满电'}
                >
                  <span className="font-mono-tech text-[11px] text-[#A6ACB8]">36V</span>
                  <div className="flex items-center gap-0.5 rounded border border-white/20 p-0.5">
                    {[0, 1, 2, 3, 4].map((bar) => (
                      <span
                        key={bar}
                        className="h-3 w-1.5 rounded-[1px] bg-emerald-400"
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-end justify-between gap-4">
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-5xl font-semibold tracking-tight text-[#F4F5F7] tabular-nums">
                    {activeSpot.telemetrySpeed}
                  </span>
                  <span className="font-mono-tech text-xs text-[#7C8391]">MPH</span>
                </div>

                <span className="rounded-md border border-[#FF4D00]/35 bg-[#FF4D00]/14 px-2.5 py-1 font-mono-tech text-xs font-semibold text-[#FF4D00]">
                  {activeSpot.telemetryGear}
                </span>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/[0.08] pt-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#FF4D00]" aria-hidden="true" />
                  <span className="font-mono-tech text-xs text-[#D6DAE2]">
                    {activeSpot.telemetryMode[lang]}
                  </span>
                </div>
                <span className="font-mono-tech text-xs text-[#7C8391]">
                  PIN {activeSpot.code}
                </span>
              </div>
            </div>

            <div className="rounded-xl border border-white/[0.09] bg-[#121418] p-6">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FF4D00] font-mono-tech text-sm font-semibold text-[#0A0B0D]">
                  {activeSpot.code}
                </span>
                <h3 className="font-display text-xl font-semibold text-[#F4F5F7]">
                  {activeSpot.title[lang]}
                </h3>
              </div>

              <div className="mt-5 space-y-3">
                <div className="rounded-lg border border-white/[0.08] bg-[#1A1D24]/70 p-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#F4F5F7]">
                    <Gauge size={18} weight="bold" className="text-[#FF4D00]" aria-hidden="true" />
                    <span>{copy.cockpit.ridingLabel}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#A6ACB8]">
                    {activeSpot.ridingAction[lang]}
                  </p>
                </div>

                <div className="rounded-lg border border-white/[0.08] bg-[#1A1D24]/70 p-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#F4F5F7]">
                    <Compass size={18} weight="bold" className="text-[#A6ACB8]" aria-hidden="true" />
                    <span>{copy.cockpit.towingLabel}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#A6ACB8]">
                    {activeSpot.towingAction[lang]}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

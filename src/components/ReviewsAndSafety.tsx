import { useEffect, useState } from 'react';
import {
  CheckCircle,
  DownloadSimple,
  FileText,
  Pause,
  Play,
  ShieldCheck,
} from '@phosphor-icons/react';
import { CERTIFICATIONS, REVIEWS } from '../data/catalog';
import { getCopy } from '../data/i18n';
import { useStore } from '../context/StoreContext';

export function ReviewsAndSafety() {
  const { lang } = useStore();
  const copy = getCopy(lang);
  const [isMarqueePlaying, setIsMarqueePlaying] = useState(true);
  const [selectedManual, setSelectedManual] = useState<string | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setIsMarqueePlaying(false);
    }
  }, []);

  const handleManualDownload = (label: string) => {
    setSelectedManual(label);
  };

  return (
    <section
      id="reviews"
      className="border-t border-white/[0.08] bg-[#0A0B0D] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F4F5F7] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              {copy.trust.heading}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setIsMarqueePlaying((prev) => !prev)}
            aria-pressed={!isMarqueePlaying}
            className="btn-tactile inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-lg border border-white/[0.12] bg-[#121418] px-4 py-2.5 text-xs font-medium text-[#F4F5F7] hover:border-[#FF4D00] hover:text-[#FF4D00]"
          >
            {isMarqueePlaying ? (
              <>
                <Pause size={15} weight="fill" aria-hidden="true" />
                <span>{copy.trust.pauseMarquee}</span>
              </>
            ) : (
              <>
                <Play size={15} weight="fill" aria-hidden="true" />
                <span>{copy.trust.playMarquee}</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="relative mt-10 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#0A0B0D] to-transparent sm:w-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#0A0B0D] to-transparent sm:w-20"
        />

        <div
          className="review-marquee-track px-6"
          data-playing={isMarqueePlaying ? 'true' : 'false'}
        >
          {REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex w-[320px] shrink-0 flex-col justify-between gap-5 rounded-xl border border-white/[0.09] bg-[#121418] p-6 sm:w-[370px]"
            >
              <blockquote className="line-clamp-3 text-[15px] leading-relaxed text-[#F4F5F7]">
                “{review.quote[lang]}”
              </blockquote>

              <div className="border-t border-white/[0.07] pt-4">
                <p className="font-display text-sm font-semibold text-[#F4F5F7]">
                  {review.name}
                </p>
                <p className="mt-0.5 text-xs text-[#A6ACB8]">{review.role[lang]}</p>
              </div>
            </article>
          ))}

          {REVIEWS.map((review) => (
            <article
              key={`${review.id}-dup`}
              aria-hidden="true"
              className="flex w-[320px] shrink-0 flex-col justify-between gap-5 rounded-xl border border-white/[0.09] bg-[#121418] p-6 sm:w-[370px]"
            >
              <blockquote className="line-clamp-3 text-[15px] leading-relaxed text-[#F4F5F7]">
                “{review.quote[lang]}”
              </blockquote>

              <div className="border-t border-white/[0.07] pt-4">
                <p className="font-display text-sm font-semibold text-[#F4F5F7]">
                  {review.name}
                </p>
                <p className="mt-0.5 text-xs text-[#A6ACB8]">{review.role[lang]}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-xl border border-white/[0.09] bg-[#121418] p-6 sm:p-8 lg:col-span-7">
            <div className="flex items-center gap-3">
              <ShieldCheck size={22} weight="fill" className="text-[#FF4D00]" aria-hidden="true" />
              <h3 className="font-display text-xl font-semibold text-[#F4F5F7]">
                {copy.trust.certTitle}
              </h3>
            </div>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A6ACB8]">
              {copy.trust.certSub}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.code}
                  className="rounded-lg border border-white/[0.08] bg-[#1A1D24]/60 px-4 py-3"
                >
                  <p className="font-mono-tech text-sm font-semibold text-[#F4F5F7]">
                    {cert.code}
                  </p>
                  <p className="mt-0.5 text-xs text-[#A6ACB8]">{cert.region}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-white/[0.09] bg-[#121418] p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center gap-3">
                <FileText size={22} weight="fill" className="text-[#FF4D00]" aria-hidden="true" />
                <h3 className="font-display text-xl font-semibold text-[#F4F5F7]">
                  {copy.trust.manualTitle}
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#A6ACB8]">
                {copy.trust.manualSub}
              </p>
            </div>

            <div className="mt-8 space-y-3">
              <button
                type="button"
                onClick={() => handleManualDownload(copy.trust.manualGt3)}
                className="btn-tactile flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg border border-white/[0.12] bg-[#1A1D24] px-4 py-3.5 text-left text-sm font-medium text-[#F4F5F7] hover:border-[#FF4D00] hover:text-[#FF4D00]"
              >
                <span>{copy.trust.manualGt3}</span>
                <DownloadSimple size={18} weight="bold" className="shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => handleManualDownload(copy.trust.manualAir)}
                className="btn-tactile flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg border border-white/[0.12] bg-[#1A1D24] px-4 py-3.5 text-left text-sm font-medium text-[#F4F5F7] hover:border-[#FF4D00] hover:text-[#FF4D00]"
              >
                <span>{copy.trust.manualAir}</span>
                <DownloadSimple size={18} weight="bold" className="shrink-0" aria-hidden="true" />
              </button>

              {selectedManual && (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex items-start gap-2.5 rounded-lg border border-[#FF4D00]/35 bg-[#FF4D00]/12 px-4 py-3 text-xs leading-relaxed text-[#F4F5F7]"
                >
                  <CheckCircle
                    size={16}
                    weight="fill"
                    className="mt-0.5 shrink-0 text-[#FF4D00]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium">{selectedManual}</p>
                    <p className="mt-0.5 text-[#D6DAE2]">{copy.trust.manualToast}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

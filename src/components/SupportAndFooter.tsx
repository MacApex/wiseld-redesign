import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  CaretDown,
  CheckCircle,
  EnvelopeSimple,
  MapPin,
  PaperPlaneTilt,
  WarningCircle,
} from '@phosphor-icons/react';
import { FAQS, PRODUCT_MODELS } from '../data/catalog';
import { getCopy } from '../data/i18n';
import { useStore } from '../context/StoreContext';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PAYMENT_METHODS = ['Visa', 'Mastercard', 'Amex', 'Apple Pay', 'Shop Pay', 'PayPal'];

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function SupportAndFooter() {
  const { lang } = useStore();
  const copy = getCopy(lang);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState<string | null>(null);
  const [newsletterDone, setNewsletterDone] = useState(false);

  const handleInquirySubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};

    if (name.trim().length === 0) {
      nextErrors.name = copy.support.errName;
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = copy.support.errEmail;
    }
    if (message.trim().length < 10) {
      nextErrors.message = copy.support.errMessage;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    window.setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 350);
  };

  const handleResetInquiry = () => {
    setName('');
    setEmail('');
    setMessage('');
    setErrors({});
    setIsSubmitted(false);
  };

  const handleNewsletterSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!EMAIL_PATTERN.test(newsletterEmail.trim())) {
      setNewsletterError(copy.support.errEmail);
      return;
    }
    setNewsletterError(null);
    setNewsletterDone(true);
    setNewsletterEmail('');
  };

  return (
    <>
      <section
        id="support"
        className="border-t border-white/[0.08] bg-[#0A0B0D] py-24 lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="max-w-xl">
                <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F4F5F7] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
                  {copy.support.heading}
                </h2>
              </div>

              <div className="mt-8 border-t border-white/[0.09]">
                {FAQS.map((faq) => (
                  <details key={faq.id} className="wiseld-accordion">
                    <summary>
                      <CaretDown
                        size={18}
                        weight="bold"
                        className="accordion-chevron"
                        aria-hidden="true"
                      />
                      <span>{faq.q[lang]}</span>
                    </summary>
                    <div className="pb-5 pl-8 text-sm leading-relaxed text-[#A6ACB8]">
                      {faq.a[lang]}
                    </div>
                  </details>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-xl border border-white/[0.09] bg-[#121418] p-6 sm:p-8">
                <h3 className="font-display text-2xl font-semibold text-[#F4F5F7]">
                  {copy.support.formTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A6ACB8]">
                  {copy.support.formSub}
                </p>

                {isSubmitted ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mt-8 rounded-lg border border-white/[0.1] bg-[#1A1D24] p-6"
                  >
                    <CheckCircle
                      size={32}
                      weight="fill"
                      className="text-[#FF4D00]"
                      aria-hidden="true"
                    />
                    <h4 className="mt-4 font-display text-xl font-semibold text-[#F4F5F7]">
                      {copy.support.successTitle}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#A6ACB8]">
                      {copy.support.successBody}
                    </p>
                    <button
                      type="button"
                      onClick={handleResetInquiry}
                      className="btn-tactile mt-6 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/[0.12] bg-[#121418] px-4 py-2 text-xs font-medium text-[#F4F5F7] hover:border-[#FF4D00] hover:text-[#FF4D00]"
                    >
                      <span>{lang === 'en' ? 'Send another message' : '发送新咨询'}</span>
                    </button>
                  </div>
                ) : (
                  <form noValidate onSubmit={handleInquirySubmit} className="mt-6 space-y-5">
                    <div>
                      <label
                        htmlFor="support-name"
                        className="block text-sm font-medium text-[#F4F5F7]"
                      >
                        {copy.support.nameLabel}
                      </label>
                      <input
                        id="support-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder={copy.support.namePlaceholder}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'support-name-err' : undefined}
                        className={`mt-2 block w-full rounded-lg border bg-[#0A0B0D] px-4 py-3 text-sm text-[#F4F5F7] placeholder:text-[#7C8391] focus:outline-none ${
                          errors.name
                            ? 'border-[#FF4D00]'
                            : 'border-white/[0.12] focus:border-[#FF4D00]'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="support-name-err"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-[#FF621F]"
                        >
                          <WarningCircle size={14} weight="fill" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="support-email"
                        className="block text-sm font-medium text-[#F4F5F7]"
                      >
                        {copy.support.emailLabel}
                      </label>
                      <input
                        id="support-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder={copy.support.emailPlaceholder}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'support-email-err' : undefined}
                        className={`mt-2 block w-full rounded-lg border bg-[#0A0B0D] px-4 py-3 text-sm text-[#F4F5F7] placeholder:text-[#7C8391] focus:outline-none ${
                          errors.email
                            ? 'border-[#FF4D00]'
                            : 'border-white/[0.12] focus:border-[#FF4D00]'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="support-email-err"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-[#FF621F]"
                        >
                          <WarningCircle size={14} weight="fill" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="support-message"
                        className="block text-sm font-medium text-[#F4F5F7]"
                      >
                        {copy.support.messageLabel}
                      </label>
                      <textarea
                        id="support-message"
                        name="message"
                        rows={4}
                        value={message}
                        onChange={(e) => {
                          setMessage(e.target.value);
                          if (errors.message) {
                            setErrors((prev) => ({ ...prev, message: undefined }));
                          }
                        }}
                        placeholder={copy.support.messagePlaceholder}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'support-message-err' : undefined}
                        className={`mt-2 block w-full resize-y rounded-lg border bg-[#0A0B0D] px-4 py-3 text-sm text-[#F4F5F7] placeholder:text-[#7C8391] focus:outline-none ${
                          errors.message
                            ? 'border-[#FF4D00]'
                            : 'border-white/[0.12] focus:border-[#FF4D00]'
                        }`}
                      />
                      {errors.message && (
                        <p
                          id="support-message-err"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-[#FF621F]"
                        >
                          <WarningCircle size={14} weight="fill" aria-hidden="true" />
                          <span>{errors.message}</span>
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-tactile inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#FF4D00] px-5 py-3.5 text-sm font-semibold text-[#0A0B0D] hover:bg-[#FF621F] disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      <PaperPlaneTilt size={17} weight="bold" aria-hidden="true" />
                      <span>{isSubmitting ? copy.support.sending : copy.support.submit}</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/[0.08] bg-[#08090B]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-10 py-16 sm:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <a
                href="#main-content"
                className="inline-flex items-center gap-2.5 text-[#FF4D00]"
                aria-label="WISELD"
              >
                <svg
                  width="28"
                  height="22"
                  viewBox="0 0 28 22"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 3H7.2L10.6 14.2L14 3H18.4L21.8 14.2L25.2 3H28L23.2 19H19.4L16.2 8.7L13 19H9.2L2 3Z"
                    fill="currentColor"
                  />
                </svg>
                <span className="font-display text-xl font-bold text-[#FF4D00]">WISELD</span>
              </a>

              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A6ACB8]">
                {copy.footer.manifesto}
              </p>

              <form noValidate onSubmit={handleNewsletterSubmit} className="mt-6 max-w-sm">
                <label
                  htmlFor="footer-newsletter"
                  className="block text-sm font-medium text-[#F4F5F7]"
                >
                  {copy.footer.insiderTitle}
                </label>

                {newsletterDone ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mt-3 flex items-center gap-2 rounded-lg border border-[#FF4D00]/35 bg-[#FF4D00]/12 px-3.5 py-2.5 text-xs font-medium text-[#F4F5F7]"
                  >
                    <CheckCircle size={16} weight="fill" className="shrink-0 text-[#FF4D00]" aria-hidden="true" />
                    <span>{copy.footer.insiderDone}</span>
                  </div>
                ) : (
                  <div className="mt-2.5">
                    <div className="flex gap-2">
                      <input
                        id="footer-newsletter"
                        type="email"
                        autoComplete="email"
                        value={newsletterEmail}
                        onChange={(e) => {
                          setNewsletterEmail(e.target.value);
                          if (newsletterError) setNewsletterError(null);
                        }}
                        placeholder={copy.footer.insiderPlaceholder}
                        aria-invalid={Boolean(newsletterError)}
                        aria-describedby={newsletterError ? 'footer-newsletter-err' : undefined}
                        className="min-w-0 flex-1 rounded-lg border border-white/[0.12] bg-[#121418] px-3.5 py-2.5 text-sm text-[#F4F5F7] placeholder:text-[#7C8391] focus:border-[#FF4D00] focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="btn-tactile inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg bg-[#FF4D00] px-4 py-2.5 text-sm font-semibold text-[#0A0B0D] hover:bg-[#FF621F]"
                      >
                        <span>{copy.footer.insiderBtn}</span>
                        <ArrowRight size={15} weight="bold" aria-hidden="true" />
                      </button>
                    </div>
                    {newsletterError && (
                      <p
                        id="footer-newsletter-err"
                        role="alert"
                        className="mt-1.5 text-xs text-[#FF621F]"
                      >
                        {newsletterError}
                      </p>
                    )}
                  </div>
                )}
              </form>
            </div>

            <div className="lg:col-span-2">
              <h3 className="font-display text-sm font-semibold text-[#F4F5F7]">
                {copy.footer.colProducts}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#A6ACB8]">
                {PRODUCT_MODELS.map((model) => (
                  <li key={model.id}>
                    <a
                      href="#models"
                      className="transition-colors hover:text-[#FF4D00]"
                    >
                      {model.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h3 className="font-display text-sm font-semibold text-[#F4F5F7]">
                {copy.footer.colCompany}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#A6ACB8]">
                <li>
                  <a href="#engineering" className="transition-colors hover:text-[#FF4D00]">
                    {copy.nav.engineering}
                  </a>
                </li>
                <li>
                  <a href="#cockpit" className="transition-colors hover:text-[#FF4D00]">
                    {copy.nav.cockpit}
                  </a>
                </li>
                <li>
                  <a href="#scenarios" className="transition-colors hover:text-[#FF4D00]">
                    {lang === 'en' ? 'Field Scenarios' : '全场景实战'}
                  </a>
                </li>
                <li>
                  <a href="#accessories" className="transition-colors hover:text-[#FF4D00]">
                    {copy.nav.accessories}
                  </a>
                </li>
                <li>
                  <a href="#reviews" className="transition-colors hover:text-[#FF4D00]">
                    {lang === 'en' ? 'Safety & Manuals' : '安全认证与说明书'}
                  </a>
                </li>
                <li>
                  <a href="#support" className="transition-colors hover:text-[#FF4D00]">
                    {copy.nav.support}
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h3 className="font-display text-sm font-semibold text-[#F4F5F7]">
                {copy.footer.colContact}
              </h3>
              <ul className="mt-4 space-y-3.5 text-sm text-[#A6ACB8]">
                <li className="flex items-start gap-2.5">
                  <MapPin
                    size={18}
                    weight="bold"
                    className="mt-0.5 shrink-0 text-[#FF4D00]"
                    aria-hidden="true"
                  />
                  <span className="leading-relaxed">{copy.footer.address}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <EnvelopeSimple
                    size={18}
                    weight="bold"
                    className="shrink-0 text-[#FF4D00]"
                    aria-hidden="true"
                  />
                  <a
                    href={`mailto:${copy.footer.contactEmail}`}
                    className="font-mono-tech text-xs text-[#D6DAE2] transition-colors hover:text-[#FF4D00]"
                  >
                    {copy.footer.contactEmail}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] py-6 sm:flex-row sm:items-center">
            <p className="text-xs text-[#7C8391]">{copy.footer.copyright}</p>

            <div
              className="flex flex-wrap items-center gap-2"
              aria-label={lang === 'en' ? 'Supported payment methods' : '支持的支付方式'}
            >
              {PAYMENT_METHODS.map((method) => (
                <span
                  key={method}
                  className="rounded border border-white/[0.08] bg-[#121418] px-2.5 py-1 font-mono-tech text-[11px] text-[#A6ACB8]"
                >
                  {method}
                </span>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import type { ServiceItem } from '../data/siteData';
import type { InquiryRecord, SiteConfig } from '../types/siteConfig';
import { sanitizeHref } from '../utils/adminLogic';
import {
  generateInquiryReference,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../utils/siteLogic';
import { ScrollReveal } from './ScrollReveal';
import { DribbbleIcon, InstagramIcon, LinkedInIcon, XSocialIcon } from './SocialIcons';

export interface ServicePreselectRequest {
  service: string;
  token: number;
}

interface ContactSectionProps {
  data: SiteConfig['contactSection'];
  services: ServiceItem[];
  preselectRequest?: ServicePreselectRequest | null;
  onInquirySubmitted: (record: InquiryRecord) => void;
}

interface SubmittedReceipt {
  reference: string;
  name: string;
  email: string;
  service: string;
}

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  phone: '',
  service: '',
  message: '',
};

export function ContactSection({
  data,
  services,
  preselectRequest = null,
  onInquirySubmitted,
}: ContactSectionProps) {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState<SubmittedReceipt | null>(null);

  useEffect(() => {
    if (preselectRequest?.service) {
      setValues((prev) => ({ ...prev, service: preselectRequest.service }));
      setErrors((prev) => ({ ...prev, service: undefined }));
      setSubmitted(null);
    }
  }, [preselectRequest]);

  // Clear selected service if it was renamed or deleted in Admin
  useEffect(() => {
    setValues((prev) => {
      if (!prev.service) return prev;
      if (services.length === 0) {
        return prev.service === 'General Inquiry' ? prev : { ...prev, service: '' };
      }
      const stillExists = services.some((s) => s.title === prev.service);
      return stillExists ? prev : { ...prev, service: '' };
    });
  }, [services]);

  const handleFieldChange = (field: keyof ContactFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const requireService = services.length > 0;
    const result = validateContactForm(values, { requireService });
    if (!result.isValid) {
      setErrors(result.errors);
      return;
    }

    const reference = generateInquiryReference(Date.now());
    const trimmedName = values.name.trim();
    const trimmedEmail = values.email.trim();
    const trimmedPhone = values.phone.trim();
    const trimmedMessage = values.message.trim();

    onInquirySubmitted({
      id: `inq-${Date.now()}`,
      reference,
      name: trimmedName,
      email: trimmedEmail,
      phone: trimmedPhone,
      service: values.service,
      message: trimmedMessage,
      createdAt: new Date().toLocaleString('en-US', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
      read: false,
    });

    setErrors({});
    setSubmitted({
      reference,
      name: trimmedName,
      email: trimmedEmail,
      service: values.service,
    });
    setValues(INITIAL_VALUES);
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-pure-black py-24 md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-[520px] w-[520px] rounded-full bg-emerald-brand/12 blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="bg-emerald-grid pointer-events-none absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_75%_70%_at_50%_60%,#000_20%,transparent_100%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <ScrollReveal className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-sm font-medium tracking-[0.16em] text-emerald-brand">
                {data.eyebrow}
              </p>
              <h2 className="mt-3 text-balance font-display text-3xl font-semibold leading-[1.15] tracking-[-0.025em] text-white md:text-4xl lg:text-[2.75rem]">
                {data.headlinePrefix}{' '}
                <span className="text-emerald-gradient">{data.headlineHighlight}</span>
              </h2>
              <p className="mt-5 text-base leading-relaxed text-white/70">{data.intro}</p>

              <div className="mt-10 space-y-6 border-t border-white/10 pt-8">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-emerald-brand/30 bg-emerald-deep/40 text-emerald-brand">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-white/50">{data.emailLabel}</p>
                    <a
                      href={`mailto:${data.email}`}
                      className="mt-0.5 block text-base font-medium text-white transition-colors hover:text-emerald-brand"
                    >
                      {data.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-emerald-brand/30 bg-emerald-deep/40 text-emerald-brand">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-white/50">{data.phoneLabel}</p>
                    <a
                      href={`tel:${data.phone.replace(/[^\d+]/g, '')}`}
                      className="mt-0.5 block text-base font-medium text-white tabular-nums transition-colors hover:text-emerald-brand"
                    >
                      {data.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-emerald-brand/30 bg-emerald-deep/40 text-emerald-brand">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-white/50">{data.addressLabel}</p>
                    <p className="mt-0.5 text-base font-medium text-white">{data.address}</p>
                    <p className="mt-1 text-xs text-white/50">{data.hours}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 border-t border-white/10 pt-7">
              <p className="text-xs font-medium tracking-[0.14em] text-white/50">
                {data.socialHeading}
              </p>
              <div className="mt-4 flex items-center gap-3">
                {[
                  { label: 'LinkedIn', href: data.socials.linkedin, Icon: LinkedInIcon },
                  { label: 'X', href: data.socials.x, Icon: XSocialIcon },
                  { label: 'Instagram', href: data.socials.instagram, Icon: InstagramIcon },
                  { label: 'Dribbble', href: data.socials.dribbble, Icon: DribbbleIcon },
                ]
                  .filter((s) => s.href.trim())
                  .map(({ label, href, Icon }) => {
                    const safeHref = sanitizeHref(href, '#contact');
                    const isExternal = /^https?:\/\//i.test(safeHref);
                    return (
                      <a
                        key={label}
                        href={safeHref}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noreferrer' : undefined}
                        aria-label={label}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 bg-obsidian text-white/75 transition-all duration-200 hover:border-emerald-brand hover:bg-emerald-deep/40 hover:text-emerald-brand"
                      >
                        <Icon className="h-4 w-4" />
                      </a>
                    );
                  })}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={100} className="lg:col-span-7">
            <div className="rounded-sm border border-emerald-brand/25 bg-emerald-mesh p-7 md:p-10">
              {submitted ? (
                <div
                  className="py-10 text-center"
                  role="status"
                  data-testid="contact-confirmation"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-emerald-brand/50 bg-emerald-deep/60 text-emerald-brand">
                    <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-semibold text-white">
                    {data.confirmHeadingPrefix} {submitted.name}
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-white/72">
                    We have logged your inquiry for{' '}
                    <span className="font-semibold text-emerald-light">
                      {submitted.service || 'General Inquiry'}
                    </span>{' '}
                    and will follow up at{' '}
                    <span className="font-medium text-white">{submitted.email}</span> within one business day.
                  </p>
                  <p className="mt-5 font-display text-xs tracking-[0.18em] text-emerald-brand tabular-nums">
                    Reference: {submitted.reference}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="mt-8 inline-flex min-h-[44px] items-center justify-center rounded-sm border border-white/20 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:border-emerald-brand hover:text-emerald-brand"
                  >
                    {data.confirmAnotherLabel}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="mb-2 block text-xs font-medium text-white/80">
                        {data.formNameLabel} <span className="text-emerald-brand">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => handleFieldChange('name', e.target.value)}
                        placeholder={data.formNamePlaceholder}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className={`min-h-[48px] w-full rounded-sm border bg-pure-black/80 px-4 py-3 text-sm text-white placeholder:text-white/35 transition-colors focus:border-emerald-brand focus:outline-none ${
                          errors.name ? 'border-rose-400/80' : 'border-white/15'
                        }`}
                      />
                      {errors.name && (
                        <p id="contact-name-error" className="mt-1.5 text-xs text-rose-300">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="mb-2 block text-xs font-medium text-white/80">
                        {data.formEmailLabel} <span className="text-emerald-brand">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        placeholder={data.formEmailPlaceholder}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        className={`min-h-[48px] w-full rounded-sm border bg-pure-black/80 px-4 py-3 text-sm text-white placeholder:text-white/35 transition-colors focus:border-emerald-brand focus:outline-none ${
                          errors.email ? 'border-rose-400/80' : 'border-white/15'
                        }`}
                      />
                      {errors.email && (
                        <p id="contact-email-error" className="mt-1.5 text-xs text-rose-300">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-phone" className="mb-2 block text-xs font-medium text-white/80">
                        {data.formPhoneLabel}
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={values.phone}
                        onChange={(e) => handleFieldChange('phone', e.target.value)}
                        placeholder={data.formPhonePlaceholder}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                        className={`min-h-[48px] w-full rounded-sm border bg-pure-black/80 px-4 py-3 text-sm text-white placeholder:text-white/35 transition-colors focus:border-emerald-brand focus:outline-none ${
                          errors.phone ? 'border-rose-400/80' : 'border-white/15'
                        }`}
                      />
                      {errors.phone && (
                        <p id="contact-phone-error" className="mt-1.5 text-xs text-rose-300">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-service" className="mb-2 block text-xs font-medium text-white/80">
                        {data.formServiceLabel}{' '}
                        {services.length > 0 && <span className="text-emerald-brand">*</span>}
                      </label>
                      <select
                        id="contact-service"
                        name="service"
                        value={values.service}
                        onChange={(e) => handleFieldChange('service', e.target.value)}
                        aria-invalid={Boolean(errors.service)}
                        aria-describedby={errors.service ? 'contact-service-error' : undefined}
                        className={`min-h-[48px] w-full rounded-sm border bg-pure-black/90 px-4 py-3 text-sm text-white transition-colors focus:border-emerald-brand focus:outline-none ${
                          errors.service ? 'border-rose-400/80' : 'border-white/15'
                        }`}
                      >
                        {services.length === 0 ? (
                          <option value="General Inquiry" className="bg-obsidian text-white">
                            General Inquiry
                          </option>
                        ) : (
                          <>
                            <option value="" className="bg-obsidian text-white/60">
                              {data.formServicePlaceholder}
                            </option>
                            {services.map((service) => (
                              <option key={service.id} value={service.title} className="bg-obsidian text-white">
                                {service.title}
                              </option>
                            ))}
                          </>
                        )}
                      </select>
                      {errors.service && (
                        <p id="contact-service-error" className="mt-1.5 text-xs text-rose-300">
                          {errors.service}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="mb-2 block text-xs font-medium text-white/80">
                      {data.formMessageLabel} <span className="text-emerald-brand">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={values.message}
                      onChange={(e) => handleFieldChange('message', e.target.value)}
                      placeholder={data.formMessagePlaceholder}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className={`w-full resize-y rounded-sm border bg-pure-black/80 px-4 py-3 text-sm text-white placeholder:text-white/35 transition-colors focus:border-emerald-brand focus:outline-none ${
                        errors.message ? 'border-rose-400/80' : 'border-white/15'
                      }`}
                    />
                    {errors.message && (
                      <p id="contact-message-error" className="mt-1.5 text-xs text-rose-300">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-white/48">{data.privacyNote}</p>
                    <button
                      type="submit"
                      className="btn-emerald-primary inline-flex min-h-[50px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-sm px-8 py-3 text-sm font-semibold"
                    >
                      {data.submitButtonLabel}
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

import type { ServiceItem } from '../data/siteData';
import type { PageEntry, SiteConfig } from '../types/siteConfig';
import { sanitizeHref } from '../utils/adminLogic';
import { Logo } from './Logo';
import { DribbbleIcon, InstagramIcon, LinkedInIcon, XSocialIcon } from './SocialIcons';

interface FooterProps {
  brand: SiteConfig['brand'];
  contact: SiteConfig['contactSection'];
  services: ServiceItem[];
  navPages: PageEntry[];
  hasContactPage: boolean;
  onSelectServiceForContact: (serviceTitle: string) => void;
  onOpenServiceDetail: (service: ServiceItem) => void;
  onLogoClick: () => void;
}

export function Footer({
  brand,
  contact,
  services,
  navPages,
  hasContactPage,
  onSelectServiceForContact,
  onOpenServiceDetail,
  onLogoClick,
}: FooterProps) {
  return (
    <footer className="relative border-t border-white/10 bg-pure-black">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-brand/50 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <button
              type="button"
              onClick={onLogoClick}
              aria-label={`${brand.name} Home`}
              data-testid="footer-logo-trigger"
              className="inline-flex cursor-pointer"
            >
              <Logo size="md" logoUrl={brand.logoUrl} name={brand.name} />
            </button>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/62">
              {brand.footerDescription}
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[
                { label: 'LinkedIn', href: contact.socials.linkedin, Icon: LinkedInIcon },
                { label: 'X', href: contact.socials.x, Icon: XSocialIcon },
                { label: 'Instagram', href: contact.socials.instagram, Icon: InstagramIcon },
                { label: 'Dribbble', href: contact.socials.dribbble, Icon: DribbbleIcon },
              ]
                .filter((s) => s.href.trim())
                .map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={sanitizeHref(href, '#top')}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-white/12 text-white/65 transition-colors hover:border-emerald-brand hover:text-emerald-brand"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-semibold tracking-[0.16em] text-emerald-light">
              {brand.footerNavHeading}
            </h3>
            <ul className="mt-5 space-y-3">
              {navPages.map((page) => (
                <li key={page.id}>
                  <a
                    href={`#${page.id}`}
                    className="text-sm text-white/65 transition-colors hover:text-emerald-brand"
                  >
                    {page.navLabel}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-semibold tracking-[0.16em] text-emerald-light">
              {brand.footerServicesHeading}
            </h3>
            <ul className="mt-5 space-y-3">
              {services.map((service) => (
                <li key={service.id}>
                  {hasContactPage ? (
                    <a
                      href="#contact"
                      onClick={() => onSelectServiceForContact(service.title)}
                      className="text-sm text-white/65 transition-colors hover:text-emerald-brand"
                    >
                      {service.title}
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onOpenServiceDetail(service)}
                      className="text-left text-sm text-white/65 transition-colors hover:text-emerald-brand"
                    >
                      {service.title}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-semibold tracking-[0.16em] text-emerald-light">
              {brand.footerContactHeading}
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-white/65">
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="transition-colors hover:text-emerald-brand"
                >
                  {contact.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${contact.phone.replace(/[^\d+]/g, '')}`}
                  className="tabular-nums transition-colors hover:text-emerald-brand"
                >
                  {contact.phone}
                </a>
              </li>
              <li className="leading-relaxed text-white/55">{contact.address}</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/48 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={onLogoClick}
            className="cursor-default text-left text-white/48 transition-colors hover:text-white/70"
          >
            {brand.copyrightText}
          </button>
          <p>{brand.footerLocationNote}</p>
        </div>
      </div>
    </footer>
  );
}

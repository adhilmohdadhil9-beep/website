import type { ProjectCategory, ProjectItem } from '../data/siteData';

export interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  message?: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: ContactFormErrors;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_DIGIT_MIN = 7;

export function filterProjectsByCategory(
  projects: ProjectItem[],
  category: ProjectCategory
): ProjectItem[] {
  if (category === 'All') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function validateContactForm(
  values: ContactFormValues,
  options: { requireService?: boolean } = {}
): ValidationResult {
  const { requireService = true } = options;
  const errors: ContactFormErrors = {};

  const trimmedName = values.name.trim();
  if (trimmedName.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  const trimmedEmail = values.email.trim();
  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  const trimmedPhone = values.phone.trim();
  if (trimmedPhone.length > 0) {
    const digitsOnly = trimmedPhone.replace(/\D/g, '');
    if (digitsOnly.length < PHONE_DIGIT_MIN || digitsOnly.length > 15) {
      errors.phone = 'Please enter a valid phone number (7–15 digits).';
    }
  }

  if (requireService && !values.service.trim()) {
    errors.service = 'Please select a service you are interested in.';
  }

  const trimmedMessage = values.message.trim();
  if (trimmedMessage.length < 10) {
    errors.message = 'Please share a brief project overview (at least 10 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function easeOutCubic(progress: number): number {
  if (!Number.isFinite(progress)) return 0;
  const clamped = Math.max(0, Math.min(1, progress));
  return 1 - Math.pow(1 - clamped, 3);
}

export function formatCounterValue(target: number, progress: number, suffix: string): string {
  const safeTarget = Number.isFinite(target) ? target : 0;
  const eased = easeOutCubic(progress);
  const current = safeTarget * eased;
  const isDecimal = !Number.isInteger(safeTarget);
  const formatted = isDecimal
    ? current.toFixed(1)
    : Math.round(current).toLocaleString('en-US');
  return `${formatted}${suffix}`;
}

export function generateInquiryReference(timestamp: number): string {
  const tail = String(Math.abs(Math.floor(timestamp)) % 100000).padStart(5, '0');
  return `4PR-${tail}`;
}

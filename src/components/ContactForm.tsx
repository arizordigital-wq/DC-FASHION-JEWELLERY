import React, {useEffect, useState} from 'react';
import {AlertCircle, CheckCircle2, Loader2} from 'lucide-react';
import type {CustomerEnquiry, EnquiryType, ProductItem} from '../types/store';

interface ContactFormProps {
  initialProduct?: ProductItem | null;
  defaultEnquiryType?: EnquiryType;
  prefilledMessage?: string;
  onSubmitted?: (enquiry: CustomerEnquiry) => void;
  compact?: boolean;
}

const ENQUIRY_TYPES: EnquiryType[] = [
  'Jewellery Enquiry',
  'Bridal Collection',
  'Product Information',
  'Store Visit',
  'Other',
];

export function ContactForm({
  initialProduct = null,
  defaultEnquiryType,
  prefilledMessage,
  onSubmitted,
  compact = false,
}: ContactFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [enquiryType, setEnquiryType] = useState<EnquiryType>(
    defaultEnquiryType || (initialProduct ? 'Product Information' : 'Jewellery Enquiry')
  );
  const [message, setMessage] = useState(
    prefilledMessage ||
      (initialProduct
        ? `Hello DC Fashion Jewellery, I would like to enquire about "${initialProduct.name}" (${initialProduct.categoryName}).`
        : '')
  );

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<CustomerEnquiry | null>(null);

  useEffect(() => {
    if (initialProduct) {
      setEnquiryType(defaultEnquiryType || 'Product Information');
      setMessage(
        prefilledMessage ||
          `Hello DC Fashion Jewellery, I would like to enquire about "${initialProduct.name}" (${initialProduct.categoryName}).`
      );
    }
  }, [initialProduct, defaultEnquiryType, prefilledMessage]);

  const validate = (): boolean => {
    const errors: Record<string, string> = {};
    if (name.trim().length < 2) {
      errors.name = 'Please enter your name (at least 2 characters).';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      errors.phone = 'Please enter a valid 10-digit mobile number.';
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = 'Please enter a valid email address or leave blank.';
    }
    if (message.trim().length < 5) {
      errors.message = 'Please share a brief message about what you are looking for.';
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          enquiryType,
          productSlug: initialProduct?.slug || '',
          productName: initialProduct?.name || '',
          message: message.trim(),
        }),
      });

      const payload = (await response.json()) as {
        enquiry?: CustomerEnquiry;
        error?: string;
      };

      if (!response.ok || !payload.enquiry) {
        setSubmitError(payload.error || 'Could not submit your enquiry. Please try again.');
        return;
      }

      setSubmittedRecord(payload.enquiry);
      if (onSubmitted) {
        onSubmitted(payload.enquiry);
      }
    } catch {
      setSubmitError('Network error while submitting your enquiry. Please call the store directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submittedRecord) {
    return (
      <div
        role="status"
        className="rounded-[18px] border border-[#2F7558]/30 bg-[#FAF6EF] p-6 sm:p-8"
      >
        <div className="flex items-start gap-3.5">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#2F7558]" />
          <div>
            <h3 className="font-display text-2xl font-medium text-[#292522]">
              Enquiry Received
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#706963]">
              Thank you, <span className="font-semibold text-[#292522]">{submittedRecord.name}</span>. Our team at Crystal Plaza, Malad West has logged your{' '}
              <span className="font-medium text-[#292522]">{submittedRecord.enquiryType}</span>.
            </p>
            <p className="tabular-nums mt-3 text-xs font-medium text-[#2F7558]">
              Reference ID: {submittedRecord.id}
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmittedRecord(null);
                setMessage('');
              }}
              className="mt-5 inline-flex min-h-[40px] items-center rounded-full border border-[#64243B] px-5 text-xs font-semibold text-[#64243B] transition-colors hover:bg-[#64243B] hover:text-white"
            >
              Send Another Enquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-[8px] border border-[#B33A3A]/35 bg-[#B33A3A]/8 px-4 py-3 text-xs font-medium text-[#B33A3A]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{submitError}</span>
        </div>
      )}

      <div className={`grid grid-cols-1 gap-4 ${compact ? '' : 'sm:grid-cols-2'}`}>
        <div>
          <label
            htmlFor="enquiry-name"
            className="mb-1.5 block text-xs font-semibold tracking-[0.04em] text-[#292522]"
          >
            Full Name <span className="text-[#B33A3A]">*</span>
          </label>
          <input
            id="enquiry-name"
            type="text"
            required
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (fieldErrors.name) setFieldErrors((p) => ({...p, name: ''}));
            }}
            placeholder="Your full name"
            className={`w-full rounded-[8px] border bg-white px-4 py-3 text-sm text-[#292522] placeholder:text-[#928981] focus:outline-none ${
              fieldErrors.name
                ? 'border-[#B33A3A]'
                : 'border-[#DCD4C9] focus:border-[#64243B]'
            }`}
          />
          {fieldErrors.name && (
            <p className="mt-1 text-xs font-medium text-[#B33A3A]">{fieldErrors.name}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="enquiry-phone"
            className="mb-1.5 block text-xs font-semibold tracking-[0.04em] text-[#292522]"
          >
            Phone Number <span className="text-[#B33A3A]">*</span>
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (fieldErrors.phone) setFieldErrors((p) => ({...p, phone: ''}));
            }}
            placeholder="+91 98XXX XXXXX"
            className={`tabular-nums w-full rounded-[8px] border bg-white px-4 py-3 text-sm text-[#292522] placeholder:text-[#928981] focus:outline-none ${
              fieldErrors.phone
                ? 'border-[#B33A3A]'
                : 'border-[#DCD4C9] focus:border-[#64243B]'
            }`}
          />
          {fieldErrors.phone && (
            <p className="mt-1 text-xs font-medium text-[#B33A3A]">{fieldErrors.phone}</p>
          )}
        </div>
      </div>

      <div className={`grid grid-cols-1 gap-4 ${compact ? '' : 'sm:grid-cols-2'}`}>
        <div>
          <label
            htmlFor="enquiry-email"
            className="mb-1.5 block text-xs font-semibold tracking-[0.04em] text-[#292522]"
          >
            Email Address <span className="font-normal text-[#706963]">(Optional)</span>
          </label>
          <input
            id="enquiry-email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (fieldErrors.email) setFieldErrors((p) => ({...p, email: ''}));
            }}
            placeholder="you@example.com"
            className={`w-full rounded-[8px] border bg-white px-4 py-3 text-sm text-[#292522] placeholder:text-[#928981] focus:outline-none ${
              fieldErrors.email
                ? 'border-[#B33A3A]'
                : 'border-[#DCD4C9] focus:border-[#64243B]'
            }`}
          />
          {fieldErrors.email && (
            <p className="mt-1 text-xs font-medium text-[#B33A3A]">{fieldErrors.email}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="enquiry-type"
            className="mb-1.5 block text-xs font-semibold tracking-[0.04em] text-[#292522]"
          >
            Enquiry Type
          </label>
          <select
            id="enquiry-type"
            value={enquiryType}
            onChange={(e) => setEnquiryType(e.target.value as EnquiryType)}
            className="w-full rounded-[8px] border border-[#DCD4C9] bg-white px-4 py-3 text-sm text-[#292522] focus:border-[#64243B] focus:outline-none"
          >
            {ENQUIRY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="enquiry-message"
          className="mb-1.5 block text-xs font-semibold tracking-[0.04em] text-[#292522]"
        >
          Message <span className="text-[#B33A3A]">*</span>
        </label>
        <textarea
          id="enquiry-message"
          rows={compact ? 3 : 4}
          required
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (fieldErrors.message) setFieldErrors((p) => ({...p, message: ''}));
          }}
          placeholder="Tell us about the occasion, jewellery style, or preferred visit time..."
          className={`w-full rounded-[8px] border bg-white px-4 py-3 text-sm text-[#292522] placeholder:text-[#928981] focus:outline-none ${
            fieldErrors.message
              ? 'border-[#B33A3A]'
              : 'border-[#DCD4C9] focus:border-[#64243B]'
          }`}
        />
        {fieldErrors.message && (
          <p className="mt-1 text-xs font-medium text-[#B33A3A]">{fieldErrors.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#64243B] px-7 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#351421] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
      >
        {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
        <span>{isSubmitting ? 'Submitting Enquiry...' : 'Submit Enquiry'}</span>
      </button>
    </form>
  );
}

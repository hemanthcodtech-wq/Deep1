import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import toast from 'react-hot-toast';
import { AlertCircle, CheckCircle2, ExternalLink, Loader2, MessageCircle } from 'lucide-react';
import { enquirySchema } from '../../utils/validators';
import { submitEnquiry } from '../../api/enquiryApi';
import { SERVICE_CATEGORIES, SERVICES } from '../../data/services';

const PROPERTY_TYPES = [
  '1 BHK / 2 BHK Apartment',
  '3 BHK / 4 BHK House',
  'Villa / Independent Bungalow',
  'Corporate Office / IT Park',
  'Restaurant / Cafe / Cloud Kitchen',
  'School / College / Hostel',
  'Factory / Warehouse / Godown',
  'Hospital / Clinic / Diagnostic Centre',
  'Other',
];

export default function EnquiryForm({
  defaultCategory = '',
  defaultServiceSlug = '',
  compact = false,
  title = 'Request a Cleaning Service',
  subtitle = 'Share your space details and preferred timing. Our team will get back to you.',
}) {
  const preselectedService = SERVICES.find((s) => s.slug === defaultServiceSlug);
  const resolvedCategory = preselectedService?.category || defaultCategory || '';

  const [submitState, setSubmitState] = useState({
    type: null,
    message: '',
    whatsappUrl: '',
  });

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      fullName: '',
      phoneNumber: '',
      email: '',
      serviceCategory: resolvedCategory,
      specificService: preselectedService?.title || '',
      propertyType: '',
      location: '',
      preferredDate: '',
      message: '',
      privacyConsent: false,
      website: '',
    },
  });

  const selectedCategory = watch('serviceCategory');

  useEffect(() => {
    if (defaultServiceSlug) {
      const found = SERVICES.find((s) => s.slug === defaultServiceSlug);
      if (found) {
        setValue('serviceCategory', found.category);
        setValue('specificService', found.title);
      }
    } else if (defaultCategory) {
      setValue('serviceCategory', defaultCategory);
    }
  }, [defaultCategory, defaultServiceSlug, setValue]);

  const filteredServices = selectedCategory
    ? SERVICES.filter((s) => s.category === selectedCategory)
    : SERVICES;

  const onSubmit = async (values) => {
    if (isSubmitting) return;
    setSubmitState({ type: null, message: '', whatsappUrl: '' });

    try {
      const result = await submitEnquiry(values);
      const successMsg =
        result?.message || 'Redirecting to WhatsApp with your enquiry details...';
      setSubmitState({
        type: 'success',
        message: successMsg,
        whatsappUrl: result.whatsappUrl,
      });
      toast.success(successMsg);

      const opened = window.open(result.whatsappUrl, '_blank', 'noopener,noreferrer');
      if (!opened) {
        window.location.href = result.whatsappUrl;
      }

      reset({
        fullName: '',
        phoneNumber: '',
        email: '',
        serviceCategory: resolvedCategory,
        specificService: preselectedService?.title || '',
        propertyType: '',
        location: '',
        preferredDate: '',
        message: '',
        privacyConsent: false,
        website: '',
      });
    } catch (error) {
      const errMsg =
        error?.message || 'Unable to open WhatsApp right now. Please try again.';
      setSubmitState({ type: 'error', message: errMsg, whatsappUrl: '' });
      toast.error(errMsg);
    }
  };

  const inputBaseClass =
    'w-full min-h-[46px] rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm text-[#142438] placeholder:text-[#94A3B8] transition-colors focus:border-[#005DB5] focus:outline-none focus:ring-2 focus:ring-[#005DB5]/15';

  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-[0_12px_36px_rgba(7,59,120,0.06)] sm:p-7">
      {title && (
        <div className="mb-5">
          <h3 className="font-heading text-xl font-bold text-[#142438] sm:text-2xl">
            {title}
          </h3>
          {subtitle && <p className="mt-1.5 text-sm text-[#64748B]">{subtitle}</p>}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        {/* Honeypot anti-spam field */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="website-field">Website</label>
          <input
            id="website-field"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register('website')}
          />
        </div>

        <div className={`grid grid-cols-1 gap-4 ${compact ? '' : 'sm:grid-cols-2'}`}>
          <div>
            <label
              htmlFor={`fullName-${compact ? 'c' : 'f'}`}
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#142438]"
            >
              Full Name <span className="text-red-600">*</span>
            </label>
            <input
              id={`fullName-${compact ? 'c' : 'f'}`}
              type="text"
              placeholder="Enter your full name"
              aria-invalid={Boolean(errors.fullName)}
              className={`${inputBaseClass} ${errors.fullName ? 'border-red-500' : ''}`}
              {...register('fullName')}
            />
            {errors.fullName && (
              <p className="mt-1 text-xs font-medium text-red-600" role="alert">
                {errors.fullName.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor={`phoneNumber-${compact ? 'c' : 'f'}`}
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#142438]"
            >
              Phone Number <span className="text-red-600">*</span>
            </label>
            <input
              id={`phoneNumber-${compact ? 'c' : 'f'}`}
              type="tel"
              inputMode="tel"
              placeholder="e.g. 9876543210"
              aria-invalid={Boolean(errors.phoneNumber)}
              className={`${inputBaseClass} ${errors.phoneNumber ? 'border-red-500' : ''}`}
              {...register('phoneNumber')}
            />
            {errors.phoneNumber && (
              <p className="mt-1 text-xs font-medium text-red-600" role="alert">
                {errors.phoneNumber.message}
              </p>
            )}
          </div>
        </div>

        <div className={`grid grid-cols-1 gap-4 ${compact ? '' : 'sm:grid-cols-2'}`}>
          <div>
            <label
              htmlFor={`email-${compact ? 'c' : 'f'}`}
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#142438]"
            >
              Email Address <span className="font-normal text-[#64748B]">(Optional)</span>
            </label>
            <input
              id={`email-${compact ? 'c' : 'f'}`}
              type="email"
              placeholder="you@example.com"
              aria-invalid={Boolean(errors.email)}
              className={`${inputBaseClass} ${errors.email ? 'border-red-500' : ''}`}
              {...register('email')}
            />
            {errors.email && (
              <p className="mt-1 text-xs font-medium text-red-600" role="alert">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor={`serviceCategory-${compact ? 'c' : 'f'}`}
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#142438]"
            >
              Service Category <span className="text-red-600">*</span>
            </label>
            <select
              id={`serviceCategory-${compact ? 'c' : 'f'}`}
              aria-invalid={Boolean(errors.serviceCategory)}
              className={`${inputBaseClass} ${errors.serviceCategory ? 'border-red-500' : ''}`}
              {...register('serviceCategory')}
            >
              <option value="">Select category</option>
              {SERVICE_CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.label}
                </option>
              ))}
            </select>
            {errors.serviceCategory && (
              <p className="mt-1 text-xs font-medium text-red-600" role="alert">
                {errors.serviceCategory.message}
              </p>
            )}
          </div>
        </div>

        <div className={`grid grid-cols-1 gap-4 ${compact ? '' : 'sm:grid-cols-2'}`}>
          <div>
            <label
              htmlFor={`specificService-${compact ? 'c' : 'f'}`}
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#142438]"
            >
              Specific Service
            </label>
            <select
              id={`specificService-${compact ? 'c' : 'f'}`}
              className={inputBaseClass}
              {...register('specificService')}
            >
              <option value="">Select specific service (optional)</option>
              {filteredServices.map((srv) => (
                <option key={srv.slug} value={srv.title}>
                  {srv.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor={`propertyType-${compact ? 'c' : 'f'}`}
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#142438]"
            >
              Property Type
            </label>
            <select
              id={`propertyType-${compact ? 'c' : 'f'}`}
              className={inputBaseClass}
              {...register('propertyType')}
            >
              <option value="">Select property type</option>
              {PROPERTY_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className={`grid grid-cols-1 gap-4 ${compact ? '' : 'sm:grid-cols-2'}`}>
          <div>
            <label
              htmlFor={`location-${compact ? 'c' : 'f'}`}
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#142438]"
            >
              Location / Area <span className="text-red-600">*</span>
            </label>
            <input
              id={`location-${compact ? 'c' : 'f'}`}
              type="text"
              placeholder="City & locality"
              aria-invalid={Boolean(errors.location)}
              className={`${inputBaseClass} ${errors.location ? 'border-red-500' : ''}`}
              {...register('location')}
            />
            {errors.location && (
              <p className="mt-1 text-xs font-medium text-red-600" role="alert">
                {errors.location.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor={`preferredDate-${compact ? 'c' : 'f'}`}
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#142438]"
            >
              Preferred Cleaning Date{' '}
              <span className="font-normal text-[#64748B]">(Optional)</span>
            </label>
            <input
              id={`preferredDate-${compact ? 'c' : 'f'}`}
              type="date"
              min={new Date().toISOString().split('T')[0]}
              className={inputBaseClass}
              {...register('preferredDate')}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor={`message-${compact ? 'c' : 'f'}`}
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#142438]"
          >
            Message or Requirements <span className="text-red-600">*</span>
          </label>
          <textarea
            id={`message-${compact ? 'c' : 'f'}`}
            rows={compact ? 3 : 4}
            placeholder="Share approximate area/BHK size, rooms or zones to cover, and any specific cleaning needs..."
            aria-invalid={Boolean(errors.message)}
            className={`w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm text-[#142438] placeholder:text-[#94A3B8] transition-colors focus:border-[#005DB5] focus:outline-none focus:ring-2 focus:ring-[#005DB5]/15 ${
              errors.message ? 'border-red-500' : ''
            }`}
            {...register('message')}
          />
          {errors.message && (
            <p className="mt-1 text-xs font-medium text-red-600" role="alert">
              {errors.message.message}
            </p>
          )}
        </div>

        <div>
          <label className="flex cursor-pointer items-start gap-2.5 text-xs text-[#64748B]">
            <input
              type="checkbox"
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#CBD5E1] text-[#073B78] focus:ring-[#005DB5]"
              {...register('privacyConsent')}
            />
            <span>
              I agree to the{' '}
              <Link to="/privacy-policy" className="font-semibold text-[#005DB5] underline">
                Privacy Policy
              </Link>{' '}
              and consent to DeepCleaningCare contacting me regarding this enquiry.
            </span>
          </label>
          {errors.privacyConsent && (
            <p className="mt-1 text-xs font-medium text-red-600" role="alert">
              {errors.privacyConsent.message}
            </p>
          )}
        </div>

        {submitState.type && (
          <div
            role="status"
            aria-live="polite"
            className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-xs sm:text-sm ${
              submitState.type === 'success'
                ? 'border-[#48A923]/30 bg-[#EAF7E3] text-[#142438]'
                : 'border-red-200 bg-red-50 text-red-800'
            }`}
          >
            {submitState.type === 'success' ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#48A923]" />
            ) : (
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
            )}
            <div className="space-y-1.5">
              <p>{submitState.message}</p>
              {submitState.whatsappUrl && (
                <a
                  href={submitState.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#073B78] underline hover:text-[#005DB5]"
                >
                  <span>Open WhatsApp</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#48A923] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#3d941c] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Opening WhatsApp...</span>
            </>
          ) : (
            <>
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Send Enquiry via WhatsApp</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}

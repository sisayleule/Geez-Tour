'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { planPageContent } from '@/content/planPage';
import {
  inquirySchema,
  type InquiryExperienceSlug,
  type InquiryFormValues,
  type InquiryInterest,
  type InquiryType,
} from '@/lib/inquiry-schema';
import type { Experience } from '@/types';

export interface PrefillTour {
  readonly slug: string;
  readonly title: string;
}

export interface PrefillDestination {
  readonly slug: string;
  readonly name: string;
}

export interface InquiryFormProps {
  experiences: readonly Experience[];
  prefillTour?: PrefillTour;
  prefillDestination?: PrefillDestination;
  prefillExperienceSlug?: InquiryExperienceSlug;
  prefillType?: InquiryType;
  defaultInterest: InquiryInterest;
  sourceUrl: string;
  serverRenderedAt: number;
  initialSubmitted?: boolean;
  initialDevMode?: boolean;
}

interface SubmittedSummary {
  readonly name: string;
  readonly email: string;
  readonly travellers: number;
  readonly preferredDates: string;
  readonly interestLabel: string;
  readonly tourTitle?: string;
  readonly destinationName?: string;
  readonly experienceTitles: readonly string[];
  readonly dev: boolean;
}

const FIELD_ANCHORS: Record<string, string> = {
  name: 'inquiry-name',
  email: 'inquiry-email',
  phone: 'inquiry-phone',
  country: 'inquiry-country',
  preferredDates: 'inquiry-dates',
  travellers: 'inquiry-travellers',
  interest: 'inquiry-interest-fieldset',
  style: 'inquiry-style-fieldset',
  budget: 'inquiry-budget',
  experienceSlugs: 'inquiry-experiences-fieldset',
  extraDetails: 'inquiry-extra-details',
  message: 'inquiry-message',
  consent: 'inquiry-consent',
};

const INPUT_BASE =
  'w-full rounded-[2px] border bg-surface px-4 py-3 text-base text-ink placeholder:text-text-muted/65 transition-colors focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green';

export function InquiryForm({
  experiences,
  prefillTour,
  prefillDestination,
  prefillExperienceSlug,
  prefillType,
  defaultInterest,
  sourceUrl,
  serverRenderedAt,
  initialSubmitted = false,
  initialDevMode = false,
}: InquiryFormProps) {
  const { form: formCopy, success: successCopy, prefillLabels } = planPageContent;

  const [startedAt, setStartedAt] = useState<number>(serverRenderedAt);
  const [serverError, setServerError] = useState<string | null>(null);
  const [errorFocusTrigger, setErrorFocusTrigger] = useState(0);
  const [submittedSummary, setSubmittedSummary] =
    useState<SubmittedSummary | null>(() =>
      initialSubmitted
        ? {
            name: '',
            email: '',
            travellers: 0,
            preferredDates: '',
            interestLabel: '',
            tourTitle: prefillTour?.title,
            destinationName: prefillDestination?.name,
            experienceTitles: [],
            dev: initialDevMode,
          }
        : null
    );

  const formRef = useRef<HTMLFormElement>(null);
  const errorSummaryRef = useRef<HTMLDivElement>(null);
  const successPanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (formRef.current) {
      formRef.current.noValidate = true;
    }
  }, []);

  useEffect(() => {
    if (submittedSummary && successPanelRef.current) {
      successPanelRef.current.focus();
    }
  }, [submittedSummary]);

  const initialExperienceSlugs: InquiryExperienceSlug[] = prefillExperienceSlug
    ? [prefillExperienceSlug]
    : [];

  const {
    register,
    handleSubmit,
    control,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<InquiryFormValues>({
    resolver: zodResolver(inquirySchema),
    shouldFocusError: false,
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      country: '',
      preferredDates: '',
      travellers: 2,
      interest: defaultInterest,
      style: '',
      budget: '',
      experienceSlugs: initialExperienceSlugs,
      tourSlug: prefillTour?.slug,
      destinationSlug: prefillDestination?.slug,
      inquiryType: prefillType,
      extraDetails: '',
      message: '',
      consent: false,
      company_website: '',
      startedAt: serverRenderedAt,
      sourceUrl,
    },
  });

  const errorEntries = Object.entries(errors).filter(
    ([key, value]) =>
      key !== 'company_website' && key !== 'startedAt' && value?.message
  );
  const errorCount = errorEntries.length;
  const hasServerError = Boolean(serverError);

  useEffect(() => {
    if (
      errorFocusTrigger > 0 &&
      (errorCount > 0 || hasServerError) &&
      errorSummaryRef.current
    ) {
      errorSummaryRef.current.focus();
    }
  }, [errorFocusTrigger, errorCount, hasServerError]);

  const watchedMessage = useWatch({ control, name: 'message' }) ?? '';
  const watchedInterest =
    useWatch({ control, name: 'interest' }) ?? defaultInterest;

  const showAcademicField =
    prefillType === 'academic' || watchedInterest === 'academic-study';
  const showLayoverField =
    !showAcademicField &&
    (prefillType === 'layover' || watchedInterest === 'addis-layover');

  const focusErrorSummary = () => {
    setErrorFocusTrigger((n) => n + 1);
  };

  const onValidSubmit = async (values: InquiryFormValues) => {
    setServerError(null);

    try {
      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          ...values,
          startedAt,
          sourceUrl,
          tourSlug: prefillTour?.slug,
          destinationSlug: prefillDestination?.slug,
          inquiryType: prefillType,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        dev?: boolean;
        error?: string;
        fieldErrors?: Record<string, string[] | undefined>;
      } | null;

      if (!response.ok || !data?.ok) {
        if (data?.fieldErrors) {
          for (const [field, messages] of Object.entries(data.fieldErrors)) {
            if (messages && messages.length > 0) {
              setError(field as keyof InquiryFormValues, {
                type: 'server',
                message: messages[0],
              });
            }
          }
        }
        setServerError(data?.error ?? formCopy.submitErrorFallback);
        focusErrorSummary();
        return;
      }

      const interestLabel =
        formCopy.interestOptions.find((opt) => opt.value === values.interest)
          ?.label ?? values.interest;

      const selectedExpTitles = (values.experienceSlugs ?? []).map((slug) => {
        const match = experiences.find((item) => item.slug === slug);
        return match ? match.title : slug;
      });

      setSubmittedSummary({
        name: values.name,
        email: values.email,
        travellers: values.travellers,
        preferredDates: values.preferredDates ?? '',
        interestLabel,
        tourTitle: prefillTour?.title,
        destinationName: prefillDestination?.name,
        experienceTitles: selectedExpTitles,
        dev: Boolean(data.dev),
      });
    } catch {
      setServerError(formCopy.submitErrorFallback);
      focusErrorSummary();
    }
  };

  const onInvalidSubmit = () => {
    setServerError(null);
    focusErrorSummary();
  };

  const handleResetToNewInquiry = () => {
    const freshTimestamp = Date.now();
    setStartedAt(freshTimestamp);
    setServerError(null);
    setSubmittedSummary(null);
    reset({
      name: '',
      email: '',
      phone: '',
      country: '',
      preferredDates: '',
      travellers: 2,
      interest: defaultInterest,
      style: '',
      budget: '',
      experienceSlugs: initialExperienceSlugs,
      tourSlug: prefillTour?.slug,
      destinationSlug: prefillDestination?.slug,
      inquiryType: prefillType,
      extraDetails: '',
      message: '',
      consent: false,
      company_website: '',
      startedAt: freshTimestamp,
      sourceUrl,
    });
  };

  if (submittedSummary) {
    const hasDetails = Boolean(submittedSummary.name || submittedSummary.email);
    return (
      <div
        ref={successPanelRef}
        tabIndex={-1}
        aria-live="polite"
        className="rounded-[2px] border border-green/30 bg-surface p-6 sm:p-8 md:p-10 space-y-6 outline-none"
      >
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 text-green">
            <CheckCircle2 size={20} aria-hidden="true" />
            <Eyebrow tone="light">{successCopy.eyebrow}</Eyebrow>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
            {successCopy.heading}
          </h2>
          <p className="text-base text-text-body leading-relaxed">
            {successCopy.body}
          </p>
        </div>

        {submittedSummary.dev && (
          <p className="rounded-[2px] border border-parchment-deep bg-parchment px-4 py-3 text-sm text-text-muted leading-relaxed">
            {successCopy.devNotice}
          </p>
        )}

        {hasDetails && (
          <div className="rounded-[2px] border border-parchment-deep bg-parchment/55 p-5 space-y-3">
            <h3 className="font-display text-lg font-semibold text-ink">
              {successCopy.summaryHeading}
            </h3>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              <div>
                <dt className="text-text-muted">{successCopy.summaryLabels.name}</dt>
                <dd className="font-medium text-ink">{submittedSummary.name}</dd>
              </div>
              <div>
                <dt className="text-text-muted">{successCopy.summaryLabels.email}</dt>
                <dd className="font-medium text-ink">{submittedSummary.email}</dd>
              </div>
              <div>
                <dt className="text-text-muted">
                  {successCopy.summaryLabels.travellers}
                </dt>
                <dd className="font-medium text-ink">
                  {submittedSummary.travellers}
                </dd>
              </div>
              <div>
                <dt className="text-text-muted">
                  {successCopy.summaryLabels.dates}
                </dt>
                <dd className="font-medium text-ink">
                  {submittedSummary.preferredDates || 'Flexible'}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-text-muted">
                  {successCopy.summaryLabels.interest}
                </dt>
                <dd className="font-medium text-ink">
                  {submittedSummary.interestLabel}
                </dd>
              </div>
              {submittedSummary.tourTitle && (
                <div className="sm:col-span-2">
                  <dt className="text-text-muted">
                    {successCopy.summaryLabels.journey}
                  </dt>
                  <dd className="font-medium text-ink">
                    {submittedSummary.tourTitle}
                  </dd>
                </div>
              )}
              {submittedSummary.destinationName && (
                <div className="sm:col-span-2">
                  <dt className="text-text-muted">
                    {successCopy.summaryLabels.destination}
                  </dt>
                  <dd className="font-medium text-ink">
                    {submittedSummary.destinationName}
                  </dd>
                </div>
              )}
              {submittedSummary.experienceTitles.length > 0 && (
                <div className="sm:col-span-2">
                  <dt className="text-text-muted">
                    {successCopy.summaryLabels.experiences}
                  </dt>
                  <dd className="font-medium text-ink">
                    {submittedSummary.experienceTitles.join(', ')}
                  </dd>
                </div>
              )}
            </dl>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Button
            type="button"
            variant="primary"
            size="lg"
            onClick={handleResetToNewInquiry}
          >
            {successCopy.sendAnotherLabel}
          </Button>
          <Button
            href={successCopy.browseToursHref}
            variant="outline"
            tone="light"
            size="lg"
          >
            {successCopy.browseToursLabel}
          </Button>
        </div>
      </div>
    );
  }

  const hasPrefillContext = Boolean(
    prefillTour || prefillDestination || prefillExperienceSlug || prefillType
  );
  const prefillExpObj = prefillExperienceSlug
    ? experiences.find((exp) => exp.slug === prefillExperienceSlug)
    : undefined;

  const extraFieldCopy = showAcademicField
    ? formCopy.fields.academicDetails
    : formCopy.fields.layoverDetails;

  const messageCount = watchedMessage.length;
  const maxMessageChars = formCopy.fields.message.maxChars;

  return (
    <div className="space-y-6">
      <noscript>
        <div className="rounded-[2px] border border-parchment-deep bg-surface p-4 text-sm text-text-body leading-relaxed">
          {planPageContent.noscriptNotice}{' '}
          <Link
            href={planPageContent.noscriptContactHref}
            className="font-semibold text-green underline underline-offset-4"
          >
            {planPageContent.noscriptContactLabel}
          </Link>
          .
        </div>
      </noscript>

      {hasPrefillContext && (
        <div className="rounded-[2px] border border-parchment-deep bg-surface p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1 text-sm text-ink">
            {prefillTour && (
              <p>
                <span className="text-text-muted">{prefillLabels.tour}: </span>
                <strong className="font-semibold">{prefillTour.title}</strong>
              </p>
            )}
            {prefillDestination && (
              <p>
                <span className="text-text-muted">
                  {prefillLabels.destination}:{' '}
                </span>
                <strong className="font-semibold">
                  {prefillDestination.name}
                </strong>
              </p>
            )}
            {prefillExpObj && (
              <p>
                <span className="text-text-muted">
                  {prefillLabels.experience}:{' '}
                </span>
                <strong className="font-semibold">{prefillExpObj.title}</strong>
              </p>
            )}
            {prefillType === 'academic' && (
              <p className="font-semibold text-green">
                {prefillLabels.academic}
              </p>
            )}
            {prefillType === 'layover' && (
              <p className="font-semibold text-green">
                {prefillLabels.layover}
              </p>
            )}
          </div>
          <Link
            href={prefillLabels.clearHref}
            className="text-xs font-semibold uppercase tracking-[0.14em] text-green hover:text-ink underline underline-offset-4"
          >
            {prefillLabels.clearLabel}
          </Link>
        </div>
      )}

      {(errorEntries.length > 0 || serverError) && (
        <div
          ref={errorSummaryRef}
          tabIndex={-1}
          role="alert"
          data-error-summary="true"
          className="rounded-[2px] border border-terracotta bg-surface p-5 space-y-2.5 outline-none"
        >
          <div className="flex items-start gap-2.5 text-terracotta">
            <AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
            <h2 className="font-display text-lg font-semibold text-ink">
              {formCopy.errorSummaryHeading}
            </h2>
          </div>

          {serverError && (
            <p className="text-sm font-medium text-terracotta pl-7">
              {serverError}
            </p>
          )}

          {errorEntries.length > 0 && (
            <ul className="list-disc pl-11 space-y-1 text-sm text-terracotta">
              {errorEntries.map(([field, err]) => (
                <li key={field}>
                  <a
                    href={`#${FIELD_ANCHORS[field] ?? 'inquiry-form'}`}
                    className="underline underline-offset-2 hover:text-ink"
                  >
                    {err?.message}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      <form
        ref={formRef}
        id="inquiry-form"
        action="/api/inquiry"
        method="POST"
        onSubmit={(event) => {
          void handleSubmit(onValidSubmit, onInvalidSubmit)(event);
        }}
        className="rounded-[2px] border border-parchment-deep bg-surface p-6 sm:p-8 md:p-10 space-y-7"
      >
        <p className="text-xs text-text-muted">{formCopy.requiredLegend}</p>

        {/* Hidden progressive-enhancement and prefill tracking inputs */}
        <input
          type="hidden"
          defaultValue={startedAt}
          {...register('startedAt', { valueAsNumber: true })}
        />
        <input type="hidden" defaultValue={sourceUrl} {...register('sourceUrl')} />
        {prefillTour && (
          <input
            type="hidden"
            defaultValue={prefillTour.slug}
            {...register('tourSlug')}
          />
        )}
        {prefillDestination && (
          <input
            type="hidden"
            defaultValue={prefillDestination.slug}
            {...register('destinationSlug')}
          />
        )}
        {prefillType && (
          <input
            type="hidden"
            defaultValue={prefillType}
            {...register('inquiryType')}
          />
        )}

        {/* Honeypot field: visually hidden cleanly via CSS clip without display:none */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="company_website">Company website</label>
          <input
            id="company_website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register('company_website')}
          />
        </div>

        {/* Contact details row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="inquiry-name"
              className="block text-sm font-semibold text-ink mb-1.5"
            >
              {formCopy.fields.name.label}{' '}
              <span className="text-terracotta font-medium text-xs">
                {formCopy.fields.name.requiredTag}
              </span>
            </label>
            <input
              id="inquiry-name"
              type="text"
              required
              minLength={2}
              maxLength={120}
              autoComplete="name"
              placeholder={formCopy.fields.name.placeholder}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'inquiry-name-error' : undefined}
              className={`${INPUT_BASE} ${
                errors.name ? 'border-terracotta' : 'border-parchment-deep'
              }`}
              {...register('name')}
            />
            {errors.name && (
              <p
                id="inquiry-name-error"
                className="mt-1.5 text-sm text-terracotta"
              >
                {errors.name.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="inquiry-email"
              className="block text-sm font-semibold text-ink mb-1.5"
            >
              {formCopy.fields.email.label}{' '}
              <span className="text-terracotta font-medium text-xs">
                {formCopy.fields.email.requiredTag}
              </span>
            </label>
            <input
              id="inquiry-email"
              type="email"
              required
              maxLength={254}
              autoComplete="email"
              inputMode="email"
              placeholder={formCopy.fields.email.placeholder}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'inquiry-email-error' : undefined}
              className={`${INPUT_BASE} ${
                errors.email ? 'border-terracotta' : 'border-parchment-deep'
              }`}
              {...register('email')}
            />
            {errors.email && (
              <p
                id="inquiry-email-error"
                className="mt-1.5 text-sm text-terracotta"
              >
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="inquiry-phone"
              className="block text-sm font-semibold text-ink mb-1.5"
            >
              {formCopy.fields.phone.label}{' '}
              <span className="text-text-muted font-normal text-xs">
                {formCopy.fields.phone.optionalTag}
              </span>
            </label>
            <input
              id="inquiry-phone"
              type="tel"
              maxLength={40}
              autoComplete="tel"
              inputMode="tel"
              placeholder={formCopy.fields.phone.placeholder}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'inquiry-phone-error' : undefined}
              className={`${INPUT_BASE} ${
                errors.phone ? 'border-terracotta' : 'border-parchment-deep'
              }`}
              {...register('phone')}
            />
            {errors.phone && (
              <p
                id="inquiry-phone-error"
                className="mt-1.5 text-sm text-terracotta"
              >
                {errors.phone.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="inquiry-country"
              className="block text-sm font-semibold text-ink mb-1.5"
            >
              {formCopy.fields.country.label}{' '}
              <span className="text-text-muted font-normal text-xs">
                {formCopy.fields.country.optionalTag}
              </span>
            </label>
            <input
              id="inquiry-country"
              type="text"
              maxLength={80}
              autoComplete="country-name"
              placeholder={formCopy.fields.country.placeholder}
              aria-invalid={Boolean(errors.country)}
              aria-describedby={
                errors.country ? 'inquiry-country-error' : undefined
              }
              className={`${INPUT_BASE} ${
                errors.country ? 'border-terracotta' : 'border-parchment-deep'
              }`}
              {...register('country')}
            />
            {errors.country && (
              <p
                id="inquiry-country-error"
                className="mt-1.5 text-sm text-terracotta"
              >
                {errors.country.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="inquiry-dates"
              className="block text-sm font-semibold text-ink mb-1.5"
            >
              {formCopy.fields.preferredDates.label}{' '}
              <span className="text-text-muted font-normal text-xs">
                {formCopy.fields.preferredDates.optionalTag}
              </span>
            </label>
            <input
              id="inquiry-dates"
              type="text"
              maxLength={120}
              placeholder={formCopy.fields.preferredDates.placeholder}
              aria-invalid={Boolean(errors.preferredDates)}
              aria-describedby={
                errors.preferredDates ? 'inquiry-dates-error' : undefined
              }
              className={`${INPUT_BASE} ${
                errors.preferredDates
                  ? 'border-terracotta'
                  : 'border-parchment-deep'
              }`}
              {...register('preferredDates')}
            />
            {errors.preferredDates && (
              <p
                id="inquiry-dates-error"
                className="mt-1.5 text-sm text-terracotta"
              >
                {errors.preferredDates.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="inquiry-travellers"
              className="block text-sm font-semibold text-ink mb-1.5"
            >
              {formCopy.fields.travellers.label}{' '}
              <span className="text-terracotta font-medium text-xs">
                {formCopy.fields.travellers.requiredTag}
              </span>
            </label>
            <input
              id="inquiry-travellers"
              type="number"
              required
              min={1}
              max={50}
              step={1}
              defaultValue={2}
              inputMode="numeric"
              aria-invalid={Boolean(errors.travellers)}
              aria-describedby={
                errors.travellers
                  ? 'inquiry-travellers-error'
                  : 'inquiry-travellers-help'
              }
              className={`${INPUT_BASE} ${
                errors.travellers
                  ? 'border-terracotta'
                  : 'border-parchment-deep'
              }`}
              {...register('travellers', { valueAsNumber: true })}
            />
            {errors.travellers ? (
              <p
                id="inquiry-travellers-error"
                className="mt-1.5 text-sm text-terracotta"
              >
                {errors.travellers.message}
              </p>
            ) : (
              <p
                id="inquiry-travellers-help"
                className="mt-1.5 text-xs text-text-muted"
              >
                {formCopy.fields.travellers.helper}
              </p>
            )}
          </div>
        </div>

        {/* Main focus fieldset */}
        <fieldset
          id="inquiry-interest-fieldset"
          aria-describedby={
            errors.interest ? 'inquiry-interest-error' : undefined
          }
          className="space-y-3"
        >
          <legend className="text-sm font-semibold text-ink">
            {formCopy.fields.interest.legend}{' '}
            <span className="text-terracotta font-medium text-xs">
              {formCopy.fields.interest.requiredTag}
            </span>
          </legend>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {formCopy.interestOptions.map((option) => (
              <label
                key={option.value}
                className="flex items-start gap-3 rounded-[2px] border border-parchment-deep bg-parchment/35 px-3.5 py-3 text-sm text-ink cursor-pointer hover:border-green transition-colors"
              >
                <input
                  type="radio"
                  value={option.value}
                  required
                  defaultChecked={option.value === defaultInterest}
                  className="mt-0.5 h-4 w-4 accent-green shrink-0"
                  {...register('interest')}
                />
                <span className="leading-snug">{option.label}</span>
              </label>
            ))}
          </div>

          {errors.interest && (
            <p
              id="inquiry-interest-error"
              className="text-sm text-terracotta"
            >
              {errors.interest.message}
            </p>
          )}
        </fieldset>

        {/* Conditional academic / layover field */}
        {(showAcademicField || showLayoverField) && (
          <div>
            <label
              htmlFor="inquiry-extra-details"
              className="block text-sm font-semibold text-ink mb-1.5"
            >
              {extraFieldCopy.label}{' '}
              <span className="text-text-muted font-normal text-xs">
                {extraFieldCopy.optionalTag}
              </span>
            </label>
            <textarea
              id="inquiry-extra-details"
              rows={3}
              maxLength={600}
              placeholder={extraFieldCopy.placeholder}
              aria-invalid={Boolean(errors.extraDetails)}
              aria-describedby={
                errors.extraDetails ? 'inquiry-extra-error' : undefined
              }
              className={`${INPUT_BASE} resize-y ${
                errors.extraDetails
                  ? 'border-terracotta'
                  : 'border-parchment-deep'
              }`}
              {...register('extraDetails')}
            />
            {errors.extraDetails && (
              <p
                id="inquiry-extra-error"
                className="mt-1.5 text-sm text-terracotta"
              >
                {errors.extraDetails.message}
              </p>
            )}
          </div>
        )}

        {/* Style fieldset */}
        <fieldset id="inquiry-style-fieldset" className="space-y-3">
          <legend className="text-sm font-semibold text-ink">
            {formCopy.fields.style.legend}{' '}
            <span className="text-text-muted font-normal text-xs">
              {formCopy.fields.style.optionalTag}
            </span>
          </legend>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {formCopy.styleOptions.map((option) => (
              <label
                key={option.value}
                className="flex items-start gap-3 rounded-[2px] border border-parchment-deep bg-parchment/35 px-3.5 py-3 text-sm text-ink cursor-pointer hover:border-green transition-colors"
              >
                <input
                  type="radio"
                  value={option.value}
                  className="mt-0.5 h-4 w-4 accent-green shrink-0"
                  {...register('style')}
                />
                <span className="leading-snug">{option.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* Budget select */}
        <div>
          <label
            htmlFor="inquiry-budget"
            className="block text-sm font-semibold text-ink mb-1.5"
          >
            {formCopy.fields.budget.label}{' '}
            <span className="text-text-muted font-normal text-xs">
              {formCopy.fields.budget.optionalTag}
            </span>
          </label>
          <select
            id="inquiry-budget"
            className={`${INPUT_BASE} border-parchment-deep`}
            {...register('budget')}
          >
            <option value="">{formCopy.fields.budget.emptyOption}</option>
            {formCopy.budgetOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Experiences checkbox group */}
        <fieldset id="inquiry-experiences-fieldset" className="space-y-3">
          <legend className="text-sm font-semibold text-ink">
            {formCopy.fields.experienceSlugs.legend}{' '}
            <span className="text-text-muted font-normal text-xs">
              {formCopy.fields.experienceSlugs.optionalTag}
            </span>
          </legend>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {experiences.map((exp) => (
              <label
                key={exp.slug}
                className="flex items-start gap-3 rounded-[2px] border border-parchment-deep bg-parchment/35 px-3.5 py-3 text-sm text-ink cursor-pointer hover:border-green transition-colors"
              >
                <input
                  type="checkbox"
                  value={exp.slug}
                  defaultChecked={exp.slug === prefillExperienceSlug}
                  className="mt-0.5 h-4 w-4 accent-green shrink-0"
                  {...register('experienceSlugs')}
                />
                <span className="leading-snug">
                  <span className="font-medium block">{exp.title}</span>
                  <span className="text-xs text-text-muted">{exp.duration}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* Message textarea */}
        <div>
          <div className="flex items-baseline justify-between gap-4 mb-1.5">
            <label
              htmlFor="inquiry-message"
              className="block text-sm font-semibold text-ink"
            >
              {formCopy.fields.message.label}{' '}
              <span className="text-terracotta font-medium text-xs">
                {formCopy.fields.message.requiredTag}
              </span>
            </label>
            <span
              aria-live="polite"
              className={`text-xs tabular-nums ${
                messageCount > maxMessageChars
                  ? 'text-terracotta font-semibold'
                  : 'text-text-muted'
              }`}
            >
              {messageCount} / {maxMessageChars}
            </span>
          </div>

          <textarea
            id="inquiry-message"
            required
            rows={5}
            minLength={10}
            maxLength={maxMessageChars}
            placeholder={formCopy.fields.message.placeholder}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message ? 'inquiry-message-error' : undefined
            }
            className={`${INPUT_BASE} resize-y ${
              errors.message ? 'border-terracotta' : 'border-parchment-deep'
            }`}
            {...register('message')}
          />

          {errors.message && (
            <p
              id="inquiry-message-error"
              className="mt-1.5 text-sm text-terracotta"
            >
              {errors.message.message}
            </p>
          )}
        </div>

        {/* Consent checkbox */}
        <div className="space-y-1.5">
          <label
            htmlFor="inquiry-consent"
            className="flex items-start gap-3 text-sm text-text-body cursor-pointer"
          >
            <input
              id="inquiry-consent"
              type="checkbox"
              required
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={
                errors.consent ? 'inquiry-consent-error' : undefined
              }
              className="mt-1 h-4 w-4 accent-green shrink-0"
              {...register('consent')}
            />
            <span className="leading-relaxed">
              {formCopy.fields.consent.label}{' '}
              <span className="text-terracotta font-medium text-xs">
                {formCopy.fields.consent.requiredTag}
              </span>{' '}
              <Link
                href={formCopy.fields.consent.privacyHref}
                className="text-green font-medium underline underline-offset-4 hover:text-ink"
              >
                {formCopy.fields.consent.privacyLabel}
              </Link>
              .
            </span>
          </label>
          {errors.consent && (
            <p
              id="inquiry-consent-error"
              className="text-sm text-terracotta pl-7"
            >
              {errors.consent.message}
            </p>
          )}
        </div>

        <div className="pt-2">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={isSubmitting}
            className="w-full sm:w-auto disabled:opacity-60"
          >
            {isSubmitting ? formCopy.submittingLabel : formCopy.submitLabel}
          </Button>
        </div>
      </form>
    </div>
  );
}

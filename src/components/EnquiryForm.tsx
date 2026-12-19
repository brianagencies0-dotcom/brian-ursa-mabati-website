import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { getProductBySlug, PRODUCTS } from '../data/products';
import {
  buildEnquiryMessage,
  buildEnquiryWhatsAppUrl,
  validateStep,
  type EnquiryFormData,
  type ValidationErrors,
} from '../utils/whatsapp';

type StepNumber = 1 | 2 | 3 | 4;

const STEP_LABELS: { step: StepNumber; label: string }[] = [
  { step: 1, label: 'Project' },
  { step: 2, label: 'Profile' },
  { step: 3, label: 'Details' },
  { step: 4, label: 'Send' },
];

const PROJECT_TYPES: Array<EnquiryFormData['projectType']> = [
  'Residential',
  'Commercial',
  'Renovation',
  'Other',
];

export function EnquiryForm() {
  const [searchParams] = useSearchParams();
  const initialSlug = searchParams.get('product');
  const preselected = getProductBySlug(initialSlug);

  const [step, setStep] = useState<StepNumber>(1);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [formData, setFormData] = useState<EnquiryFormData>({
    projectType: 'Residential',
    productName: preselected ? preselected.name : '',
    productSlug: preselected ? preselected.slug : '',
    quantityNote: '',
    location: '',
    fullName: '',
    phone: '',
    notes: '',
  });

  useEffect(() => {
    const slug = searchParams.get('product');
    const matched = getProductBySlug(slug);
    if (matched) {
      setFormData((prev) => ({
        ...prev,
        productName: matched.name,
        productSlug: matched.slug,
      }));
    }
  }, [searchParams]);

  const updateField = <K extends keyof EnquiryFormData>(
    key: K,
    value: EnquiryFormData[K]
  ) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (key in errors) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key as keyof ValidationErrors];
        return next;
      });
    }
  };

  const handleNext = () => {
    if (step === 4) return;
    const stepErrors = validateStep(step, formData);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    setErrors({});
    setStep((prev) => (prev + 1) as StepNumber);
  };

  const handleBack = () => {
    setErrors({});
    setStep((prev) => (prev > 1 ? ((prev - 1) as StepNumber) : 1));
  };

  const handlePrepareWhatsApp = () => {
    const step1 = validateStep(1, formData);
    const step2 = validateStep(2, formData);
    const step3 = validateStep(3, formData);
    const combined = { ...step1, ...step2, ...step3 };
    if (Object.keys(combined).length > 0) {
      setErrors(combined);
      if (Object.keys(step1).length > 0) setStep(1);
      else if (Object.keys(step2).length > 0) setStep(2);
      else setStep(3);
      return;
    }
    const url = buildEnquiryWhatsAppUrl(formData);
    setSubmittedUrl(url);
  };

  const handleReset = () => {
    setSubmittedUrl(null);
    setStep(1);
    setErrors({});
  };

  const messagePreview = buildEnquiryMessage(formData);
  const directUrl = buildEnquiryWhatsAppUrl(formData);

  return (
    <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8">
      {/* Step indicator */}
      <ol
        aria-label="Enquiry form steps"
        className="grid grid-cols-4 gap-2 mb-8 pb-6 border-b border-[var(--color-border)]"
      >
        {STEP_LABELS.map((item) => {
          const isCurrent = step === item.step && !submittedUrl;
          const isDone = submittedUrl ? true : step > item.step;
          return (
            <li key={item.step}>
              <button
                type="button"
                onClick={() => {
                  if (submittedUrl) return;
                  if (item.step < step) setStep(item.step);
                }}
                disabled={item.step > step || Boolean(submittedUrl)}
                aria-current={isCurrent ? 'step' : undefined}
                className="w-full text-left disabled:cursor-default"
              >
                <span
                  className={`block h-1 rounded-full mb-2.5 transition-colors ${
                    isCurrent || isDone
                      ? 'bg-[var(--color-accent)]'
                      : 'bg-[var(--color-border)]'
                  }`}
                />
                <span className="font-mono-label text-[11px] sm:text-xs text-[var(--color-text-muted)] block">
                  0{item.step}
                </span>
                <span
                  className={`text-xs sm:text-sm font-medium ${
                    isCurrent || isDone
                      ? 'text-[var(--color-text)]'
                      : 'text-[var(--color-text-muted)]'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <div aria-live="polite">
        {submittedUrl ? (
          <div className="py-4">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[var(--color-success-bg)] text-[var(--color-success)] mb-4">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h2 className="font-display font-semibold text-2xl text-[var(--color-text)]">
              Your enquiry message is ready for WhatsApp
            </h2>
            <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[var(--color-text-muted)] max-w-[54ch]">
              Tap the button below to open WhatsApp with your project summary
              already typed in. Remember to press send inside WhatsApp so your
              message reaches the Brian Agencies sales desk.
            </p>

            <div className="mt-6 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-2)] p-4">
              <p className="font-mono-label text-xs text-[var(--color-text-muted)] mb-2">
                Message prepared
              </p>
              <pre className="whitespace-pre-wrap font-body text-sm text-[var(--color-text)] leading-relaxed">
                {messagePreview}
              </pre>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={submittedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-full bg-[var(--color-accent)] text-[var(--color-accent-contrast)] hover:bg-[var(--color-accent-hover)] text-sm font-medium transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Open WhatsApp and send</span>
              </a>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center justify-center min-h-[48px] px-5 rounded-full border border-[var(--color-border)] text-sm font-medium text-[var(--color-text)] hover:border-[var(--color-border-strong)] transition-colors"
              >
                Start another enquiry
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (step < 4) handleNext();
              else handlePrepareWhatsApp();
            }}
            noValidate
          >
            {/* Step 1: Project */}
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-display font-semibold text-xl sm:text-2xl text-[var(--color-text)]">
                    Tell us about your project
                  </h2>
                  <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                    We use this to guide your profile choice and check delivery in your area.
                  </p>
                </div>

                <fieldset>
                  <legend className="text-sm font-medium text-[var(--color-text)] mb-3">
                    Project type
                  </legend>
                  <div className="grid grid-cols-2 gap-3">
                    {PROJECT_TYPES.map((type) => {
                      const active = formData.projectType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => updateField('projectType', type)}
                          aria-pressed={active}
                          className={`min-h-[48px] px-4 rounded-[var(--radius-md)] border text-sm font-medium text-left transition-colors ${
                            active
                              ? 'border-[var(--color-accent)] bg-[var(--color-surface-2)] text-[var(--color-text)]'
                              : 'border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-text)]'
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                  {errors.projectType && (
                    <p className="mt-2 text-xs text-[var(--color-error)]" role="alert">
                      {errors.projectType}
                    </p>
                  )}
                </fieldset>

                <div>
                  <label
                    htmlFor="enquiry-location"
                    className="block text-sm font-medium text-[var(--color-text)] mb-2"
                  >
                    Delivery town or estate
                  </label>
                  <input
                    id="enquiry-location"
                    type="text"
                    value={formData.location}
                    onChange={(event) => updateField('location', event.target.value)}
                    placeholder="e.g. Milimani, Kisumu or Bondo"
                    className="w-full min-h-[48px] px-4 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]/70"
                  />
                  {errors.location && (
                    <p className="mt-2 text-xs text-[var(--color-error)]" role="alert">
                      {errors.location}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-quantity"
                    className="block text-sm font-medium text-[var(--color-text)] mb-2"
                  >
                    Estimated roof size or sheet count (optional)
                  </label>
                  <input
                    id="enquiry-quantity"
                    type="text"
                    value={formData.quantityNote}
                    onChange={(event) => updateField('quantityNote', event.target.value)}
                    placeholder="e.g. 160 sq metres, or 60 sheets of 3m"
                    className="w-full min-h-[48px] px-4 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]/70"
                  />
                </div>
              </div>
            )}

            {/* Step 2: Profile */}
            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-display font-semibold text-xl sm:text-2xl text-[var(--color-text)]">
                    Which roofing profile interests you?
                  </h2>
                  <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                    Pick a category below, or ask us to recommend one for your roof.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {PRODUCTS.map((product) => {
                    const active = formData.productName === product.name;
                    return (
                      <button
                        key={product.slug}
                        type="button"
                        onClick={() => {
                          updateField('productName', product.name);
                          updateField('productSlug', product.slug);
                        }}
                        aria-pressed={active}
                        className={`flex items-start gap-3 min-h-[60px] p-4 rounded-[var(--radius-md)] border text-left transition-colors ${
                          active
                            ? 'border-[var(--color-accent)] bg-[var(--color-surface-2)]'
                            : 'border-[var(--color-border)] hover:border-[var(--color-border-strong)]'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1 w-3 h-3 rounded-[3px] shrink-0"
                          style={{ backgroundColor: product.accentHex }}
                        />
                        <span>
                          <span className="block text-sm font-semibold text-[var(--color-text)]">
                            {product.name}
                          </span>
                          <span className="block text-xs text-[var(--color-text-muted)] mt-0.5">
                            {product.profileShape}
                          </span>
                        </span>
                      </button>
                    );
                  })}

                  <button
                    type="button"
                    onClick={() => {
                      updateField('productName', 'Help me choose');
                      updateField('productSlug', '');
                    }}
                    aria-pressed={formData.productName === 'Help me choose'}
                    className={`flex items-start gap-3 min-h-[60px] p-4 rounded-[var(--radius-md)] border text-left transition-colors ${
                      formData.productName === 'Help me choose'
                        ? 'border-[var(--color-accent)] bg-[var(--color-surface-2)]'
                        : 'border-[var(--color-border)] hover:border-[var(--color-border-strong)]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1 w-3 h-3 rounded-[3px] shrink-0 border border-[var(--color-border-strong)]"
                    />
                    <span>
                      <span className="block text-sm font-semibold text-[var(--color-text)]">
                        Help me choose
                      </span>
                      <span className="block text-xs text-[var(--color-text-muted)] mt-0.5">
                        Get advice based on your roof plan
                      </span>
                    </span>
                  </button>
                </div>

                {errors.productName && (
                  <p className="text-xs text-[var(--color-error)]" role="alert">
                    {errors.productName}
                  </p>
                )}
              </div>
            )}

            {/* Step 3: Details */}
            {step === 3 && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-display font-semibold text-xl sm:text-2xl text-[var(--color-text)]">
                    Your contact details
                  </h2>
                  <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                    These details are included inside your WhatsApp message only. We do not store them on a server.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block text-sm font-medium text-[var(--color-text)] mb-2"
                  >
                    Your name
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    autoComplete="name"
                    value={formData.fullName}
                    onChange={(event) => updateField('fullName', event.target.value)}
                    placeholder="e.g. Grace Otieno"
                    className="w-full min-h-[48px] px-4 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]/70"
                  />
                  {errors.fullName && (
                    <p className="mt-2 text-xs text-[var(--color-error)]" role="alert">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-phone"
                    className="block text-sm font-medium text-[var(--color-text)] mb-2"
                  >
                    Phone number
                  </label>
                  <input
                    id="enquiry-phone"
                    type="tel"
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={(event) => updateField('phone', event.target.value)}
                    placeholder="e.g. 0741 776 468"
                    className="w-full min-h-[48px] px-4 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]/70"
                  />
                  {errors.phone && (
                    <p className="mt-2 text-xs text-[var(--color-error)]" role="alert">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-notes"
                    className="block text-sm font-medium text-[var(--color-text)] mb-2"
                  >
                    Additional notes or preferred colour (optional)
                  </label>
                  <textarea
                    id="enquiry-notes"
                    rows={3}
                    value={formData.notes}
                    onChange={(event) => updateField('notes', event.target.value)}
                    placeholder="Share colour preference, timeline, or questions about ridges and valleys."
                    className="w-full p-4 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]/70"
                  />
                </div>
              </div>
            )}

            {/* Step 4: Review & Send */}
            {step === 4 && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-display font-semibold text-xl sm:text-2xl text-[var(--color-text)]">
                    Review your WhatsApp enquiry
                  </h2>
                  <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                    Check the details below before opening WhatsApp. You can still edit the text inside WhatsApp before pressing send.
                  </p>
                </div>

                <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-2)] p-5">
                  <pre className="whitespace-pre-wrap font-body text-sm text-[var(--color-text)] leading-relaxed">
                    {messagePreview}
                  </pre>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="mt-8 pt-6 border-t border-[var(--color-border)] flex flex-wrap items-center justify-between gap-3">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={handleBack}
                  className="inline-flex items-center gap-2 min-h-[46px] px-5 rounded-full border border-[var(--color-border)] text-sm font-medium text-[var(--color-text)] hover:border-[var(--color-border-strong)] transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
              ) : (
                <span />
              )}

              {step < 4 ? (
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-full bg-[var(--color-accent)] text-[var(--color-accent-contrast)] hover:bg-[var(--color-accent-hover)] text-sm font-medium transition-colors"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handlePrepareWhatsApp}
                    className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-full bg-[var(--color-accent)] text-[var(--color-accent-contrast)] hover:bg-[var(--color-accent-hover)] text-sm font-medium transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Prepare WhatsApp message</span>
                  </button>
                  <a
                    href={directUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sr-only"
                  >
                    Open WhatsApp directly
                  </a>
                </div>
              )}
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

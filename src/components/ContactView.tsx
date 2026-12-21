import { useEffect, useState } from 'react';
import { ArrowLeft, Check, Copy, Mail } from 'lucide-react';
import { COPY, type Language } from '../i18n/translations.ts';
import type { InquiryType, PortfolioProfile } from '../types/portfolio.ts';

interface ContactViewProps {
  profile: PortfolioProfile;
  lang: Language;
  initialScope?: string;
  onBack?: () => void;
}

const INQUIRY_TYPES: InquiryType[] = [
  'Job opportunity',
  'Freelance project',
  'Collaboration',
  'Other inquiry',
];

export function ContactView({ profile, lang, initialScope = '', onBack }: ContactViewProps) {
  const t = COPY[lang].contact;
  const [inquiryType, setInquiryType] = useState<InquiryType>(
    initialScope ? 'Freelance project' : 'Job opportunity'
  );
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [serviceInterest, setServiceInterest] = useState(initialScope);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<'email' | 'details' | null>(null);

  useEffect(() => {
    if (initialScope) {
      setInquiryType('Freelance project');
      setServiceInterest(initialScope);
    }
  }, [initialScope]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedField('email');
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleCopyInquiryDetails = async () => {
    const summary = [
      `Inquiry Type: ${inquiryType}`,
      name ? `Name: ${name}` : null,
      email ? `Reply Email: ${email}` : null,
      company ? `Organization: ${company}` : null,
      serviceInterest ? `Service Scope: ${serviceInterest}` : null,
      `Message:\n${message || '(No message entered yet)'}`,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(summary);
      setCopiedField('details');
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitSuccess(false);

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg(
        lang === 'ko'
          ? '올바른 이메일 주소를 입력해 주세요.'
          : 'Please enter a valid email address.'
      );
      return;
    }

    if (message.trim().length < 10) {
      setErrorMsg(
        lang === 'ko'
          ? '메시지를 10자 이상 입력해 주세요.'
          : 'Please enter a message of at least 10 characters.'
      );
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: inquiryType,
          name,
          email,
          company,
          serviceInterest,
          message,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not save your inquiry. Please check your details.');
      } else {
        setSubmitSuccess(true);
        setName('');
        setEmail('');
        setCompany('');
        setServiceInterest('');
        setMessage('');
      }
    } catch {
      setErrorMsg('Unable to reach server. Please email directly using the address on the left.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="page-enter max-w-[1200px] mx-auto px-6 md:px-10 pt-10 pb-16 md:pt-14 md:pb-28">
      {onBack && (
        <div className="mb-10">
          <button
            type="button"
            onClick={onBack}
            className="group inline-flex items-center gap-2 py-2 text-[14px] font-medium text-[#777570] hover:text-[#202020] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#202020]"
          >
            <ArrowLeft
              className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            <span>Back</span>
          </button>
        </div>
      )}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Column: Direct Email & Availability */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
          <div>
            <p className="text-[14px] font-medium text-[#315EFB]">{t.kicker}</p>
            <h1 className="mt-3 font-display text-[36px] md:text-[56px] font-bold leading-[1.08] tracking-[-0.03em] text-[#191F28] text-balance">
              {t.headline}
            </h1>
            <p className="mt-4 text-base md:text-[18px] leading-[1.6] text-[#6B7684]">
              {t.subtitle}
            </p>

            {/* Direct Email */}
            <div className="mt-8">
              <div className="p-6 bg-[#F5F7FA] border border-[#E5E8EB] rounded-[24px]">
                <p className="text-[14px] font-medium text-[#6B7684]">{t.directEmail}</p>
                <div className="mt-2 flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2.5 text-base font-semibold text-[#191F28] hover:text-[#315EFB] transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 shrink-0 text-[#315EFB]" aria-hidden="true" />
                    <span>{profile.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#191F28] bg-[#FFFFFF] hover:bg-[#EDF2FF] border border-[#E5E8EB] rounded-[12px] transition-colors duration-200 shrink-0 cursor-pointer"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#315EFB]" aria-hidden="true" />
                        <span>{t.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t.copy}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-[#E5E8EB] space-y-2 text-[14px] text-[#6B7684]">
            <p className="font-semibold text-[#191F28]">{t.locationTitle}</p>
            <p>
              {profile.location} · {profile.availability}
            </p>
            <p>{profile.responseExpectation}</p>
          </div>
        </div>

        {/* Right Column: Validated Inquiry Form */}
        <div className="lg:col-span-7 bg-[#F5F7FA] border border-[#E5E8EB] rounded-[24px] p-6 md:p-10">
          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            <div>
              <label className="block text-sm font-semibold text-[#191F28] mb-3">
                {t.inquiryPrompt}
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {INQUIRY_TYPES.map((type) => {
                  const active = inquiryType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setInquiryType(type)}
                      className={`px-3 py-2.5 text-xs font-semibold rounded-[12px] text-center transition-colors duration-200 cursor-pointer ${
                        active
                          ? 'bg-[#315EFB] text-white'
                          : 'bg-[#FFFFFF] text-[#6B7684] hover:text-[#191F28] border border-[#E5E8EB]'
                      }`}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-semibold text-[#191F28] mb-1.5">
                  {t.nameLabel}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Mercer"
                  className="w-full px-4 py-3 text-sm bg-[#FFFFFF] border border-[#E5E8EB] rounded-[12px] text-[#191F28] focus:outline-none focus:border-[#315EFB]"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-xs font-semibold text-[#191F28] mb-1.5">
                  {t.emailLabel} <span className="text-[#315EFB]">*</span>
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full px-4 py-3 text-sm bg-[#FFFFFF] border border-[#E5E8EB] rounded-[12px] text-[#191F28] focus:outline-none focus:border-[#315EFB]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-company" className="block text-xs font-semibold text-[#191F28] mb-1.5">
                  {inquiryType === 'Job opportunity' ? t.companyLabelJob : t.companyLabelClient}
                </label>
                <input
                  id="contact-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder={inquiryType === 'Job opportunity' ? 'e.g. Toronto Product Team' : 'e.g. Studio Name'}
                  className="w-full px-4 py-3 text-sm bg-[#FFFFFF] border border-[#E5E8EB] rounded-[12px] text-[#191F28] focus:outline-none focus:border-[#315EFB]"
                />
              </div>
              <div>
                <label htmlFor="contact-scope" className="block text-xs font-semibold text-[#191F28] mb-1.5">
                  {inquiryType === 'Job opportunity' ? t.scopeLabelJob : t.scopeLabelClient}
                </label>
                <input
                  id="contact-scope"
                  type="text"
                  value={serviceInterest}
                  onChange={(e) => setServiceInterest(e.target.value)}
                  placeholder={inquiryType === 'Job opportunity' ? 'Product Designer' : 'Product UI, Branding, Logo'}
                  className="w-full px-4 py-3 text-sm bg-[#FFFFFF] border border-[#E5E8EB] rounded-[12px] text-[#191F28] focus:outline-none focus:border-[#315EFB]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-semibold text-[#191F28] mb-1.5">
                {t.messageLabel} <span className="text-[#315EFB]">*</span>
              </label>
              <textarea
                id="contact-message"
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your role details, project goals, timeline, or anything helpful..."
                className="w-full px-4 py-3 text-sm bg-[#FFFFFF] border border-[#E5E8EB] rounded-[12px] text-[#191F28] focus:outline-none focus:border-[#315EFB]"
              />
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="p-3.5 bg-red-50 border border-red-200 rounded-[12px] text-xs font-medium text-red-800"
              >
                {errorMsg}
              </div>
            )}

            {submitSuccess && (
              <div
                role="status"
                className="p-4 bg-[#EDF2FF] border border-[#315EFB]/30 rounded-[12px] text-sm text-[#191F28]"
              >
                <p className="font-semibold text-[#315EFB]">{t.successTitle}</p>
                <p className="mt-1 text-xs text-[#6B7684]">{profile.responseExpectation}</p>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="px-6 py-3.5 text-sm font-semibold text-white bg-[#315EFB] hover:bg-[#101828] disabled:opacity-60 rounded-[12px] transition-colors duration-200 cursor-pointer"
              >
                {submitting ? t.sendingBtn : t.sendBtn}
              </button>
              <button
                type="button"
                onClick={handleCopyInquiryDetails}
                className="inline-flex items-center gap-1.5 px-4 py-3.5 text-xs font-semibold text-[#191F28] bg-[#FFFFFF] hover:bg-[#EDF2FF] border border-[#E5E8EB] rounded-[12px] transition-colors duration-200 cursor-pointer"
              >
                {copiedField === 'details' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#315EFB]" aria-hidden="true" />
                    <span>{t.detailsCopied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.copyDetailsBtn}</span>
                  </>
                )}
              </button>
            </div>

            <p className="text-[13px] text-[#6B7684] pt-3 border-t border-[#E5E8EB]">
              {t.localStatusNote}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

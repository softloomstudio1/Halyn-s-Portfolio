import { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import type { PortfolioProfile } from '../types/portfolio.ts';
import { downloadResumePdf } from '../utils/pdfResume.ts';

interface ResumeModalProps {
  profile: PortfolioProfile;
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ profile, open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#172B4D]/45 backdrop-blur-[2px] p-4 md:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Resume Preview"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl bg-[#FFFFFF] rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar */}
        <div className="px-6 py-4 bg-[#F3F4F6] hairline-b flex items-center justify-between gap-4 no-print">
          <div>
            <p className="text-[11px] font-label text-[#667085]">Curriculum Vitae</p>
            <p className="font-display text-sm font-semibold text-[#171717]">
              {profile.name} — Resume
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => downloadResumePdf(profile)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#315EFB] hover:bg-[#172B4D] rounded-lg transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#171717] bg-white hover:bg-[#F3F4F6] hairline-border rounded-lg transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Print</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#667085] hover:text-[#171717] hover:bg-black/5 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Printable Document Sheet */}
        <div className="p-6 md:p-10 overflow-y-auto space-y-7 text-[#171717]">
          <header className="pb-5 hairline-b flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-[#171717]">
                {profile.name}
              </h2>
              <p className="mt-1 text-sm font-medium text-[#315EFB]">
                {profile.title}
              </p>
            </div>
            <div className="text-xs text-[#667085] sm:text-right space-y-0.5">
              <p>{profile.location}</p>
              <p>{profile.email}</p>
            </div>
          </header>

          <section>
            <h3 className="text-[11px] font-label text-[#667085]">
              Summary
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#667085]">
              {profile.heroDescription}
            </p>
          </section>

          <section>
            <h3 className="text-[11px] font-label text-[#667085]">
              Experience &amp; Product Practice
            </h3>
            <div className="mt-3 space-y-5">
              {profile.resumeExperience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <p className="text-sm font-semibold text-[#171717]">
                      {exp.role} <span className="font-normal text-[#667085]">— {exp.organization}</span>
                    </p>
                    <span className="font-label text-[11px] text-[#667085]">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-[11px] font-label text-[#315EFB] mt-0.5">{exp.type}</p>
                  <ul className="mt-2 space-y-1 text-xs leading-relaxed text-[#667085]">
                    {exp.highlights.map((hl, idx) => (
                      <li key={idx}>• {hl}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 hairline-t">
            <div>
              <h3 className="text-[11px] font-label text-[#667085]">
                Core Disciplines
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#171717]">
                {profile.disciplines.join(' / ')}
              </p>
            </div>
            <div>
              <h3 className="text-[11px] font-label text-[#667085]">
                Tools &amp; Systems
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#667085]">
                {profile.tools.join(', ')}
              </p>
            </div>
          </section>

          <section className="pt-4 hairline-t">
            <h3 className="text-[11px] font-label text-[#667085]">
              Education &amp; Continuous Learning
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#667085]">
              {profile.resumeEducation}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

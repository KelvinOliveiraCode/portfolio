import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, Mail, MessageSquare } from 'lucide-react';
import { LINKS, type PortfolioContent } from '../data/content';
import { CV_EN_B64, CV_PT_B64 } from '../data/cvData';

function downloadCv(b64: string, filename: string) {
  const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
  const url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
  const a = document.createElement('a');
  a.href = url; a.download = filename; a.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
}

interface ContactSectionProps {
  contact: PortfolioContent['contact'];
  id?: string;
}

/**
 * Full contact block shared by Home (/) and About (/sobre/).
 * Kept strictly clean with zero corner dither fields and full WCAG AA contrast.
 */
export function ContactSection({ contact, id }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(LINKS.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id={id} className="scroll-mt-20 relative overflow-hidden bg-[var(--bg)] py-16 sm:py-24">
      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-6 sm:p-10 lg:p-12 shadow-[0_18px_50px_rgba(0,0,0,0.22)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-4">
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--ink)]">
                {contact.title}
              </h2>
              <p className="text-base leading-relaxed text-[var(--ink-secondary)] max-w-lg">
                {contact.subtitle}
              </p>
              <p className="text-xs font-mono text-[var(--ink-muted)] pt-2">
                {contact.availability}
              </p>

              <div className="pt-4 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${LINKS.email}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold bg-[var(--accent)] text-[#F2F0EB] hover:bg-[var(--accent-bright)] transition-colors whitespace-nowrap"
                >
                  <Mail className="w-4 h-4" />
                  {LINKS.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium border border-[var(--border-strong)] text-[var(--ink)] hover:bg-[var(--surface-subtle)] transition-colors whitespace-nowrap"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-[var(--accent-amber)]" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                  {copied ? contact.copiedEmail : contact.copyEmail}
                </button>
              </div>

              {/* Resume / CV PDF downloads with exact relative paths */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={`/portfolio/${LINKS.cvPt}`}
                  download={LINKS.cvPt}
                  onClick={(e) => { e.preventDefault(); downloadCv(CV_PT_B64, LINKS.cvPt); }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium border border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] hover:border-[var(--accent)] transition-colors whitespace-nowrap"
                >
                  <Download className="w-4 h-4 text-[var(--accent-amber)]" />
                  {contact.cvPtLabel}
                </a>
                <a
                  href={`/portfolio/${LINKS.cvEn}`}
                  download={LINKS.cvEn}
                  onClick={(e) => { e.preventDefault(); downloadCv(CV_EN_B64, LINKS.cvEn); }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium border border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] hover:border-[var(--accent)] transition-colors whitespace-nowrap"
                >
                  <Download className="w-4 h-4 text-[var(--accent-amber)]" />
                  {contact.cvEnLabel}
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 divide-y divide-[var(--border)] border-t border-b border-[var(--border-strong)]">
              <a
                href={LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="py-4 flex items-center justify-between gap-4 hover:text-[var(--accent-amber)] transition-colors"
              >
                <div>
                  <p className="text-xs text-[var(--ink-muted)]">{contact.whatsappLabel}</p>
                  <p className="font-mono text-sm sm:text-base text-[var(--ink)] tabular-nums">
                    {LINKS.whatsappDisplay}
                  </p>
                </div>
                <MessageSquare className="w-4 h-4 shrink-0" />
              </a>
              <a
                href={LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="py-4 flex items-center justify-between gap-4 hover:text-[var(--accent-amber)] transition-colors"
              >
                <div>
                  <p className="text-xs text-[var(--ink-muted)]">{contact.githubLabel}</p>
                  <p className="font-mono text-sm sm:text-base text-[var(--ink)]">
                    github.com/KelvinOliveiraCode
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>
              <a
                href={LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="py-4 flex items-center justify-between gap-4 hover:text-[var(--accent-amber)] transition-colors"
              >
                <div>
                  <p className="text-xs text-[var(--ink-muted)]">{contact.linkedinLabel}</p>
                  <p className="font-mono text-sm sm:text-base text-[var(--ink)]">
                    linkedin.com/in/kelvin-oliveira-code
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>
              <a
                href={LINKS.x}
                target="_blank"
                rel="noopener noreferrer"
                className="py-4 flex items-center justify-between gap-4 hover:text-[var(--accent-amber)] transition-colors"
              >
                <div>
                  <p className="text-xs text-[var(--ink-muted)]">{contact.xLabel}</p>
                  <p className="font-mono text-sm sm:text-base text-[var(--ink)]">@KelvinOlidev</p>
                </div>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

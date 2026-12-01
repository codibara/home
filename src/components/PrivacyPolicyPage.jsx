import { ArrowLeft } from 'lucide-react';
import { CodibaraLogo } from './CodibaraLogo';
import { CONTACT_EMAIL } from '../data/siteData';

export function PrivacyPolicyPage() {
  return (
    <div
      className="min-h-screen bg-[#FAF8EE] text-[#1F242A]"
      style={{ fontFamily: '"Plus Jakarta Sans", "Noto Sans", sans-serif' }}
    >
      <header className="sticky top-0 z-40 border-b border-[#3E4C59] bg-[#FAF8EE]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-5 sm:px-8">
          <a
            href="#/"
            className="inline-flex items-center gap-2.5 text-sm font-bold text-[#CE5B16]"
          >
            <CodibaraLogo className="h-8 w-8" />
            <span className="font-display tracking-widest uppercase">CODIBARA®</span>
          </a>
          <span className="font-display text-xs font-bold tracking-widest text-[#3E4C59] uppercase">
            Privacy Policy
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
        <a
          href="#/"
          className="inline-flex items-center gap-1.5 font-display text-xs font-bold text-[#CE5B16] uppercase hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Home
        </a>

        <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-[#1F242A] sm:text-5xl">
          PRIVACY POLICY
        </h1>
        <p className="mt-2 font-display text-xs text-[#5C6570] uppercase">
          Effective Date: January 1, 2025 · Codibara
        </p>

        <div className="mt-10 space-y-8 border border-[#3E4C59] bg-white p-6 text-sm leading-relaxed text-[#3E4C59] sm:p-10 sm:text-base">
          <p>
            At <strong>Codibara</strong>, your privacy is our priority. This Privacy Policy
            explains how we handle information across Codibara&apos;s iOS/Android apps and web
            services.
          </p>

          <section>
            <h2 className="font-display text-base font-bold text-[#1F242A] uppercase">
              01 / No Collection of Personal Data
            </h2>
            <p className="mt-2">
              Codibara is committed to protecting your privacy. Our standalone apps are designed so
              that we do not collect, store, or transmit personally identifiable information without
              your explicit consent.
            </p>
          </section>

          <section>
            <h2 className="font-display text-base font-bold text-[#1F242A] uppercase">
              02 / Data Storage and Security
            </h2>
            <p className="mt-2">
              All user records and app preferences remain locally on your device unless a specific
              product explicitly states otherwise. Your data stays under your control.
            </p>
          </section>

          <section>
            <h2 className="font-display text-base font-bold text-[#1F242A] uppercase">
              03 / No Third-Party Sharing
            </h2>
            <p className="mt-2">
              We do not sell, rent, or share your personal information with third-party advertisers
              or data brokers.
            </p>
          </section>

          <section>
            <h2 className="font-display text-base font-bold text-[#1F242A] uppercase">
              04 / Transparency and Control
            </h2>
            <p className="mt-2">
              If you have any questions about this policy or how a specific Codibara product
              handles data, please reach out to us directly at{' '}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-semibold text-[#CE5B16] underline underline-offset-4 hover:text-[#3E4C59]"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="font-display text-base font-bold text-[#1F242A] uppercase">
              05 / Continuous Compliance
            </h2>
            <p className="mt-2">
              We review our privacy practices regularly to stay aligned with Apple App Store,
              Google Play, and applicable privacy regulations.
            </p>
          </section>

          <p className="border-t border-[#E6E9EC] pt-6 text-sm text-[#5C6570]">
            By using Codibara&apos;s apps and services, you agree to this Privacy Policy.
          </p>
        </div>
      </main>
    </div>
  );
}

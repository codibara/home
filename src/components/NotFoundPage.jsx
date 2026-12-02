import { ArrowLeft } from 'lucide-react';
import { CodibaraLogo } from './CodibaraLogo';

export function NotFoundPage() {
  return (
    <div
      className="flex min-h-screen flex-col items-center justify-center bg-[#FAF8EE] px-6 text-center"
      style={{ fontFamily: '"Plus Jakarta Sans", "Noto Sans", sans-serif' }}
    >
      <div className="w-full max-w-md border border-[#3E4C59] bg-white p-10">
        <CodibaraLogo className="mx-auto h-16 w-16" />
        <p className="mt-6 font-display text-6xl font-bold text-[#CE5B16]">404</p>
        <h1 className="mt-3 text-xl font-extrabold text-[#1F242A]">
          Looks like this capybara wandered off.
        </h1>
        <p className="mt-2 text-sm text-[#5C6570]">
          The page you&apos;re looking for doesn&apos;t exist or may have moved.
        </p>
        <a
          href="#/"
          className="mt-8 inline-flex items-center gap-2 bg-[#3E4C59] px-6 py-3 font-display text-xs font-bold tracking-wider text-[#F4F0D7] uppercase transition hover:bg-[#CE5B16] hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </a>
      </div>
    </div>
  );
}

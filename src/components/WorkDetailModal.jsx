import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, Trophy, X } from 'lucide-react';
import { WorkThumbnail } from './WorkThumbnail';

export function WorkDetailModal({ work, onClose }) {
  useEffect(() => {
    if (!work) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [work, onClose]);

  if (!work) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-work-title"
    >
      {/* Dedicated backdrop layer isolated from the scrollable modal card */}
      <div
        className="fixed inset-0 bg-[#1F242A]/65 backdrop-blur-xs"
        style={{ backgroundColor: 'rgba(31, 36, 42, 0.65)' }}
        aria-hidden="true"
        onClick={onClose}
      />

      {/* Isolated opaque modal panel */}
      <div
        className="relative z-10 isolate max-h-[90vh] w-full max-w-2xl overflow-y-auto border-2 border-[#3E4C59] bg-[#FFFFFF] shadow-2xl"
        style={{ backgroundColor: '#FFFFFF' }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-3 right-3 z-20 flex h-9 w-9 items-center justify-center border border-[#3E4C59] bg-white text-[#1F242A] transition hover:bg-[#CE5B16] hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="h-56 w-full overflow-hidden border-b border-[#3E4C59] sm:h-64">
          <WorkThumbnail workId={work.id} />
        </div>

        <div className="bg-[#FFFFFF] p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="border border-[#DFD7B6] bg-[#F4F0D7] px-2.5 py-1 font-display text-[11px] font-bold text-[#3E4C59] uppercase">
              {work.categoryBadge}
            </span>
            <span className="border border-[#E6E9EC] bg-[#FAF8EE] px-2.5 py-1 font-display text-[11px] font-semibold text-[#5C6570] uppercase">
              {work.marketTag}
            </span>
            {work.awardBadge && (
              <a
                href={work.awardBadge.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 border border-[#CE5B16]/30 bg-[#FDF3E3] px-2.5 py-1 font-display text-[11px] font-bold text-[#CE5B16] transition hover:bg-[#FCE6C4]"
              >
                <Trophy className="h-3 w-3" />
                {work.awardBadge.label}
              </a>
            )}
          </div>

          <h3 id="modal-work-title" className="mt-4 text-3xl font-extrabold text-[#1F242A]">
            {work.title}
          </h3>
          <p className="mt-1 text-sm font-medium text-[#5C6570] sm:text-base">{work.subtitle}</p>

          <p className="mt-5 text-sm leading-relaxed text-[#3E4C59] sm:text-base">
            {work.overview}
          </p>

          <div className="mt-6 border-t border-[#E6E9EC] pt-5">
            <h4 className="font-display text-xs font-bold tracking-widest text-[#CE5B16] uppercase">
              Key Highlights
            </h4>
            <ul className="mt-3 space-y-2.5">
              {work.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#1F242A]">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#CE5B16]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-[#3E4C59] pt-5">
            <button
              type="button"
              onClick={onClose}
              className="border border-[#3E4C59] px-5 py-2 font-display text-xs font-bold text-[#3E4C59] uppercase transition hover:bg-[#FAF8EE]"
            >
              Close
            </button>
            {work.liveUrl && (
              <a
                href={work.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-[#CE5B16] px-5 py-2 font-display text-xs font-bold text-white uppercase transition hover:bg-[#3E4C59]"
              >
                Launch Project
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

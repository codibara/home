export function WorkThumbnail({ workId }) {
  if (workId === 'thul-club') {
    return (
      <div className="flex h-full min-h-[240px] w-full items-center justify-center overflow-hidden bg-[#EEF3FA] p-4 select-none">
        <img
          src="/assets/thumbnail-thul.png"
          alt="thul.club platform interface preview"
          loading="lazy"
          className="h-full max-h-56 w-full object-contain"
        />
      </div>
    );
  }

  if (workId === 'cavy') {
    return (
      <div className="flex h-full min-h-[240px] w-full items-center justify-center overflow-hidden bg-[#F5F1FC] p-4 select-none">
        <img
          src="/assets/thumbnail-cavy.png"
          alt="CAVY mobile app interface preview"
          loading="lazy"
          className="h-full max-h-56 w-full object-contain"
        />
      </div>
    );
  }

  if (workId === 'bori') {
    return (
      <div className="flex h-full min-h-[240px] w-full items-center justify-center overflow-hidden bg-[#FDF6EC] p-4 select-none">
        <img
          src="/assets/thumbnail-bori.png"
          alt="bori web app interface preview"
          loading="lazy"
          className="h-full max-h-56 w-full object-contain"
        />
      </div>
    );
  }

  if (workId === 'blanket-and-acorn') {
    return (
      <div className="relative flex h-full min-h-[240px] w-full flex-col justify-between overflow-hidden bg-[#F7EFE2] p-6 sm:p-7 select-none">
        <div className="flex items-center justify-between">
          <span className="font-display text-sm font-bold text-[#8B5A2B]">Blanket &amp; Acorn</span>
          <span className="rounded-full bg-white px-2.5 py-0.5 font-display text-[10px] font-semibold text-[#8B5A2B] shadow-2xs">
            담요와 도토리
          </span>
        </div>

        <div className="my-4 flex items-center justify-center gap-4">
          <div className="flex h-24 w-24 flex-col items-center justify-center rounded-2xl border border-[#E5D3B8] bg-white shadow-xs">
            <span className="text-3xl" role="img" aria-label="Acorn">
              🌰
            </span>
            <span className="mt-1 font-display text-[10px] font-semibold text-[#8B5A2B]">
              12 Acorns
            </span>
          </div>
          <div className="flex-1 rounded-2xl border border-[#E5D3B8] bg-white/95 p-3.5 shadow-xs">
            <p className="font-display text-[10px] font-bold text-[#CE5B16] uppercase">
              Cozy Note
            </p>
            <p className="mt-1 text-xs font-semibold text-[#1F242A]">
              Warm tea &amp; a soft blanket
            </p>
            <p className="mt-1 text-[11px] text-[#5C6570]">
              Small daily comforts collected calmly.
            </p>
          </div>
        </div>

        <p className="font-display text-[11px] text-[#8B5A2B]/80">iOS App Store · Live</p>
      </div>
    );
  }

  if (workId === 'scoop') {
    return (
      <div className="relative flex h-full min-h-[240px] w-full flex-col justify-between overflow-hidden bg-[#F4F0D7] p-6 sm:p-7 select-none">
        <div className="flex items-center justify-between">
          <span className="font-display text-sm font-bold text-[#CE5B16]">Scoop</span>
          <span className="rounded-full bg-[#1F242A] px-2.5 py-0.5 font-display text-[10px] font-semibold text-white">
            iOS App Store
          </span>
        </div>

        <div className="my-3 flex items-center justify-center">
          <div className="w-full max-w-[260px] border border-[#3E4C59] bg-white p-4 shadow-[4px_4px_0_rgba(62,76,89,0.18)]">
            <div className="flex items-center justify-between border-b border-dashed border-[#C5C8CC] pb-2">
              <span className="font-display text-[10px] font-bold text-[#1F242A] uppercase">
                CAFE RECEIPT #042
              </span>
              <span className="text-sm" role="img" aria-label="Receipt illustration">
                ☕🥐
              </span>
            </div>
            <div className="mt-2.5 space-y-1.5 font-display text-[11px] text-[#3E4C59]">
              <div className="flex justify-between">
                <span>Oat Latte</span>
                <span>$5.50</span>
              </div>
              <div className="flex justify-between">
                <span>Butter Croissant</span>
                <span>$4.25</span>
              </div>
            </div>
            <div className="mt-2.5 flex items-center justify-between border-t border-dashed border-[#C5C8CC] pt-2 font-display text-xs font-bold text-[#CE5B16]">
              <span>TOTAL</span>
              <span>$9.75</span>
            </div>
          </div>
        </div>

        <p className="font-display text-[11px] text-[#5C6570]">Receipt Illustrator · Live on iOS</p>
      </div>
    );
  }

  // grow-a-startup (스타트업 키우기)
  return (
    <div className="relative flex h-full min-h-[240px] w-full flex-col justify-between overflow-hidden bg-[#1F242A] p-6 text-white sm:p-7 select-none">
      <div className="flex items-center justify-between">
        <span className="font-display text-sm font-bold text-[#F4F0D7]">Grow a Startup</span>
        <span className="rounded-full bg-[#CE5B16] px-2.5 py-0.5 font-display text-[10px] font-bold text-white">
          스타트업 키우기
        </span>
      </div>

      <div className="my-4 grid grid-cols-3 gap-2.5">
        <div className="rounded-xl border border-white/10 bg-white/5 p-3">
          <p className="font-display text-[10px] text-[#F4F0D7]/65 uppercase">Runway</p>
          <p className="mt-1 font-display text-base font-bold text-[#F4F0D7]">14 mo</p>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/5 p-3">
          <p className="font-display text-[10px] text-[#F4F0D7]/65 uppercase">Users</p>
          <p className="mt-1 font-display text-base font-bold text-[#CE5B16]">12.4K</p>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/5 p-3">
          <p className="font-display text-[10px] text-[#F4F0D7]/65 uppercase">Stage</p>
          <p className="mt-1 font-display text-base font-bold text-emerald-400">Seed</p>
        </div>
      </div>

      <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-[11px] text-[#F4F0D7]/85">
        <span>Next Decision: Pivot or Ship v2.0?</span>
        <span className="font-display font-bold text-[#CE5B16]">PLAY →</span>
      </div>
    </div>
  );
}

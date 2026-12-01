const THUMBNAILS = {
  'thul-club': {
    src: '/assets/thumbnail-thul.png',
    alt: 'thul.club knowledge matching platform screenshot',
    bg: 'bg-[#EEF3FA]',
  },
  cavy: {
    src: '/assets/thumbnail-cavy.png',
    alt: 'CAVY personal memory vault mobile app screenshot',
    bg: 'bg-[#F5F1FC]',
  },
  bori: {
    src: '/assets/thumbnail-bori.png',
    alt: 'bori Instagram retail discovery web app screenshot',
    bg: 'bg-[#FDF6EC]',
  },
  'blanket-and-acorn': {
    src: '/images/thumbnail-blanket.png',
    alt: 'Blanket & Acorn cozy pixel online reading room App Store screenshot',
    bg: 'bg-[#1D1D1F]',
  },
  'grow-a-startup': {
    src: '/images/thumbnail-startup-grow.png',
    alt: 'Grow a Startup 3D voxel office simulation game screenshot',
    bg: 'bg-[#F4F1E8]',
  },
  scoop: {
    src: '/images/thumbnail-scoop.png',
    alt: 'Scoop - Receipt Illustrator iOS app App Store screenshot',
    bg: 'bg-[#1D1D1F]',
  },
};

export function WorkThumbnail({ workId }) {
  const item = THUMBNAILS[workId] || THUMBNAILS['thul-club'];

  return (
    <div
      className={`flex h-full min-h-[240px] w-full items-center justify-center overflow-hidden ${item.bg} p-2 select-none`}
    >
      <img
        src={item.src}
        alt={item.alt}
        loading="lazy"
        className="h-full max-h-60 w-full object-contain"
      />
    </div>
  );
}

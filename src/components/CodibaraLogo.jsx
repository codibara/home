export function CodibaraLogo({ className = 'w-10 h-10', color = null }) {
  // Reuse the official logo directly from public/assets/Codibara-Logo.png
  if (!color || color.toLowerCase() === '#ce5b16') {
    return (
      <img
        src="/assets/Codibara-Logo.png"
        alt="Codibara logo"
        className={`${className} object-contain select-none`}
      />
    );
  }

  return (
    <span
      role="img"
      aria-label="Codibara logo"
      className={`${className} inline-block shrink-0 select-none`}
      style={{
        backgroundColor: color,
        WebkitMaskImage: "url('/assets/Codibara-Logo.png')",
        maskImage: "url('/assets/Codibara-Logo.png')",
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        WebkitMaskPosition: 'center',
        maskPosition: 'center',
        WebkitMaskSize: 'contain',
        maskSize: 'contain',
      }}
    />
  );
}

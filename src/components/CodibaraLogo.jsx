export function CodibaraLogo({ className = 'w-10 h-10', color = null }) {
  // Use the original official orange PNG directly when no alternate tint color is requested
  if (!color || color.toLowerCase() === '#ce5b16') {
    return (
      <img
        src="/images/codibara-logo.png"
        alt="Codibara logo"
        className={`${className} object-contain select-none`}
      />
    );
  }

  // Tint the exact official PNG silhouette cleanly for dark footers and alternate brand concepts
  return (
    <span
      role="img"
      aria-label="Codibara logo"
      className={`${className} inline-block shrink-0 select-none`}
      style={{
        backgroundColor: color,
        WebkitMaskImage: "url('/images/codibara-logo.png')",
        maskImage: "url('/images/codibara-logo.png')",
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

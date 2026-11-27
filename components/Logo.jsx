// Logo — Instagram profilindəki yazı loqosunun təmiz, vektor variantı:
// ağ "sm(a)rt" + magenta üçbucaqlı "a" + magenta qutuda "system".
//
// ⚠️ XƏLİL: dizaynerdən orijinal fayl (SVG və ya şəffaf fonlu PNG) alanda
// onu public/logo.svg kimi yaddaşa at və bu komponenti belə sadələşdir:
//
//   export default function Logo({ light }) {
//     return <img src={light ? '/logo-light.svg' : '/logo.svg'} alt="Smart System" className="h-9 w-auto" />;
//   }

export default function Logo({ className = '', light = false }) {
  const textColor = light ? '#ffffff' : '#121318';

  return (
    <span className={`inline-flex items-center ${className}`} aria-label="Smart System">
      <svg
        viewBox="0 0 184 52"
        className="h-9 w-auto"
        role="img"
        aria-hidden="true"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* sm */}
        <text
          x="0"
          y="27"
          fill={textColor}
          fontFamily="var(--font-sans), system-ui, sans-serif"
          fontSize="27"
          fontWeight="500"
          letterSpacing="-0.5"
        >
          sm
        </text>

        {/* üçbucaqlı "a" — logonun əsas vurğu elementi */}
        <path d="M46.5 27.5 L54 9.5 L61.5 27.5 Z" fill="#e01f87" />
        <path d="M51 23.5 h6" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />

        {/* rt */}
        <text
          x="63"
          y="27"
          fill={textColor}
          fontFamily="var(--font-sans), system-ui, sans-serif"
          fontSize="27"
          fontWeight="500"
          letterSpacing="-0.5"
        >
          rt
        </text>

        {/* magenta qutuda "system" */}
        <rect x="46" y="32" width="84" height="17" rx="3" fill="#e01f87" />
        <text
          x="53"
          y="44.5"
          fill="#ffffff"
          fontFamily="var(--font-sans), system-ui, sans-serif"
          fontSize="12"
          fontWeight="600"
          letterSpacing="3.2"
        >
          system
        </text>
      </svg>
    </span>
  );
}

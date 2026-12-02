import { useId } from 'react';

export function LogoMark({ size = 42, className = '' }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`wryx-${id}`} x1="9" y1="5" x2="57" y2="62" gradientUnits="userSpaceOnUse">
          <stop stopColor="#C5C1FF" />
          <stop offset="0.48" stopColor="#9685F5" />
          <stop offset="1" stopColor="#F2A6D8" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="19" fill="#14111F" />
      <path
        d="M14.5 19.5 23.7 45h5.4l4.5-14.1L38.1 45h5.3l4.9-25.5h-6l-2.1 13.1-3.8-13.1h-5.1l-3.9 13.1-2.2-13.1h-6.2l-2 13.1-1.5-13.1Z"
        fill={`url(#wryx-${id})`}
      />
      <ellipse
        cx="32"
        cy="32"
        rx="27"
        ry="11.5"
        stroke={`url(#wryx-${id})`}
        strokeWidth="2"
        transform="rotate(-35 32 32)"
        opacity="0.9"
      />
      <circle cx="54.5" cy="18" r="3.5" fill="#F5B9E2" />
    </svg>
  );
}

export default function Logo({ size = 40, wordSize = 23, light = false, onClick }) {
  return (
    <button className={`brand ${light ? 'brand--light' : ''}`} onClick={onClick} aria-label="WryxHub home">
      <LogoMark size={size} />
      <span className="brand__word" style={{ fontSize: wordSize }}>
        Wryx<span>Hub</span>
      </span>
    </button>
  );
}
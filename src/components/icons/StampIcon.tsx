import type { SVGProps } from 'react';

export function StampIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="2"/>
      <path d="M3 12L21 12" stroke="currentColor" strokeWidth="2" strokeDasharray="2 2"/>
      <text x="12" y="14" textAnchor="middle" fontSize="6" fill="currentColor" transform="rotate(-15 12 12)" fontFamily="monospace" fontWeight="bold">REJETÉ</text>
    </svg>
  );
}

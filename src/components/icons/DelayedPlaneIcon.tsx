import type { SVGProps } from "react";

export function DelayedPlaneIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 100 40"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      <style>{`
        .delay-text {
          font-family: ui-monospace, monospace;
          font-size: 10px;
          fill: hsl(var(--destructive));
          animation: blink 1.5s infinite;
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .delay-text { animation: none; }
        }
      `}</style>
      <path
        d="M95,20 L75,10 C70,8, 65,8, 60,10 L30,20 L10,15 L5,22 L25,25 L20,35 L25,38 L35,28 L60,30 C65,32, 70,32, 75,30 L95,20z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1"
      />
      <text x="35" y="18" className="delay-text">DELAY</text>
    </svg>
  );
}

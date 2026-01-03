import type { SVGProps } from 'react';

export function SwiftCarryLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M14 9.5L22 5" />
      <path d="M14 20v-5.5l8-4.5" />
      <path d="M2 17h12v-5H2v5z" />
      <path d="M9 17v-5" />
      <path d="M5 17v-5" />
      <path d="M2 12V7h12v5" />
      <path d="m22 5-8.5 4.5" />
      <path d="m13.5 9.5-8-4.5" />
    </svg>
  );
}

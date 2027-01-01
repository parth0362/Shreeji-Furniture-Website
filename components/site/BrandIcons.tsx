import type { SVGProps } from "react";

export function InstagramIcon({ className = "h-4 w-4", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.25" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FacebookIcon({ className = "h-4 w-4", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M13.6 21v-8.1h2.72l.41-3.16H13.6V7.72c0-.91.26-1.54 1.57-1.54h1.68V3.35A22.7 22.7 0 0 0 14.4 3.2c-2.42 0-4.08 1.48-4.08 4.2v2.34H7.58v3.16h2.74V21h3.28Z" />
    </svg>
  );
}

export function WhatsAppIcon({ className = "h-4 w-4", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M12.04 2a9.94 9.94 0 0 0-8.57 14.95L2 22l5.2-1.36A9.94 9.94 0 1 0 12.04 2Zm0 18.2a8.26 8.26 0 0 1-4.21-1.15l-.3-.18-3.09.81.82-3.01-.2-.31a8.26 8.26 0 1 1 6.98 3.84Zm4.53-6.18c-.25-.12-1.47-.72-1.7-.8-.23-.09-.39-.13-.56.12-.16.25-.64.8-.78.97-.15.17-.29.19-.54.06a6.77 6.77 0 0 1-1.99-1.23 7.45 7.45 0 0 1-1.38-1.71c-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.56-1.35-.77-1.84-.2-.48-.41-.42-.56-.42h-.48c-.16 0-.43.06-.66.31-.23.25-.86.85-.86 2.06s.88 2.39 1.01 2.55c.12.17 1.74 2.66 4.22 3.73.59.25 1.05.41 1.4.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.08.15-1.18-.06-.11-.23-.17-.48-.29Z" />
    </svg>
  );
}

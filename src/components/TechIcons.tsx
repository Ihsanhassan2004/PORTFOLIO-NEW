import type { SVGProps } from 'react';

interface IconProps extends SVGProps<SVGSVGElement> {
  name: string;
}

export function GithubIcon({ className = 'w-4 h-4', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export function LinkedinIcon({ className = 'w-4 h-4', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function TechBadgeIcon({ name, className = 'w-5 h-5', ...props }: IconProps) {
  const key = name.toLowerCase();

  if (key === 'python') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
        <path
          d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8v1.9h4v.6H6.4S3 5.9 3 10c0 4.1 2.9 4 2.9 4h1.7v-2s-.1-2.9 2.9-2.9h4.9s2.7 0 2.7-2.6V4.4S18.5 2 11.9 2zm-2 1.5a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8z"
          fill="#3776AB"
        />
        <path
          d="M12.1 22c4.1 0 3.8-1.8 3.8-1.8v-1.9h-4v-.6h5.7s3.4.4 3.4-3.7c0-4.1-2.9-4-2.9-4h-1.7v2s.1 2.9-2.9 2.9H8.6s-2.7 0-2.7 2.6v2.1S5.5 22 12.1 22zm2-1.5a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8z"
          fill="#FFD43B"
        />
      </svg>
    );
  }

  if (key === 'react' || key === 'react.js') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
        <circle cx="12" cy="12" r="2.2" fill="#36BFFA" />
        <ellipse cx="12" cy="12" rx="10" ry="3.9" stroke="#36BFFA" strokeWidth="1.4" />
        <ellipse
          cx="12"
          cy="12"
          rx="10"
          ry="3.9"
          transform="rotate(60 12 12)"
          stroke="#36BFFA"
          strokeWidth="1.4"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="10"
          ry="3.9"
          transform="rotate(120 12 12)"
          stroke="#36BFFA"
          strokeWidth="1.4"
        />
      </svg>
    );
  }

  if (key === 'javascript') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
        <rect x="2" y="2" width="20" height="20" rx="4" fill="#F7DF1E" />
        <path
          d="M10.4 16.7c0 1.4-.8 2.1-2 2.1-.9 0-1.5-.4-1.9-1.1l1.2-.7c.2.4.4.6.8.6.4 0 .7-.2.7-.9v-4.9h1.3v4.9zm2.2.3c.4.7 1 .9 1.7.9.7 0 1.1-.3 1.1-.7 0-.5-.4-.7-1.2-1l-.4-.2c-1.2-.5-1.9-1.1-1.9-2.3 0-1.1.9-2 2.2-2 1 0 1.7.3 2.2 1.2l-1.2.7c-.2-.4-.5-.6-.9-.6-.4 0-.7.3-.7.6 0 .4.3.6 1 .9l.4.2c1.4.6 2.1 1.1 2.1 2.4 0 1.3-1.1 2.1-2.5 2.1-1.4 0-2.3-.7-2.7-1.5l1.2-.7z"
          fill="#090B10"
        />
      </svg>
    );
  }

  if (key === 'typescript') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
        <rect x="2" y="2" width="20" height="20" rx="4" fill="#3178C6" />
        <path
          d="M7 12h4.6v1.3H10v5.5H8.5v-5.5H7V12zm5.9 5.3c.4.6 1 .9 1.8.9.7 0 1.1-.3 1.1-.7 0-.5-.4-.7-1.2-1l-.5-.2c-1.2-.5-1.9-1.1-1.9-2.3 0-1.1.9-1.9 2.2-1.9.9 0 1.6.3 2.1 1l-1.1.8c-.3-.4-.6-.6-1-.6s-.7.2-.7.6c0 .4.3.6 1 .9l.5.2c1.3.5 2.1 1.1 2.1 2.4 0 1.3-1.1 2.1-2.6 2.1-1.4 0-2.3-.6-2.8-1.4l1-.8z"
          fill="#fff"
        />
      </svg>
    );
  }

  if (key === 'flask') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
        <path
          d="M9 3h6M10 3v5.2L5.2 17a2.5 2.5 0 0 0 2.2 3.7h9.2a2.5 2.5 0 0 0 2.2-3.7L14 8.2V3"
          stroke="#F5F5F5"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7.5 14.5h9l1.3 2.3a1 1 0 0 1-.9 1.5H7.1a1 1 0 0 1-.9-1.5l1.3-2.3z"
          fill="#36BFFA"
          fillOpacity="0.35"
        />
      </svg>
    );
  }

  if (key === 'sql' || key === 'mysql' || key === 'sqlite' || key === 'dbms' || key === 'database design') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
        <ellipse cx="12" cy="6" rx="7.5" ry="3" stroke="#36BFFA" strokeWidth="1.7" />
        <path
          d="M4.5 6v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6"
          stroke="#7C5CFC"
          strokeWidth="1.7"
        />
        <path
          d="M4.5 12v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-6"
          stroke="#36BFFA"
          strokeWidth="1.7"
        />
      </svg>
    );
  }

  if (key === 'angular') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
        <path d="M12 2.5L3.5 5.6l1.3 11L12 21.5l7.2-4.9 1.3-11L12 2.5z" fill="#DD0031" />
        <path d="M12 2.5v19l7.2-4.9 1.3-11L12 2.5z" fill="#C3002F" />
        <path d="M12 6.2L7.7 16h1.6l.9-2.2h3.6l.9 2.2h1.6L12 6.2zm1.2 6h-2.4L12 9.1l1.2 3.1z" fill="#fff" />
      </svg>
    );
  }

  if (key === 'tailwind css') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
        <path
          d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.4 10.86 14.54 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.6 7.14 14.46 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.4 16.86 9.54 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.6 13.14 9.46 12 7 12z"
          fill="#38BDF8"
        />
      </svg>
    );
  }

  if (key === 'git' || key === 'github') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
        <circle cx="7" cy="6" r="2.2" stroke="#F05032" strokeWidth="1.8" />
        <circle cx="7" cy="18" r="2.2" stroke="#F05032" strokeWidth="1.8" />
        <circle cx="17" cy="9" r="2.2" stroke="#7C5CFC" strokeWidth="1.8" />
        <path d="M7 8.2v7.6M7 8.2c0 3 10 1 10-1.4" stroke="#A1A1AA" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  if (key === 'html5' || key === 'css3') {
    const color = key === 'html5' ? '#E34F26' : '#264DE4';
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
        <path d="M4 3l1.5 16.2L12 21l6.5-1.8L20 3H4z" fill={color} fillOpacity="0.9" />
        <path d="M8 8h8l-.3 2.5H10.5l.2 2h4.8l-.4 4.2L12 17.6l-3.1-.9-.2-2h2l.1 1 1.2.3 1.2-.3.2-1.8H8.6L8 8z" fill="#fff" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="#7C5CFC" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="3" fill="#36BFFA" />
    </svg>
  );
}

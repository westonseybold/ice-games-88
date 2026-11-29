const paths = {
  snowflake: (
    <g strokeLinecap="round">
      <path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7" />
      <path d="M9 3.5l3 2.5 3-2.5M9 20.5l3-2.5 3 2.5" />
    </g>
  ),
  plan: (
    <g strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="7" />
      <path d="M12 5v14M3 12h3M18 12h3" />
      <circle cx="12" cy="12" r="2.5" />
    </g>
  ),
  ice: (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 15c3 0 3-2 6-2s3 2 6 2 3-2 4-2" />
      <path d="M4 19c3 0 3-2 6-2s3 2 6 2 3-2 4-2" />
      <path d="M12 3v7M9 5l3 2 3-2" />
    </g>
  ),
  calendar: (
    <g strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4M8 15l2.5 2.5L16 13" />
    </g>
  ),
  mail: (
    <g strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </g>
  ),
  phone: (
    <path
      strokeLinejoin="round"
      d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"
    />
  ),
  pin: (
    <g strokeLinejoin="round">
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </g>
  ),
  menu: <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />,
  close: <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />,
};

export default function Icon({ name, size = 24, className }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

// Clean inline SVG icons — no emoji, no icon library dependency.
const i = (path, opts = {}) => {
  const { viewBox = '0 0 24 24', fill = 'none', strokeWidth = 1.75 } = opts;
  return ({ className = 'w-5 h-5', stroke = 'currentColor' }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={viewBox}
      fill={fill}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {path}
    </svg>
  );
};

export const IconHome        = i(<><path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></>);
export const IconMap         = i(<><path d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"/></>);
export const IconChart       = i(<><path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></>);
export const IconBox         = i(<><path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></>);
export const IconFire        = i(<><path d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z"/><path d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z"/></>);
export const IconLeaf        = i(<><path d="M5 3s2 0 7 3c5-3 7-3 7-3v14s-2 0-7 3c-5-3-7-3-7-3V3z"/><path d="M12 6v11"/></>);
export const IconUsers       = i(<><path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></>);
export const IconCheck       = i(<><path d="M5 13l4 4L19 7"/></>);
export const IconClock       = i(<><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></>);
export const IconZap         = i(<><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></>);
export const IconTarget      = i(<><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></>);
export const IconArrowRight  = i(<><path d="M5 12h14M12 5l7 7-7 7"/></>);
export const IconPhone       = i(<><path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></>);
export const IconPin         = i(<><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></>);
export const IconFilter      = i(<><path d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"/></>);
export const IconX           = i(<><path d="M6 18L18 6M6 6l12 12"/></>);
export const IconPlus        = i(<><path d="M12 4v16m8-8H4"/></>);
export const IconStar        = i(<><path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/></>);
export const IconTrendUp     = i(<><path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></>);
export const IconChevronDown = i(<><path d="M6 9l6 6 6-6"/></>);
export const IconLogout      = i(<><path d="M17 16l4-4m0 0l-4-4m4 4H7M13 16v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/></>);
export const IconHeart       = i(<><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 10-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 000-7.78z"/></>);

// Category icons — specific to each food type
export const CATEGORY_ICON_MAP = {
  'Prepared Meals': IconFire,
  'Produce':        IconLeaf,
  'Bakery':         IconBox,
  'Dairy':          IconBox,
  'Canned Goods':   IconBox,
  'Other':          IconBox,
};

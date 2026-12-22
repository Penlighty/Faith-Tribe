import React from 'react';

export interface CustomSignIconProps {
  size?: number;
  strokeWidth?: number;
  className?: string;
}

const BaseSvg: React.FC<CustomSignIconProps & { children: React.ReactNode }> = ({
  size = 24,
  strokeWidth = 2.2,
  className = '',
  children,
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {children}
  </svg>
);

export const LionIcon: React.FC<CustomSignIconProps> = (props) => (
  <BaseSvg {...props}>
    {/* Rounded mane */}
    <path d="M12 3a6.5 6.5 0 0 0-5.4 2.9 3.5 3.5 0 0 0-.8 5.2 4 4 0 0 0 1.4 5.7A5.5 5.5 0 0 0 12 20a5.5 5.5 0 0 0 4.8-3.2 4 4 0 0 0 1.4-5.7 3.5 3.5 0 0 0-.8-5.2A6.5 6.5 0 0 0 12 3Z" />
    {/* Ears */}
    <path d="M7.5 7.5 6 5" />
    <path d="M16.5 7.5 18 5" />
    {/* Inner face */}
    <circle cx="12" cy="12" r="4.2" />
    {/* Eyes & nose */}
    <path d="M10.4 11h.01" />
    <path d="M13.6 11h.01" />
    <path d="M11.1 13.2h1.8l-.9 1z" />
  </BaseSvg>
);

export const SheepIcon: React.FC<CustomSignIconProps> = (props) => (
  <BaseSvg {...props}>
    {/* Fluffy wool body */}
    <path d="M5.5 14.5a3 3 0 0 1-.2-5.4 3.5 3.5 0 0 1 5.2-2.6 3.5 3.5 0 0 1 5.6 1.2 3 3 0 0 1 1.6 5.4" />
    {/* Head & ear */}
    <circle cx="17.5" cy="11.5" r="2.6" />
    <path d="M15.2 10.6c-.8-.1-1.3-.8-1-1.4" />
    <path d="M18.3 11.2h.01" />
    {/* Belly & legs */}
    <path d="M5.5 14.5h9.5" />
    <path d="M7.5 14.5V19" />
    <path d="M10 14.5V19" />
    <path d="M13.5 14.5V19" />
  </BaseSvg>
);

export const SerpentIcon: React.FC<CustomSignIconProps> = (props) => (
  <BaseSvg {...props}>
    {/* S-curve body */}
    <path d="M6 19h8.5a3 3 0 0 0 0-6h-5a3 3 0 0 1 0-6H15" />
    {/* Head */}
    <path d="M15 5.5c1.8 0 3.2.7 3.2 1.5s-1.4 1.5-3.2 1.5V5.5Z" />
    {/* Forked tongue */}
    <path d="M18.2 7H20" />
    <path d="M20 7l1.2-1.1" />
    <path d="M20 7l1.2 1.1" />
    {/* Tail tip */}
    <path d="M6 19c-1.5 0-2.5-.7-2.5-1.6" />
  </BaseSvg>
);

export const FrogIcon: React.FC<CustomSignIconProps> = (props) => (
  <BaseSvg {...props}>
    {/* Top eyes */}
    <circle cx="8.5" cy="8" r="2" />
    <circle cx="15.5" cy="8" r="2" />
    <path d="M8.5 8h.01" />
    <path d="M15.5 8h.01" />
    {/* Head & body */}
    <path d="M6.8 9.2C5.2 10.6 4.5 12.6 4.5 14.5c0 2.5 3.3 4.5 7.5 4.5s7.5-2 7.5-4.5c0-1.9-.7-3.9-2.3-5.3" />
    <path d="M10.5 7.6a4 4 0 0 1 3 0" />
    {/* Smile */}
    <path d="M8.5 13.5c1.2 1 5.8 1 7 0" />
    {/* Front feet */}
    <path d="M7.5 18.2l-1.5 1.8" />
    <path d="M16.5 18.2l1.5 1.8" />
  </BaseSvg>
);

export const HarpIcon: React.FC<CustomSignIconProps> = (props) => (
  <BaseSvg {...props}>
    {/* Curved frame */}
    <path d="M6 4v15a1 1 0 0 0 1 1h5.5c4.2 0 6.5-3.2 6.5-7 0-2.8-1.4-4.8-3.8-5.3C12 7 9.6 5.4 6 4Z" />
    {/* Strings */}
    <path d="M9 6.2V20" />
    <path d="M12 7.4V20" />
    <path d="M15 8.5v10.2" />
  </BaseSvg>
);

export const ShofarIcon: React.FC<CustomSignIconProps> = (props) => (
  <BaseSvg {...props}>
    {/* Curved ram horn */}
    <path d="M3.5 14c3.5.5 6.5-.5 9.2-3.2 2-2 3.3-4.6 4.8-5.8 1-.8 2.8-.2 3 1.2.4 2.5-.8 6-3.8 8.8-3.2 3-7.7 4.2-13.2 3.2Z" />
    {/* Horn bell rim */}
    <path d="M16.8 5.2c1.2 1.2 2.4 2.1 3.7 2.4" />
    {/* Ridges */}
    <path d="M8 13.5c.3 1.2.8 2.2 1.5 3" />
    <path d="M11.5 11.7c.5 1.1 1.2 2 2.1 2.7" />
  </BaseSvg>
);

export const RingIcon: React.FC<CustomSignIconProps> = (props) => (
  <BaseSvg {...props}>
    {/* Band */}
    <circle cx="12" cy="14" r="6" />
    {/* Signet gem */}
    <path d="M9.5 6.2 11 4h2l1.5 2.2L12 8.2Z" />
  </BaseSvg>
);

export const TabletsIcon: React.FC<CustomSignIconProps> = (props) => (
  <BaseSvg {...props}>
    {/* Left tablet */}
    <path d="M4 9.5a3.5 3.5 0 0 1 7 0V19a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V9.5Z" />
    <path d="M6.5 11h2" />
    <path d="M6.5 14h2" />
    <path d="M6.5 17h2" />
    {/* Right tablet */}
    <path d="M13 9.5a3.5 3.5 0 0 1 7 0V19a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1V9.5Z" />
    <path d="M15.5 11h2" />
    <path d="M15.5 14h2" />
    <path d="M15.5 17h2" />
  </BaseSvg>
);

export const PyramidIcon: React.FC<CustomSignIconProps> = (props) => (
  <BaseSvg {...props}>
    {/* Outer triangle */}
    <path d="M12 4 3 19h18L12 4Z" />
    {/* Center ridge */}
    <path d="M12 4v15" />
    {/* Horizon / course lines */}
    <path d="M7.5 11.5h9" />
    <path d="M5.2 15.3h13.6" />
  </BaseSvg>
);

export const LadderIcon: React.FC<CustomSignIconProps> = (props) => (
  <BaseSvg {...props}>
    {/* Rails */}
    <path d="M7.5 3v18" />
    <path d="M16.5 3v18" />
    {/* Rungs */}
    <path d="M7.5 6.5h9" />
    <path d="M7.5 10.5h9" />
    <path d="M7.5 14.5h9" />
    <path d="M7.5 18.5h9" />
  </BaseSvg>
);

export const StaffIcon: React.FC<CustomSignIconProps> = (props) => (
  <BaseSvg {...props}>
    {/* Shepherd crook */}
    <path d="M14 20V7.5a3.5 3.5 0 0 0-7 0v1" />
    <path d="M12 20h4" />
  </BaseSvg>
);

export const SlingIcon: React.FC<CustomSignIconProps> = (props) => (
  <BaseSvg {...props}>
    {/* Leather pouch with stone */}
    <ellipse cx="12" cy="14.5" rx="4" ry="2.6" />
    <circle cx="12" cy="14.5" r="1.1" />
    {/* Braided cords */}
    <path d="M8.4 13.4 5 6" />
    <path d="M15.6 13.4 19 6" />
    {/* Loop */}
    <circle cx="5" cy="5" r="1" />
  </BaseSvg>
);

export const NetIcon: React.FC<CustomSignIconProps> = (props) => (
  <BaseSvg {...props}>
    <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
    <path d="M3.5 10h17" />
    <path d="M3.5 14.5h17" />
    <path d="M8 5.5v13" />
    <path d="M12 5.5v13" />
    <path d="M16 5.5v13" />
  </BaseSvg>
);

export const SpearIcon: React.FC<CustomSignIconProps> = (props) => (
  <BaseSvg {...props}>
    <path d="M4 20 15 9" />
    <path d="M19.5 4.5 17 11l-4-4 6.5-2.5Z" />
  </BaseSvg>
);

export const NailsIcon: React.FC<CustomSignIconProps> = (props) => (
  <BaseSvg {...props}>
    {/* Nail 1 */}
    <path d="M6.5 4.5h4.5" />
    <path d="M8.75 4.5v15l1 1" />
    {/* Nail 2 */}
    <path d="M13 7.5h4.5" />
    <path d="M15.25 7.5v12" />
  </BaseSvg>
);

export const ThornsIcon: React.FC<CustomSignIconProps> = (props) => (
  <BaseSvg {...props}>
    {/* Woven crown ring */}
    <circle cx="12" cy="12" r="5.5" />
    <path d="M7.8 9.2c2.5 1.5 5.9 1.5 8.4 0" />
    <path d="M7.8 14.8c2.5-1.5 5.9-1.5 8.4 0" />
    {/* Thorns */}
    <path d="M12 6.5 11.4 3.5" />
    <path d="M12 17.5l.6 3" />
    <path d="M6.5 12 3.5 11.4" />
    <path d="M17.5 12l3 .6" />
    <path d="M8.1 8.1 6 5.8" />
    <path d="M15.9 8.1 18.2 6" />
    <path d="M8.1 15.9 5.8 18" />
    <path d="M15.9 15.9 18 18.2" />
  </BaseSvg>
);

export const HelmetIcon: React.FC<CustomSignIconProps> = (props) => (
  <BaseSvg {...props}>
    {/* Plume crest */}
    <path d="M12 3.5c-2.8 0-5 1.6-5.5 4" />
    <path d="M12 3.5c2.2 0 4 1.2 4.8 3" />
    {/* Dome */}
    <path d="M5.5 13a6.5 6.5 0 0 1 13 0v1.5h-13V13Z" />
    {/* Cheek guards */}
    <path d="M6 14.5l1 5 3.5-2" />
    <path d="M18 14.5l-1 5-3.5-2" />
  </BaseSvg>
);

export const SickleIcon: React.FC<CustomSignIconProps> = (props) => (
  <BaseSvg {...props}>
    {/* Curved blade */}
    <path d="M14.5 13.5C18.5 11.5 19.5 6.5 15 4c-2.5-1.3-6.5-.2-8.5 2.5 2.2-.8 5.2-.5 6.8 1.5 1.3 1.7.8 4-.8 5.5" />
    {/* Handle */}
    <path d="M13 13.5 7.5 19.5" />
    <path d="M11.5 12l2.8 2.8" />
  </BaseSvg>
);

export const CaveIcon: React.FC<CustomSignIconProps> = (props) => (
  <BaseSvg {...props}>
    {/* Outer rock hill */}
    <path d="M3 19 8.5 7.5a4 4 0 0 1 7 0L21 19H3Z" />
    {/* Cave entrance arch */}
    <path d="M9 19v-4.2a3 3 0 0 1 6 0V19" />
  </BaseSvg>
);

export const WellIcon: React.FC<CustomSignIconProps> = (props) => (
  <BaseSvg {...props}>
    {/* Roof */}
    <path d="M4.5 8.5 12 4l7.5 4.5" />
    {/* Posts */}
    <path d="M6.5 8.5V14" />
    <path d="M17.5 8.5V14" />
    {/* Rope & bucket */}
    <path d="M12 7v4" />
    <path d="M10.5 11h3l-.4 2.5h-2.2L10.5 11Z" />
    {/* Stone curb */}
    <rect x="5" y="14" width="14" height="6" rx="1.5" />
    <path d="M5 17h14" />
  </BaseSvg>
);

export const SaltIcon: React.FC<CustomSignIconProps> = (props) => (
  <BaseSvg {...props}>
    {/* Mound / heap */}
    <path d="M4 18.5 12 8.5l8 10H4Z" />
    {/* Crystal grains */}
    <path d="M8.5 6.5h.01" />
    <path d="M15.5 6h.01" />
    <path d="M12 4.5h.01" />
    <path d="M11 14.5h.01" />
    <path d="M14 15.8h.01" />
    <path d="M9 16.2h.01" />
  </BaseSvg>
);

export const HoneyIcon: React.FC<CustomSignIconProps> = (props) => (
  <BaseSvg {...props}>
    {/* Honeycomb hexagons */}
    <path d="m12 4 3 1.8v3.4L12 11 9 9.2V5.8L12 4Z" />
    <path d="m9 9.2 3 1.8v3.4L9 16.2 6 14.4V11l3-1.8Z" />
    <path d="m15 9.2 3 1.8v3.4l-3 1.8-3-1.8V11l3-1.8Z" />
    {/* Drip */}
    <path d="M12 16.5c1.1 1.3 1.7 2.2 1.7 2.9a1.7 1.7 0 1 1-3.4 0c0-.7.6-1.6 1.7-2.9Z" />
  </BaseSvg>
);

export const ChestIcon: React.FC<CustomSignIconProps> = (props) => (
  <BaseSvg {...props}>
    {/* Rounded lid & body */}
    <path d="M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v8a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18v-8Z" />
    {/* Lid seam */}
    <path d="M4 12h16" />
    {/* Center lock clasp */}
    <rect x="10.2" y="10.5" width="3.6" height="4" rx="0.8" />
  </BaseSvg>
);

export const CandleIcon: React.FC<CustomSignIconProps> = (props) => (
  <BaseSvg {...props}>
    {/* Flame */}
    <path d="M12 3.5c1.5 2 2.2 3.2 2.2 4.3a2.2 2.2 0 1 1-4.4 0c0-1.1.7-2.3 2.2-4.3Z" />
    {/* Wick */}
    <path d="M12 10v1.5" />
    {/* Wax pillar */}
    <rect x="8.5" y="11.5" width="7" height="8.5" rx="1.2" />
    {/* Base plate */}
    <path d="M6 20h12" />
  </BaseSvg>
);

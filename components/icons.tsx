type IconProps = { size?: number; strokeWidth?: number };

export const PhoneIcon = ({ size = 14, strokeWidth = 2.5 }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="square"
  >
    <path d="M5 4h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
  </svg>
);

export const ArrowIcon = ({ size = 14, strokeWidth = 2.5 }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
  >
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const svc = (size: number, path: React.ReactNode) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="square"
  >
    {path}
  </svg>
);

export const PartialDemoIcon = ({ size = 32 }: { size?: number }) =>
  svc(
    size,
    <path d="M4 28h24M6 28V14h8v14M14 28V8h12v20M18 14h4M18 19h4M18 24h4" />,
  );

export const SiteCleansIcon = ({ size = 32 }: { size?: number }) =>
  svc(size, <path d="M4 26h24M8 26V18l8-12 8 12v8M12 22h8M14 14h4" />);

export const RubbishIcon = ({ size = 32 }: { size?: number }) =>
  svc(size, <path d="M2 22h6l4-4h12v6H2zM14 18V8h8M18 8V4h6v4M22 18l-2-10" />);

export const BinIcon = ({ size = 32 }: { size?: number }) =>
  svc(
    size,
    <path d="M4 10h24l-2 16H6zM10 6h12l2 4H8zM12 14v8M16 14v8M20 14v8" />,
  );

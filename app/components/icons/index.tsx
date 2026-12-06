/**
 * Line icons for the icon tiles: 24px grid, 1.5px stroke, round caps and joins,
 * stroked in currentColor so the tile sets the colour (style-guide §6).
 */
type IconProps = React.SVGProps<SVGSVGElement>;

function Icon({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {children}
    </svg>
  );
}

export function Cup(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4 10h13v4a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" />
      <path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H16.5" />
      <path d="M8 4c0 1.5 1 1.5 1 3M12 4c0 1.5 1 1.5 1 3" />
    </Icon>
  );
}

export function IcedGlass(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M6 7h12l-1.5 13h-9z" />
      <path d="M14 7l2-4h2" />
      <rect x="8.5" y="10" width="3" height="3" rx="0.5" />
      <rect x="12" y="13" width="3" height="3" rx="0.5" />
    </Icon>
  );
}

export function Croissant(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3 15c1-5 5-8 9-8s8 3 9 8c-2 1-4 1-5 0-1 2-3 3-4 3s-3-1-4-3c-1 1-3 1-5 0z" />
      <path d="M9 9.5l1 5.5M15 9.5l-1 5.5M12 7v8" />
    </Icon>
  );
}

export function Sandwich(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4 10c0-3 3.5-5 8-5s8 2 8 5z" />
      <path d="M3 13c1.5-1 3-1 4.5 0s3 1 4.5 0 3-1 4.5 0 3 1 4.5 0" />
      <path d="M4 16h16v1a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
    </Icon>
  );
}

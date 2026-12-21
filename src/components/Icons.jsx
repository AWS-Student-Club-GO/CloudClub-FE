/* Minimalist 1.5px-stroke Cloudscape / AWS Builder Center icon primitives */

export function BuilderMosaicIcon({ className = '' }) {
  // Signature AWS Builder Center 4x5 colorful pixel mosaic block
  const cells = [
    // row 0
    ['#ff9900', '#00e582', '#295eff', '#b052ff'],
    // row 1
    ['#2d691f', '#00c48c', '#7900be', '#e02496'],
    // row 2
    ['#00e582', '#00b8d9', '#b052ff', '#ff2d78'],
    // row 3
    ['#6ee750', '#0073bb', '#7900be', '#e02496'],
    // row 4
    ['#00b8d9', '#295eff', '#9227f5', '#ff5733'],
  ]

  return (
    <svg
      className={className}
      width="24"
      height="30"
      viewBox="0 0 24 30"
      fill="none"
      aria-hidden="true"
    >
      {cells.map((row, r) =>
        row.map((fill, c) => (
          <rect key={`${r}-${c}`} x={c * 6} y={r * 6} width="6" height="6" fill={fill} />
        )),
      )}
    </svg>
  )
}

export function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="7" cy="7" r="4.75" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10.75 10.75L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
    </svg>
  )
}

export function HomeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M2.5 7L8 2.25L13.5 7V13.5H9.75V9.5H6.25V13.5H2.5V7Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="miter" />
    </svg>
  )
}

export function BookIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M2 3H6.5C7.3 3 8 3.6 8 4.4V13C8 12.2 7.3 11.75 6.5 11.75H2V3Z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M14 3H9.5C8.7 3 8 3.6 8 4.4V13C8 12.2 8.7 11.75 9.5 11.75H14V3Z" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export function TerminalIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="2" y="2.5" width="12" height="11" stroke="currentColor" strokeWidth="1.5" />
      <path d="M5 6.25L7.25 8L5 9.75" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8.5 9.75H11" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export function CalendarIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="2" y="3" width="12" height="11" stroke="currentColor" strokeWidth="1.5" />
      <path d="M2 6.5H14M5.25 1.5V4M10.75 1.5V4" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export function UsersIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="6" cy="5.25" r="2.25" stroke="currentColor" strokeWidth="1.5" />
      <path d="M2 13C2 10.75 3.75 9.25 6 9.25C8.25 9.25 10 10.75 10 13" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="11.25" cy="6" r="1.75" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10.5 9.5C12.3 9.7 14 11 14 13" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export function AwardIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="6" r="3.75" stroke="currentColor" strokeWidth="1.5" />
      <path d="M5.75 9.25L4.75 14.25L8 12.75L11.25 14.25L10.25 9.25" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export function CloudIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M4.5 12.25H11.75C13.15 12.25 14.25 11.15 14.25 9.75C14.25 8.45 13.25 7.4 11.95 7.28C11.55 5.15 9.7 3.75 7.5 3.75C5.1 3.75 3.15 5.65 3.05 8.05C2.15 8.45 1.75 9.25 1.75 10.15C1.75 11.35 2.75 12.25 4.5 12.25Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  )
}

export function SparkIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 2L9.6 6.4L14 8L9.6 9.6L8 14L6.4 9.6L2 8L6.4 6.4L8 2Z" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export function PinIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 14C8 14 12.5 9.8 12.5 6.5C12.5 4 10.5 2 8 2C5.5 2 3.5 4 3.5 6.5C3.5 9.8 8 14 8 14Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="8" cy="6.5" r="1.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export function ClockIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="5.75" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 4.75V8.25L10.5 9.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export function TicketIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M2 4.5H14V7C13.15 7 12.5 7.45 12.5 8C12.5 8.55 13.15 9 14 9V11.5H2V9C2.85 9 3.5 8.55 3.5 8C3.5 7.45 2.85 7 2 7V4.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  )
}

export function ExternalIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M6.5 3.5H12.5V9.5M12.5 3.5L6 10" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10.5 11V13H3V5.5H5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export function ArrowRightIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8H13M9 4L13 8L9 12" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export function ChevronIcon({ open = false }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 160ms ease' }}
    >
      <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export function SunIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M8 1.5V3M8 13V14.5M1.5 8H3M13 8H14.5M3.4 3.4L4.5 4.5M11.5 11.5L12.6 12.6M12.6 3.4L11.5 4.5M4.5 11.5L3.4 12.6"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  )
}

export function MoonIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M12.8 10.2C11.9 10.6 10.9 10.8 9.8 10.8C6.6 10.8 4 8.2 4 5C4 3.9 4.3 2.9 4.8 2C2.9 2.9 1.75 4.9 1.75 7.2C1.75 10.5 4.45 13.2 7.75 13.2C10.05 13.2 12 11.9 12.8 10.2Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  )
}

export function MenuIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M2.5 4.5H15.5M2.5 9H15.5M2.5 13.5H15.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3.5 3.5L12.5 12.5M12.5 3.5L3.5 12.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export function GiftIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="2.25" y="6" width="11.5" height="2.75" stroke="currentColor" strokeWidth="1.5" />
      <path d="M3.5 8.75V13.75H12.5V8.75M8 6V13.75" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 6H5.5C4.5 6 4 5.3 4 4.5C4 3.7 4.7 3 5.5 3C6.8 3 8 4.4 8 6Z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 6H10.5C11.5 6 12 5.3 12 4.5C12 3.7 11.3 3 10.5 3C9.2 3 8 4.4 8 6Z" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export function HelpIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="5.75" stroke="currentColor" strokeWidth="1.5" />
      <path d="M6.25 6.25C6.25 5.25 7 4.75 8 4.75C9 4.75 9.75 5.3 9.75 6.2C9.75 7.1 8.8 7.45 8.2 8C7.95 8.2 7.95 8.5 7.95 9" stroke="currentColor" strokeWidth="1.5" />
      <rect x="7.35" y="10.75" width="1.3" height="1.3" fill="currentColor" />
    </svg>
  )
}

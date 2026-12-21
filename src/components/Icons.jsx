/* Minimalist 1.5px-stroke Cloudscape / AWS Builder Center icon primitives */

export function BuilderMosaicIcon({ className = '' }) {
  // Official 5x5 AWS Builder Center mosaic checkerboard palette
  const evenRow = ['#a6360d', '#6ee750', '#013357', '#b052ff', '#8f0a3e']
  const oddRow = ['#ff6200', '#3b4400', '#0578ff', '#580e98', '#ff4d8b']
  const cells = [evenRow, oddRow, evenRow, oddRow, evenRow]

  return (
    <svg
      className={className}
      width="25"
      height="25"
      viewBox="0 0 25 25"
      fill="none"
      aria-hidden="true"
    >
      {cells.map((row, r) =>
        row.map((fill, c) => (
          <rect key={`${r}-${c}`} x={c * 5} y={r * 5} width="5" height="5" fill={fill} />
        )),
      )}
    </svg>
  )
}

export function BuilderTileCluster({ className = '', variant = 'full' }) {
  // Iconic AWS Builder Center modular geometric color tiles with bold #080808 cutouts
  if (variant === 'mini') {
    // Compact 3-tile horizontal strip (Orange dot, Blue opposing D-arcs, Green star)
    return (
      <svg
        className={className}
        width="108"
        height="36"
        viewBox="0 0 180 60"
        fill="none"
        aria-hidden="true"
      >
        {/* Orange circle tile */}
        <rect x="0" y="0" width="60" height="60" fill="#ff6200" />
        <circle cx="30" cy="30" r="14" fill="#080808" />

        {/* Blue opposing half-circles tile */}
        <rect x="60" y="0" width="60" height="60" fill="#0578ff" />
        <path d="M72 13A17 17 0 0 1 72 47Z" fill="#080808" />
        <path d="M108 13A17 17 0 0 0 108 47Z" fill="#080808" />

        {/* Green 4-corner inward arcs tile */}
        <rect x="120" y="0" width="60" height="60" fill="#6ee750" />
        <path d="M130 22A12 12 0 0 0 142 10" stroke="#080808" strokeWidth="7" strokeLinecap="round" />
        <path d="M170 22A12 12 0 0 1 158 10" stroke="#080808" strokeWidth="7" strokeLinecap="round" />
        <path d="M130 38A12 12 0 0 1 142 50" stroke="#080808" strokeWidth="7" strokeLinecap="round" />
        <path d="M170 38A12 12 0 0 0 158 50" stroke="#080808" strokeWidth="7" strokeLinecap="round" />
      </svg>
    )
  }

  // Exact 6-tile Builder Center cluster from reference image (4 cols x 3 rows, 60px each)
  return (
    <svg
      className={className}
      width="240"
      height="180"
      viewBox="0 0 240 180"
      fill="none"
      aria-hidden="true"
    >
      {/* Row 0, Col 3: Purple quarter-arc tile */}
      <rect x="180" y="0" width="60" height="60" fill="#b052ff" />
      <path d="M198 44A24 24 0 0 1 222 20" stroke="#080808" strokeWidth="11" strokeLinecap="square" />

      {/* Row 1, Col 0: Green 4-corner star tile */}
      <rect x="0" y="60" width="60" height="60" fill="#6ee750" />
      <path d="M10 83A13 13 0 0 0 23 70" stroke="#080808" strokeWidth="7.5" strokeLinecap="round" />
      <path d="M50 83A13 13 0 0 1 37 70" stroke="#080808" strokeWidth="7.5" strokeLinecap="round" />
      <path d="M10 97A13 13 0 0 1 23 110" stroke="#080808" strokeWidth="7.5" strokeLinecap="round" />
      <path d="M50 97A13 13 0 0 0 37 110" stroke="#080808" strokeWidth="7.5" strokeLinecap="round" />

      {/* Row 1, Col 2: Orange solid dot tile */}
      <rect x="120" y="60" width="60" height="60" fill="#ff6200" />
      <circle cx="150" cy="90" r="14.5" fill="#080808" />

      {/* Row 1, Col 3: Blue opposing D-semicircles tile */}
      <rect x="180" y="60" width="60" height="60" fill="#0578ff" />
      <path d="M192 73A17 17 0 0 1 192 107Z" fill="#080808" />
      <path d="M228 73A17 17 0 0 0 228 107Z" fill="#080808" />

      {/* Row 2, Col 1: Pink solid dot tile */}
      <rect x="60" y="120" width="60" height="60" fill="#ff4d8b" />
      <circle cx="90" cy="150" r="14.5" fill="#080808" />

      {/* Row 2, Col 3: Green opposing diagonal arcs tile */}
      <rect x="180" y="120" width="60" height="60" fill="#6ee750" />
      <path d="M193 145A15 15 0 0 0 208 130" stroke="#080808" strokeWidth="8.5" strokeLinecap="round" />
      <path d="M227 155A15 15 0 0 0 212 170" stroke="#080808" strokeWidth="8.5" strokeLinecap="round" />
    </svg>
  )
}

export function BuilderSideCluster({ className = '', pattern = 'a' }) {
  // Architectural side-margin tile clusters for widescreen viewports (>= 1340px)
  if (pattern === 'a') {
    // 3-tile L-cluster: Purple arc + Blue D-arcs + Green diagonal arcs
    return (
      <svg className={className} width="104" height="156" viewBox="0 0 120 180" fill="none" aria-hidden="true">
        <rect x="0" y="0" width="60" height="60" fill="#b052ff" />
        <path d="M18 44A24 24 0 0 1 42 20" stroke="#080808" strokeWidth="11" strokeLinecap="square" />

        <rect x="0" y="60" width="60" height="60" fill="#0578ff" />
        <path d="M12 73A17 17 0 0 1 12 107Z" fill="#080808" />
        <path d="M48 73A17 17 0 0 0 48 107Z" fill="#080808" />

        <rect x="60" y="120" width="60" height="60" fill="#6ee750" />
        <path d="M73 145A15 15 0 0 0 88 130" stroke="#080808" strokeWidth="8.5" strokeLinecap="round" />
        <path d="M107 155A15 15 0 0 0 92 170" stroke="#080808" strokeWidth="8.5" strokeLinecap="round" />
      </svg>
    )
  }

  if (pattern === 'b') {
    // 3-tile staggered cluster: Orange dot + Pink dot + Green 4-corner star
    return (
      <svg className={className} width="104" height="156" viewBox="0 0 120 180" fill="none" aria-hidden="true">
        <rect x="60" y="0" width="60" height="60" fill="#ff6200" />
        <circle cx="90" cy="30" r="14.5" fill="#080808" />

        <rect x="0" y="60" width="60" height="60" fill="#ff4d8b" />
        <circle cx="30" cy="90" r="14.5" fill="#080808" />

        <rect x="60" y="120" width="60" height="60" fill="#6ee750" />
        <path d="M70 143A13 13 0 0 0 83 130" stroke="#080808" strokeWidth="7.5" strokeLinecap="round" />
        <path d="M110 143A13 13 0 0 1 97 130" stroke="#080808" strokeWidth="7.5" strokeLinecap="round" />
        <path d="M70 157A13 13 0 0 1 83 170" stroke="#080808" strokeWidth="7.5" strokeLinecap="round" />
        <path d="M110 157A13 13 0 0 0 97 170" stroke="#080808" strokeWidth="7.5" strokeLinecap="round" />
      </svg>
    )
  }

  if (pattern === 'c') {
    // 4-tile diagonal stair: Green star + Blue D-arcs + Orange dot + Purple arc
    return (
      <svg className={className} width="104" height="208" viewBox="0 0 120 240" fill="none" aria-hidden="true">
        <rect x="0" y="0" width="60" height="60" fill="#6ee750" />
        <path d="M10 23A13 13 0 0 0 23 10" stroke="#080808" strokeWidth="7.5" strokeLinecap="round" />
        <path d="M50 23A13 13 0 0 1 37 10" stroke="#080808" strokeWidth="7.5" strokeLinecap="round" />
        <path d="M10 37A13 13 0 0 1 23 50" stroke="#080808" strokeWidth="7.5" strokeLinecap="round" />
        <path d="M50 37A13 13 0 0 0 37 50" stroke="#080808" strokeWidth="7.5" strokeLinecap="round" />

        <rect x="60" y="60" width="60" height="60" fill="#0578ff" />
        <path d="M72 73A17 17 0 0 1 72 107Z" fill="#080808" />
        <path d="M108 73A17 17 0 0 0 108 107Z" fill="#080808" />

        <rect x="0" y="120" width="60" height="60" fill="#ff6200" />
        <circle cx="30" cy="150" r="14.5" fill="#080808" />

        <rect x="0" y="180" width="60" height="60" fill="#b052ff" />
        <path d="M18 224A24 24 0 0 1 42 200" stroke="#080808" strokeWidth="11" strokeLinecap="square" />
      </svg>
    )
  }

  // Pattern 'd': 3-tile mirror cluster: Pink dot + Purple arc + Blue D-arcs
  return (
    <svg className={className} width="104" height="156" viewBox="0 0 120 180" fill="none" aria-hidden="true">
      <rect x="60" y="0" width="60" height="60" fill="#ff4d8b" />
      <circle cx="90" cy="30" r="14.5" fill="#080808" />

      <rect x="60" y="60" width="60" height="60" fill="#b052ff" />
      <path d="M78 104A24 24 0 0 1 102 80" stroke="#080808" strokeWidth="11" strokeLinecap="square" />

      <rect x="0" y="120" width="60" height="60" fill="#0578ff" />
      <path d="M12 133A17 17 0 0 1 12 167Z" fill="#080808" />
      <path d="M48 133A17 17 0 0 0 48 167Z" fill="#080808" />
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

export function WhatsAppIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.88 11.88 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42ZM12.06 21.8h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.84 9.84 0 0 1-1.52-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 6.99 2.9a9.82 9.82 0 0 1 2.9 6.99c0 5.46-4.44 9.88-9.89 9.88Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.48-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
    </svg>
  )
}

export function DiscordIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.32 4.37a19.8 19.8 0 0 0-4.89-1.52.07.07 0 0 0-.08.04c-.21.38-.45.87-.61 1.25a18.27 18.27 0 0 0-5.49 0c-.16-.39-.41-.87-.62-1.25a.08.08 0 0 0-.08-.04A19.74 19.74 0 0 0 3.67 4.37a.07.07 0 0 0-.03.03C.53 9.05-.32 13.58.1 18.06a.08.08 0 0 0 .03.06 19.9 19.9 0 0 0 5.99 3.03.08.08 0 0 0 .08-.03c.46-.63.87-1.3 1.23-2a.08.08 0 0 0-.04-.11 13.1 13.1 0 0 1-1.87-.89.08.08 0 0 1-.01-.13c.13-.09.25-.19.37-.29a.07.07 0 0 1 .08-.01c3.93 1.79 8.18 1.79 12.06 0a.07.07 0 0 1 .08.01c.12.1.25.2.37.29a.08.08 0 0 1-.01.13c-.6.35-1.22.65-1.87.89a.08.08 0 0 0-.04.11c.36.7.77 1.37 1.22 2a.08.08 0 0 0 .08.03 19.84 19.84 0 0 0 6-3.03.08.08 0 0 0 .03-.06c.5-5.18-.84-9.68-3.55-13.66a.06.06 0 0 0-.03-.03ZM8.02 15.33c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.96 2.42-2.16 2.42Zm7.97 0c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.95 2.42-2.16 2.42Z" />
    </svg>
  )
}

export function LinkedInIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  )
}

export function InstagramIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.43.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23a3.7 3.7 0 0 1-.9 1.38 3.7 3.7 0 0 1-1.38.9c-.43.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.43-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.43-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07ZM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.87 5.87 0 0 0-2.13 1.38A5.87 5.87 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.79.72 1.46 1.38 2.13.67.66 1.34 1.07 2.13 1.38.76.3 1.64.5 2.91.56 1.28.06 1.69.07 4.95.07s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.87 5.87 0 0 0 2.13-1.38 5.87 5.87 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.87 5.87 0 0 0-1.38-2.13A5.87 5.87 0 0 0 19.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0Zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm7.85-10.4a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0Z" />
    </svg>
  )
}

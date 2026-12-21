/* Minimalist 1.5px-stroke icons matching src/components/Icons.jsx */

export function MailIcon({ className = '' }) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="1.75" y="3" width="12.5" height="10" stroke="currentColor" strokeWidth="1.5" />
      <path d="M2 3.5L8 8.5L14 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="miter" />
    </svg>
  )
}

export function SendIcon({ className = '' }) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M14 2L7.2 8.8" stroke="currentColor" strokeWidth="1.5" />
      <path d="M14 2L9.6 14L7.2 8.8L2 6.4L14 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="miter" />
    </svg>
  )
}

export function UploadIcon({ className = '' }) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 10.5V2.75M8 2.75L4.75 6M8 2.75L11.25 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
      <path d="M2.25 10.5V13.25H13.75V10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
    </svg>
  )
}

export function RefreshIcon({ className = '' }) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M13.25 8A5.25 5.25 0 1 1 11.7 4.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
      <path d="M11.75 1.75V4.5H9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
    </svg>
  )
}

export function CopyIcon({ className = '' }) {
  return (
    <svg className={className} width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="5.5" y="5.5" width="8.5" height="8.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10.5 5.5V2H2V10.5H5.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export function CheckIcon({ className = '' }) {
  return (
    <svg className={className} width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M2.75 8.25L6.25 11.75L13.25 4.25" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
    </svg>
  )
}

export function AlertIcon({ className = '' }) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 2L14.5 13.5H1.5L8 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="miter" />
      <path d="M8 6.25V9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
      <rect x="7.25" y="11" width="1.5" height="1.5" fill="currentColor" />
    </svg>
  )
}

export function LockIcon({ className = '' }) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="3" y="7" width="10" height="7" stroke="currentColor" strokeWidth="1.5" />
      <path d="M5.25 7V4.75A2.75 2.75 0 0 1 10.75 4.75V7" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export function LogoutIcon({ className = '' }) {
  return (
    <svg className={className} width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M6.25 2.25H2.5V13.75H6.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
      <path d="M6.5 8H13.5M13.5 8L10.75 5.25M13.5 8L10.75 10.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
    </svg>
  )
}

export function PlusIcon({ className = '' }) {
  return (
    <svg className={className} width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 2.5V13.5M2.5 8H13.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
    </svg>
  )
}

export function SearchIcon({ className = '' }) {
  return (
    <svg className={className} width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
    </svg>
  )
}

export function ArrowLeftIcon({ className = '' }) {
  return (
    <svg className={className} width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M13 8H3M3 8L7 4M3 8L7 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
    </svg>
  )
}

export function DuplicateIcon({ className = '' }) {
  return (
    <svg className={className} width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="2" y="2" width="8" height="8" stroke="currentColor" strokeWidth="1.5" />
      <path d="M6 10V14H14V6H10" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export function PauseIcon({ className = '' }) {
  return (
    <svg className={className} width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="3.5" y="2.5" width="3" height="11" fill="currentColor" />
      <rect x="9.5" y="2.5" width="3" height="11" fill="currentColor" />
    </svg>
  )
}

export function PlayIcon({ className = '' }) {
  return (
    <svg className={className} width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4 2.5L13 8L4 13.5V2.5Z" fill="currentColor" />
    </svg>
  )
}

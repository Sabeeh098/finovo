// The reviewer's tick: FINOVA's signature mark for work that is checked and closed
export default function Tick({ className = 'h-4 w-4 text-leaf' }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path
        d="M2.6 8.9c1.3.8 2.4 1.9 3.4 3.4C7.7 8.3 10.2 5.3 13.6 3"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

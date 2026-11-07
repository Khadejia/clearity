/** Clearity mark: the contrast symbol. One half solid, one half open. Uses the current text color. */
export default function Logo({ size = 28 }: { size?: number }) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true">
      <circle cx="24" cy="24" r="17.5" fill="none" stroke="currentColor" strokeWidth="3" />
      <path d="M24 6.5A17.5 17.5 0 0 0 24 41.5Z" fill="currentColor" />
    </svg>
  );
}

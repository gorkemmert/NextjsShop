export default function UserIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor">
      <path strokeWidth="2" d="M20 21a8 8 0 10-16 0" />
      <circle cx="12" cy="7" r="4" strokeWidth="2" />
    </svg>
  );
}
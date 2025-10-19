export default function CartIcon({ className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
    >
      <circle cx="9" cy="20" r="1.5" />
      <circle cx="17" cy="20" r="1.5" />
      <path strokeWidth="2" d="M5 6h2l1 10h10l2-7H7" />
    </svg>
  );
}

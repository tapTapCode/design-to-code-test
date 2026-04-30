export default function DeerLogo({ className = "", color = "white" }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 60 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M30 52 C26 52 22 50 20 46 L18 38 L16 30 C14 28 12 24 14 20 C16 16 20 16 22 18"
          stroke={color}
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M30 52 C34 52 38 50 40 46 L42 38 L44 30 C46 28 48 24 46 20 C44 16 40 16 38 18"
          stroke={color}
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M22 18 C24 14 28 10 30 8 C32 10 36 14 38 18"
          stroke={color}
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M22 18 L18 10 M18 10 L14 6 M18 10 L16 4 M18 10 L22 8"
          stroke={color}
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M38 18 L42 10 M42 10 L46 6 M42 10 L44 4 M42 10 L38 8"
          stroke={color}
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M20 46 L18 56 M24 48 L24 56 M36 48 L36 56 M40 46 L42 56"
          stroke={color}
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
      <span className="font-jost font-light tracking-widest text-sm" style={{ color }}>
        deer<span className="font-medium">designer</span>
      </span>
    </div>
  );
}

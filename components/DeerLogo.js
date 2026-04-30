import Image from "next/image";

/** Horizontal wordmark from Figma (white on transparent). */
export default function DeerLogo({ className = "" }) {
  return (
    <a
      href="/"
      className={`relative inline-flex min-h-[44px] min-w-0 shrink-0 items-center ${className}`}
      aria-label="Deer Designer — home"
    >
      <Image
        src="/images/deer-designer-logo.png"
        alt="Deer Designer"
        width={359}
        height={71}
        className="h-[35px] w-auto md:h-9"
        style={{ color: "transparent" }}
        decoding="async"
        priority
      />
    </a>
  );
}

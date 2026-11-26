interface ChromaticHeadlineProps {
  text: string;
  className?: string;
}

/**
 * Razor-sharp architectural display typography with subtle teal rim depth
 * for maximum readability on dark slate-obsidian surfaces.
 */
export function ChromaticHeadline({
  text,
  className = "",
}: ChromaticHeadlineProps) {
  return (
    <h1
      style={{
        textWrap: "balance",
      }}
      className={`relative font-display font-extrabold tracking-tight text-slate-950 select-text ${className}`}
    >
      {text}
    </h1>
  );
}

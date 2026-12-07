/** The site's recurring mark: a small terracotta dot. `live` adds a slow pulse. */
export function Dot({ live = false }: { live?: boolean }) {
  return (
    <span
      aria-hidden
      className={`inline-block h-[7px] w-[7px] shrink-0 rounded-full bg-accent ${live ? "dot-live" : ""}`}
    />
  );
}

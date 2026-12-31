import { logoPaths as p } from "./logo-paths";

const rose = "var(--color-rose)";
/** Lettering takes the current text colour; the needle and thread stay rose. */
export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="205 20 320 316" className={className} aria-hidden>
      <path d={p.letters} fill="currentColor" fillRule="evenodd" />
      <path d={p.needle} fill={rose} fillRule="evenodd" />
      <path d={p.thread} fill="none" stroke={rose} strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  );
}
export function Wordmark({ className }: { className?: string }) {
  return (
    <svg viewBox="30 350 660 96" className={className} role="img" aria-label="The Thread's Theory">
      <path d={p.word} fill="currentColor" fillRule="evenodd" />
      <path d={p.apos} fill={rose} fillRule="evenodd" />
    </svg>
  );
}
export function BespokeDarjee({ className }: { className?: string }) {
  return (
    <svg viewBox="205 455 310 80" className={className} role="img" aria-label="Bespoke darjee">
      <path d={p.bespoke} fill="currentColor" fillRule="evenodd" />
      <path d={p.darjee} fill={rose} fillRule="evenodd" />
    </svg>
  );
}

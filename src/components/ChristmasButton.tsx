import Link from "next/link";
import { eventPath } from "@/lib/site";
import { Snow } from "./Snow";

/** The way in to the Christmas dinner page: snow falls inside it and settles along its top edge. */
export function ChristmasButton({ className = "", current, onClick }: { className?: string; current?: boolean; onClick?: () => void }) {
  return (
    <Link className={`fest ${className}`} href={eventPath} onClick={onClick} aria-current={current ? "page" : undefined}>
      <span className="night-sky" aria-hidden="true">
        <Snow density={52} size={1.35} speed={0.7} />
      </span>
      <svg className="drifted" viewBox="0 0 160 14" preserveAspectRatio="none" aria-hidden="true">
        <path d="M3 8C4 3 12 1 22 2c10-3 20-1 28 0 12-2 20-2 30 0 10-2 22-2 32 0 9-2 18-1 26 0 9-1 17 1 19 6 1 3-3 4-6 2-3-2-6 0-8 2-3 2-6 1-8-1-4-3-9-1-13 0-5 2-8 5-12 2-4-3-9-2-14-1-6 1-9 4-14 1-5-2-10-1-15 0-5 2-9 3-13 1-5-3-11-1-16 0-4 1-7 5-11 2-4-3-8-2-12-1-5 1-7 3-11 1-3-2-8 1-10-2Z" />
      </svg>
      <svg className="candle" viewBox="0 0 12 18" width="12" height="18" aria-hidden="true">
        <path className="flame" d="M6 0c.6 3 4.2 4.7 4.2 8.3A4.2 4.2 0 0 1 6 12.600a4.200 4.200 0 0 1-4.200-4.300C1.800 4.700 5.400 3 6 0Z" />
        <path className="wax" d="M4 12.900h4V18H4z" />
      </svg>
      <span className="label">
        Christmas<span className="more"> Dinner</span>
      </span>
    </Link>
  );
}

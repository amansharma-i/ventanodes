import Link from "next/link";

export function NavbarNode() {
  return (
    <Link
      href="/"
      className="group flex items-center gap-2 px-3 py-2 transition-opacity hover:opacity-80"
      title="All Systems Operational"
    >
      <div className="relative flex h-2.5 w-2.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
      </div>
      <span className="text-[13px] font-semibold tracking-wide text-muted-foreground group-hover:text-white transition-colors">
        Status
      </span>
    </Link>
  );
}
import Link from "next/link";
import { ShieldCheck, Lock, RotateCcw, Zap, Award } from "lucide-react";

type Props = {
  compact?: boolean;
};

export function TrustBadges({ compact = false }: Props) {
  const badges = [
    {
      Icon: ShieldCheck,
      label: "Udyam Verified",
      href: "/certificate",
      external: false,
    },
    {
      Icon: Lock,
      label: "256-bit SSL",
      href: null,
      external: false,
    },
    {
      Icon: RotateCcw,
      label: "72h Refunds",
      href: "/refund",
      external: false,
    },
    {
      Icon: Zap,
      label: "99.9% Uptime",
      href: null,
      external: false,
    },
    {
      Icon: Award,
      label: "Delhi, India Node",
      href: null,
      external: false,
    },
  ];

  return (
    <ul
      aria-label="Trust signals"
      className={`flex flex-wrap items-center ${
        compact ? "gap-x-4 gap-y-2" : "gap-x-6 gap-y-3"
      } justify-center`}
    >
      {badges.map(({ Icon, label, href }) => {
        const content = (
          <>
            <Icon className="h-3.5 w-3.5 text-lavender-600 dark:text-lavender-300 shrink-0" />
            <span className="text-xs font-medium text-muted-foreground whitespace-nowrap">
              {label}
            </span>
          </>
        );

        return (
          <li key={label}>
            {href ? (
              <Link
                href={href}
                className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
              >
                {content}
              </Link>
            ) : (
              <span className="inline-flex items-center gap-1.5">{content}</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
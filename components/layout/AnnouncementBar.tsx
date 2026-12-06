import Link from "next/link";
import { announcementConfig } from "@/data/navigation";

export function AnnouncementBar() {
  if (!announcementConfig.enabled) return null;

  return (
    <div className="w-full bg-obsidian border-b border-graphite/70 text-antique-silver text-[10px] sm:text-[11px] tracking-[0.26em] uppercase py-2 px-4 text-center z-50 relative">
      <Link
        href={announcementConfig.href}
        className="hover:text-bone transition-colors duration-300"
      >
        {announcementConfig.text}
      </Link>
    </div>
  );
}


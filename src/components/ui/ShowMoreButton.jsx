import { ChevronDown, ChevronUp } from "lucide-react";

export default function ShowMoreButton({
  expanded,
  remainingCount,
  onToggle,
}) {
  return (
    <div className="flex justify-center pt-2">
      <button
        onClick={onToggle}
        className="inline-flex items-center gap-2 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/70 hover:border-indigo-500/50 px-5 py-2.5 text-xs font-mono font-medium text-zinc-700 dark:text-zinc-200 shadow-sm transition active:scale-95 cursor-pointer"
      >
        {expanded ? (
          <>
            <span>Show Less</span>
            <ChevronUp className="w-4 h-4 text-indigo-500" />
          </>
        ) : (
          <>
            <span>View More ({remainingCount})</span>
            <ChevronDown className="w-4 h-4 text-indigo-500" />
          </>
        )}
      </button>
    </div>
  );
}

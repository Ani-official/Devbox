import { cn } from "@/lib/utils";

type Option<T extends string> = { value: T; label: string };

/** Compact switch between a few views or modes. */
export default function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: Option<T>[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="inline-flex max-w-full flex-wrap rounded-lg bg-muted p-0.5">
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={cn(
              "h-7 rounded-md px-2.5 text-[0.8125rem] font-medium whitespace-nowrap transition-colors pointer-coarse:h-10 pointer-coarse:px-3.5",
              active
                ? "bg-card text-foreground shadow-xs dark:bg-accent"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

interface DietaryMarkProps {
  isVeg: boolean;
  showLabel?: boolean;
}

export function DietaryMark({ isVeg, showLabel = true }: DietaryMarkProps) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap shrink-0">
      <span
        className={`inline-flex items-center justify-center w-3.5 h-3.5 rounded-[2px] border ${
          isVeg
            ? 'border-emerald-700 dark:border-emerald-400'
            : 'border-rose-800 dark:border-rose-400'
        }`}
        aria-hidden="true"
      >
        <span
          className={`w-1.5 h-1.5 rounded-full ${
            isVeg
              ? 'bg-emerald-700 dark:bg-emerald-400'
              : 'bg-rose-800 dark:bg-rose-400'
          }`}
        />
      </span>
      {showLabel && (
        <span
          className={
            isVeg
              ? 'text-emerald-800 dark:text-emerald-300'
              : 'text-rose-800 dark:text-rose-300'
          }
        >
          {isVeg ? 'Veg' : 'Non-Veg'}
        </span>
      )}
    </span>
  );
}

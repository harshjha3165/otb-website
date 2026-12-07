import { cn } from "@/lib/utils";

type MenuToggleProps = {
  open: boolean;
  label: string;
  onClick: () => void;
  className?: string;
  buttonRef?: React.Ref<HTMLButtonElement>;
};

/** Two thin lines and a word. The lines cross into an X while the menu is open. */
export function MenuToggle({ open, label, onClick, className, buttonRef }: MenuToggleProps) {
  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={onClick}
      aria-haspopup="dialog"
      aria-expanded={open}
      className={cn(
        "group flex items-center gap-3 py-2 text-caption font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4",
        className
      )}
    >
      <span aria-hidden="true" className="relative h-3 w-4">
        <span
          className={cn(
            "absolute left-0 top-[3px] h-px w-full bg-current transition-transform duration-300 ease-expo-out",
            open ? "translate-y-[2.5px] rotate-45" : "group-hover:translate-x-0.5"
          )}
        />
        <span
          className={cn(
            "absolute bottom-[3px] left-0 h-px w-full bg-current transition-transform duration-300 ease-expo-out",
            open ? "-translate-y-[2.5px] -rotate-45" : "group-hover:-translate-x-0.5"
          )}
        />
      </span>
      {label}
    </button>
  );
}

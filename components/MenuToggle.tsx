
"use client";

interface MenuToggleProps {
  isOpen: boolean;
  onClick: () => void;
}

export default function MenuToggle({ isOpen, onClick }: MenuToggleProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isOpen ? "Close menu" : "Open menu"}
      aria-expanded={isOpen}
      className="relative flex h-10 w-10 items-center justify-center"
    >
      <span className="relative flex h-5 w-6 flex-col justify-between">
        <span
          className={`h-[2px] w-6 origin-center rounded-full bg-white transition-transform duration-300 ease-in-out ${
            isOpen ? "translate-y-[9px] rotate-45" : ""
          }`}
        />

        <span
          className={`h-[2px] w-6 rounded-full bg-white transition-all duration-200 ease-in-out ${
            isOpen ? "scale-x-0 opacity-0" : ""
          }`}
        />

        <span
          className={`h-[2px] w-6 origin-center rounded-full bg-white transition-transform duration-300 ease-in-out ${
            isOpen ? "-translate-y-[9px] -rotate-45" : ""
          }`}
        />
      </span>
    </button>
  );
}

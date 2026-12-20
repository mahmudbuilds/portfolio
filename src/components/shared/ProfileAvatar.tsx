interface ProfileAvatarProps {
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
}

const SIZE_CLASSES = {
  xs: "w-7 h-7 rounded-full",
  sm: "w-9 h-9 rounded-full",
  md: "w-14 h-14 rounded-2xl",
  lg: "w-20 h-20 rounded-2xl",
};

/**
 * Displays Mahmud Tella's minimalist line-art astronaut portrait
 * framed on a clean white surface so it stays crisp in both light and dark themes.
 */
export function ProfileAvatar({ size = "sm", className = "" }: ProfileAvatarProps) {
  return (
    <div
      className={`overflow-hidden bg-white border border-line-strong/60 shrink-0 ${SIZE_CLASSES[size]} ${className}`}
    >
      <img
        src="/mahmudtella.jpg"
        alt="Mahmud Tella profile illustration"
        width={160}
        height={160}
        className="w-full h-full object-cover object-center scale-[1.34] select-none"
      />
    </div>
  );
}

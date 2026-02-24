import { cn } from "@/lib/utils"

const colorPairs = [
  { bg: "bg-primary/20", text: "text-primary" },
  { bg: "bg-accent/20", text: "text-accent" },
  { bg: "bg-chart-3/20", text: "text-chart-3" },
  { bg: "bg-chart-4/20", text: "text-chart-4" },
  { bg: "bg-chart-5/20", text: "text-chart-5" },
]

function getColorFromName(name: string) {
  let hash = 0
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash)
  }
  return colorPairs[Math.abs(hash) % colorPairs.length]
}

export function UserAvatar({
  name,
  size = "md",
  className,
}: {
  name: string
  size?: "sm" | "md" | "lg"
  className?: string
}) {
  const color = getColorFromName(name)
  const initial = name.charAt(0)
  const sizeClasses = {
    sm: "h-7 w-7 text-xs",
    md: "h-9 w-9 text-sm",
    lg: "h-12 w-12 text-base",
  }

  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-full font-bold",
        color.bg,
        color.text,
        sizeClasses[size],
        className
      )}
      aria-hidden="true"
    >
      {initial}
    </div>
  )
}

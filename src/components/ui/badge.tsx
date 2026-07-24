import * as React from "react"
import { cn } from "../../lib/utils"

export interface BadgeProps extends React.ComponentProps<"div"> {
  variant?: "default" | "secondary" | "destructive" | "outline";
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  const variants = {
    default: "border-transparent bg-indigo-500/20 text-indigo-300 hover:bg-indigo-500/30",
    secondary: "border-transparent bg-slate-800 text-slate-300 hover:bg-slate-700",
    destructive: "border-transparent bg-red-900/50 text-red-300 hover:bg-red-900/70",
    outline: "text-slate-300",
  }

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border border-slate-700 px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-slate-300 focus:ring-offset-2",
        variants[variant],
        className
      )}
      {...props}
    />
  )
}

export { Badge }

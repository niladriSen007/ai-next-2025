import { cn } from "@/lib/utils"
import { ComponentProps } from "react"
import { Streamdown } from 'streamdown';
import Markdown from "react-markdown"

export function MarkdownRenderer({
  className,
  ...props
}: { className?: string } & ComponentProps<typeof Streamdown>) {
  return (
    <div
      className={cn(
        "max-w-none prose prose-neutral dark:prose-invert font-sans",
        className
      )}
    >
      <Streamdown {...props} />
    </div>
  )
}
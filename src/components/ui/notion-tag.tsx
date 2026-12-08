import { cn } from "@/lib/utils";
import type { Tag } from "@/domain/entities/types";

interface NotionTagProps {
  tag: Tag;
  className?: string;
}

export function NotionTag({ tag, className }: NotionTagProps) {
  return <span className={cn("text-xs text-muted-foreground", className)}>{tag.name}</span>;
}

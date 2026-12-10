import { cn } from "@/lib/utils";

export default function Container({ children, className = "", as: Tag = "div" }) {
  return (
    <Tag className={cn("mx-auto w-full max-w-[1250px] px-4 sm:px-6", className)}>
      {children}
    </Tag>
  );
}

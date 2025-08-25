import { cn } from "@/lib/utils";

interface IFormContainerGridProps {
  children: React.ReactNode;
  className?: string;
}
export function FormContainerGrid({ children, className }: IFormContainerGridProps) {
  return (
    <div
      className={cn(
        "grid gap-y-0 gap-x-1 w-full mb-3 grid-cols-1 md:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(360px,1fr))]",
        className
      )}
    >
      {children}
    </div>
  );
}

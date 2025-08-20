import { cn } from "@/lib/utils";

interface IContainerProps {
  children: React.ReactNode;
  className: string;
}

export const Container = ({ children, className }: IContainerProps) => {
  return <div className={cn("", className)}>{children}</div>;
};

import { cn } from "@/lib/utils";

interface IEmailContainerProps {
  children: React.ReactNode;
  className?: string;
}

export const EmailContainer = ({ children, className }: IEmailContainerProps) => {
  return (
    <div className={cn("flex flex-wrap border p-5 gap-2 justify-evenly rounded-2xl w-auto", className)}>{children}</div>
  );
};

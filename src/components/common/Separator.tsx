import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

interface ICommonSeparatorProps {
  className?: string;
}

export const CommonSeparator = ({ className }: ICommonSeparatorProps) => {
  return <Separator className={cn("my-3", className)} />;
};

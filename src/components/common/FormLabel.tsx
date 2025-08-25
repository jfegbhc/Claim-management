import { cn } from "@/lib/utils";

interface IFormLabelProps {
  name: string;
  label: string;
  optional?: boolean;
  className?: string;
}

export default function FormLabel({ name, label, optional=false, className = "" }: IFormLabelProps) {
  return (
    <label htmlFor={name as string} className={cn("bg-white text-sm text-primary-txt", className)}>
      {label} {optional ? <span className="text-gray-400">(Opcional)</span> : <span className="text-gray-400">*</span>}
    </label>
  );
}

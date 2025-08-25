import Icon from "@/assets/icons/Icon";
import { cn } from "@/lib/utils";
import { type FieldErrors } from "react-hook-form";

interface IFormErrorsProps {
  errors: FieldErrors;
  name: string;
  className?: string;
}

function getErrorMessages<T extends FieldErrors>(errors: T, name: keyof T): string[] | null {
  const error = errors[name];
  if (Array.isArray(error)) {
    return error.map((item) => item.message || "");
  }

  return null;
}

export default function FormErrors({ errors, name, className = "" }: IFormErrorsProps) {
  const isArray = errors[name] && Array.isArray(errors[name]);
  const messages = getErrorMessages(errors, name);

  return (
    <div className={cn("mt-2 flex w-fit items-center gap-1 rounded-lg px-2 text-xs text-warning-txt", className)}>
      {messages &&
        isArray &&
        messages.map((message: string, index: number) => (
          <div key={index}>
            <p className="text-warning-txt">{message}</p>
          </div>
        ))}
      {!isArray && errors[name] && (
        <div className="flex items-center gap-2">
          <Icon name="danger" className="w-5 h-5" color="rgb(153 129 25)" />
          <p className="text-warning-txt">{String(errors[name]?.message)}</p>
        </div>
      )}
    </div>
  );
}

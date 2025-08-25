import Textarea from "@/components/ui/textarea";
import { Controller, type FieldValues, type Control, type Path } from "react-hook-form";
import type { FieldErrors, PathValue } from "react-hook-form";

interface ITextareaProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  label?: string;
  defaultValue?: PathValue<T, Path<T>>;
  disabled?: boolean;
  className?: string;
  useInModal?: boolean;
  optional?: boolean;
  placeholder?: string;
  type?: string;
  readOnly?: boolean;
  errors?: FieldErrors<T>;
}

export default function TextareaBox<T extends FieldValues>({
  name,
  control,
  label,
  defaultValue,
  disabled = false,
  className = "",
  optional = false,
  placeholder = "",
  errors = {},
}: ITextareaProps<T>) {
  const error = errors[name as string];

  return (
    <div className={`flex flex-col relative h-auto w-full`}>
      {label && (
        <label htmlFor={name as string} className="bg-white text-sm">
          {label} {optional && <span className="text-gray-400">(Opcional)</span>}
        </label>
      )}

      <Controller
        name={name}
        control={control}
        defaultValue={defaultValue}
        render={({ field }) => (
          <Textarea
            className={`border h-11 rounded-lg px-3 ${error ? "input-error" : ""} ${className}`}
            disabled={disabled}
            placeholder={placeholder}
            {...field}
          />
        )}
      />

      {error?.message && <p className="text-[var(--txt-danger-color)]">{String(error.message)}</p>}
    </div>
  );
}

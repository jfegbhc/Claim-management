import { Controller, type FieldValues, type Control, type Path } from "react-hook-form";
import type { FieldErrors, PathValue } from "react-hook-form";

interface ITextBoxProps<T extends FieldValues> {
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

export default function TextBox<T extends FieldValues>({
  name,
  control,
  label,
  defaultValue,
  disabled = false,
  className = "",
  useInModal = false,
  optional = false,
  placeholder = "",
  type = "text",
  readOnly = false,
  errors = {},
}: ITextBoxProps<T>) {
  const error = errors[name as string];

  return (
    <div className={`flex flex-col relative h-auto w-full`}>
      {label && (
        <label
          htmlFor={name as string}
          className="absolute left-2 top-0 bg-white text-sm px-1 transform -translate-y-1/2"
        >
          {label} {optional && <span className="text-gray-400">(Opcional)</span>}
        </label>
      )}

      <Controller
        name={name}
        control={control}
        defaultValue={defaultValue}
        render={({ field }) => (
          <input
            {...field}
            id={name as string}
            type={type}
            placeholder={placeholder}
            disabled={disabled}
            readOnly={readOnly}
            className={`border h-11 rounded-lg px-3 ${error ? "input-error" : ""}`}
          />
        )}
      />

      {error?.message && <p className="text-[var(--txt-danger-color)]">{String(error.message)}</p>}
    </div>
  );
}
